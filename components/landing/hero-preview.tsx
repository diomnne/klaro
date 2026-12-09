import { Starburst } from '@/components/brand/starburst';
import { TapeStrip } from '@/components/brand/tape-strip';
import { cn } from '@/lib/utils';

const BUBBLE_CLASS = 'px-5 py-4 text-[1.0625rem] leading-snug';

/** The client's side of the mock DM: white with an ink outline. */
const CLIENT_BUBBLE_CLASS = cn(
  BUBBLE_CLASS,
  'rounded-bubble rounded-bl-md border-2 border-foreground bg-card text-card-foreground',
);

/**
 * The input side: a mock DM thread. Decorative, so it's hidden from assistive
 * tech; the agreement card next to it carries the meaning.
 */
function DmThread() {
  return (
    <div aria-hidden="true" className="flex w-full max-w-75 flex-col gap-3.5 md:basis-75">
      <p className={CLIENT_BUBBLE_CLASS}>
        hi po! can you draw my OC? need it by end of month ha
      </p>
      <p
        className={cn(
          BUBBLE_CLASS,
          'self-end rounded-bubble rounded-br-md bg-secondary text-secondary-foreground',
        )}
      >
        yes! let me write down the details
      </p>
      <p className={cn(CLIENT_BUBBLE_CLASS, 'w-fit py-3.5')}>sure, thank you!</p>
    </div>
  );
}

/** The arrow from the DM to the card: points down when they stack, right when they sit side by side. */
function FlowArrow() {
  return (
    <svg
      aria-hidden="true"
      className="h-10 w-20 shrink-0 rotate-90 stroke-brand-blue md:rotate-0"
      fill="none"
      viewBox="0 0 80 40"
    >
      <path
        d="M4 20 C 20 4, 36 36, 52 20 L 72 20 M60 10 L 74 20 L 60 30"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </svg>
  );
}

function TermRow({
  term,
  value,
  missing = false,
  last = false,
}: {
  term: string;
  value: string;
  missing?: boolean;
  last?: boolean;
}) {
  return (
    <div
      className={cn(
        'flex justify-between gap-3 py-2.5 text-[0.9375rem]',
        missing
          ? '-mx-3 my-1 rounded-xl bg-gap px-3 text-gap-foreground'
          : !last && 'border-b-[1.5px] border-dashed border-border',
      )}
    >
      <dt>{term}</dt>
      <dd className="text-right font-bold">{value}</dd>
    </div>
  );
}

/**
 * The output side: what an agreement looks like. It's an example, labelled as
 * one, so it isn't read as something Klaro has already produced.
 */
function AgreementCard() {
  return (
    <div className="hero-rise relative w-full max-w-105 rounded-sheet border-2 border-foreground bg-card px-7 pt-7 pb-5 text-left text-card-foreground shadow-pop md:basis-105">
      <TapeStrip className="-top-3.5 left-1/2 -ml-13.75 w-27.5 bg-primary opacity-85 -rotate-4" />
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-extrabold text-brand">Agreement</h2>
        <span className="rounded-full bg-lime-soft px-2.5 py-1 text-[0.8125rem] font-bold">
          Example
        </span>
      </div>
      <dl>
        <TermRow term="Medium" value="Digital illustration" />
        <TermRow term="Revisions" value="2 rounds" />
        <TermRow term="Deadline" value="End of month" />
        <TermRow missing term="Down payment" value="Not stated — check this" />
        <TermRow last term="Usage rights" value="Personal use" />
      </dl>
    </div>
  );
}

/** A starburst sticker that says what Klaro won't do. Decorative: the CTA panel says it in full. */
function TermsStamp() {
  return (
    <div
      aria-hidden="true"
      className="relative flex size-37.5 shrink-0 items-center justify-center rotate-10"
    >
      <Starburst className="absolute inset-0 size-full fill-primary" />
      <span className="relative text-center font-display text-[0.8125rem] leading-tight font-extrabold text-foreground">
        Terms,
        <br />
        not
        <br />
        prices.
      </span>
    </div>
  );
}

/** The collage under the hero copy: a DM thread, an arrow, the agreement it becomes and a sticker. */
export function HeroPreview() {
  return (
    <div className="mt-18 flex flex-col items-center justify-center gap-8 text-left md:flex-row md:flex-wrap">
      <DmThread />
      <FlowArrow />
      <AgreementCard />
      <TermsStamp />
    </div>
  );
}
