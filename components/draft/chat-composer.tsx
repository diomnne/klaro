'use client';

import type { ChatStatus } from 'ai';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useMemo, type FocusEvent, type KeyboardEvent } from 'react';

import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  usePromptInputController,
} from '@/components/ai-elements/prompt-input';
import { COMPOSER_ID } from '@/components/draft/focus-composer';
import { InputGroupAddon } from '@/components/ui/input-group';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { checkMessageLength, MAX_MESSAGE_LENGTH } from '@/lib/errors';
import { redact } from '@/lib/redact';
import { cn } from '@/lib/utils';

/**
 * The message box's look, set on the form and aimed at its one child, the
 * vendored input group, which takes no className of its own. Three are
 * forced because the group's own classes win at equal specificity: the border
 * width, and the pair that undo its disabled look. The group greys itself out
 * at half opacity whenever anything inside it is disabled, and the send button
 * is disabled whenever the box is empty, so without them the box would look
 * disabled (and fail contrast) until the artist types.
 */
const COMPOSER_BOX_CLASS =
  '*:items-end *:rounded-3xl *:border-[1.5px]! *:bg-card *:has-disabled:bg-card! *:has-disabled:opacity-100!';

/** How long to wait after focus before scrolling: the on-screen keyboard takes a moment to open. */
const KEYBOARD_SETTLE_MS = 300;

const formatCount = new Intl.NumberFormat('en-US');

/** "1 character", "2 characters": the count is read aloud, so it should read right. */
function characters(count: number): string {
  return `${formatCount.format(count)} ${count === 1 ? 'character' : 'characters'}`;
}

/** How much room is left, in words: rounded up while there's plenty, exact near the end. */
function roomLeft(remaining: number): string {
  if (remaining <= 0) {
    return 'No characters left.';
  }

  return remaining <= 100
    ? `${characters(remaining)} left.`
    : `About ${characters(Math.ceil(remaining / 100) * 100)} left.`;
}

type ChatComposerProps = {
  status: ChatStatus;
  /** Called with the artist's text after it has been trimmed and redacted. */
  onSend: (text: string) => void;
  onStop: () => void;
};

/**
 * The message box. Sending is off for an empty or whitespace-only message and
 * for one over the length limit, measured on the text as redacted (what is
 * actually sent). While a reply is streaming, Enter does nothing, so a draft
 * typed in the meantime is kept rather than swallowed.
 */
export function ChatComposer({ status, onSend, onStop }: ChatComposerProps) {
  const { textInput } = usePromptInputController();
  const prefersReducedMotion = usePrefersReducedMotion();

  const text = textInput.value;
  const isGenerating = status === 'submitted' || status === 'streaming';

  const redacted = useMemo(() => redact(text.trim()), [text]);
  const length = checkMessageLength(redacted);

  const cannotSend = text.trim() === '' || length.tooLong;
  const over = -length.remaining;

  // The visible count changes with every key; what a screen reader hears only
  // changes every hundred characters, or when the message goes over.
  const announcement = length.tooLong
    ? `The message is ${characters(over)} over the limit of ${formatCount.format(MAX_MESSAGE_LENGTH)}.`
    : length.nearLimit
      ? roomLeft(length.remaining)
      : '';

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
    // The vendored textarea submits on Enter, and an Enter during a reply would
    // reach onSend, which can't send, after which the form clears the draft.
    if (
      isGenerating &&
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
    }
  }

  function handleFocus(event: FocusEvent<HTMLTextAreaElement>): void {
    const textarea = event.currentTarget;

    // On a phone the keyboard slides up over the lower part of the page; once it
    // has settled, bring the box back into view.
    window.setTimeout(() => {
      textarea.scrollIntoView({
        block: 'nearest',
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }, KEYBOARD_SETTLE_MS);
  }

  return (
    <div className="flex flex-col gap-2 sm:gap-2.5">
      <PromptInput
        className={COMPOSER_BOX_CLASS}
        onSubmit={(message) => {
          const value = message.text?.trim() ?? '';
          const sent = redact(value);

          // Unreachable through the buttons and Enter, which are disabled in these
          // cases. Throwing (rather than returning) tells the form not to clear
          // the box, so a draft is never lost to a guard.
          if (value === '' || isGenerating || checkMessageLength(sent).tooLong) {
            throw new Error('Not sent: the message is empty, too long, or a reply is streaming.');
          }

          onSend(sent);
        }}
      >
        {/* A direct child of the input group, not wrapped in PromptInputBody:
            the group only grows with its textarea through `has-[>textarea]`, a
            direct-child selector, and the wrapper would leave the textarea
            clipped to a 32px strip. */}
        <PromptInputTextarea
          aria-describedby="composer-help composer-limit composer-status"
          aria-invalid={length.tooLong}
          // A placeholder isn't a label: it disappears once typing starts, and
          // not every screen reader falls back to it.
          aria-label="Message"
          className="min-h-16 py-2.5 pr-1 pl-4 text-base sm:min-h-21 sm:py-4.5 sm:pl-4.5 md:text-base"
          id={COMPOSER_ID}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          placeholder="Paste the DM, or describe the commission…"
        />
        <InputGroupAddon align="inline-end" className="py-2 pr-2 has-[>button]:mr-0">
          {/* PromptInputSubmit needs onStop explicitly — it does not call stop()
              from `status` alone; without it the stop button just submits the
              empty form. While generating the button is Stop, so it stays enabled. */}
          <PromptInputSubmit
            // Overrides the vendored "Submit", which says nothing about what's sent.
            aria-label={isGenerating ? 'Stop' : 'Send message'}
            className="size-12 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 disabled:bg-muted disabled:opacity-100"
            disabled={!isGenerating && cannotSend}
            onStop={onStop}
            status={status}
          >
            {/* The design's arrow when idle; while a reply streams, the vendored
                spinner and stop icons show instead. */}
            {isGenerating ? null : <ArrowRight aria-hidden="true" className="size-5.5" />}
          </PromptInputSubmit>
        </InputGroupAddon>
      </PromptInput>
      {/* The textarea is described by the help text, the over-limit message
          and the room-left status, by id. The link sits beside the help text
          rather than inside it: a description is read as plain text, so the
          link's words would be read on every focus without being followable. */}
      <div className="flex min-w-0 flex-col gap-0.5 pl-1">
        <p className="text-[0.8125rem] leading-snug text-muted-foreground sm:leading-normal">
          <span id="composer-help">
            Numbers, emails, codes and links are hidden before sending. Klaro never suggests a
            price.
          </span>{' '}
          <Link
            className="font-semibold text-brand underline underline-offset-2 hover:text-foreground"
            href="/about#what-happens-to-your-chat"
          >
            What happens to your chat
          </Link>
        </p>
        {length.tooLong ? (
          <span className="text-[0.8125rem] text-destructive" id="composer-limit">
            {characters(over)} over the {formatCount.format(MAX_MESSAGE_LENGTH)} limit. Shorten
            the message to send it.
          </span>
        ) : length.nearLimit ? (
          <span
            aria-hidden="true"
            className={cn('text-[0.8125rem] text-muted-foreground tabular-nums')}
          >
            {formatCount.format(length.length)} / {formatCount.format(MAX_MESSAGE_LENGTH)}
          </span>
        ) : null}
        <span aria-live="polite" className="sr-only" id="composer-status" role="status">
          {announcement}
        </span>
      </div>
    </div>
  );
}
