'use client';

import { ConversationEmptyState } from '@/components/ai-elements/conversation';
import { usePromptInputController } from '@/components/ai-elements/prompt-input';
import { Starburst } from '@/components/brand/starburst';
import { focusComposer } from '@/components/draft/focus-composer';
import { PillButton } from '@/components/pill-button';
import { EXAMPLE_MESSAGES } from '@/lib/example-messages';

/**
 * What a first visit sees: one line of instruction and two made-up examples. An
 * example only fills the composer. It's never sent for the artist, so they see
 * what redaction does to it and choose whether to send.
 */
export function ChatEmptyState() {
  const { textInput } = usePromptInputController();

  function fill(text: string): void {
    textInput.setInput(text);
    focusComposer();
  }

  return (
    // Compact on phones, where the panel is short: the transcript opens
    // scrolled to the bottom, so anything that doesn't fit pushes the heading
    // out of view. The sticker is the first thing to go.
    <ConversationEmptyState className="p-0 sm:p-8">
      <div className="flex max-w-115 flex-col items-center gap-1.5 sm:gap-3">
        <Starburst className="hidden size-11 fill-secondary sm:block" />
        <h2 className="font-display text-lg leading-tight font-semibold text-foreground sm:mt-1 sm:text-xl">
          Paste the client&rsquo;s message
        </h2>
        <p className="text-[0.9375rem] leading-normal text-muted-foreground sm:text-base sm:leading-relaxed">
          Or describe the commission. Klaro checks for scam patterns first, then asks about
          what&rsquo;s missing.
        </p>

        <div className="mt-1 flex w-full flex-col items-center gap-1.5 sm:mt-3 sm:gap-2.5">
          <p className="text-[0.8125rem] leading-snug text-muted-foreground sm:leading-normal">
            Try an example. It&rsquo;s made up, and nothing is sent until you press send.
          </p>
          <div className="flex w-full flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-2.5">
            {EXAMPLE_MESSAGES.map((example) => (
              <PillButton key={example.id} onClick={() => fill(example.text)}>
                {example.label}
              </PillButton>
            ))}
          </div>
        </div>
      </div>
    </ConversationEmptyState>
  );
}
