import { TapeStrip } from '@/components/brand/tape-strip';
import { cn } from '@/lib/utils';

const DOES = [
  'Check a client’s message for scam signals',
  'Show you the exact quote it flagged',
  'Ask about terms that are missing',
  'Put the deal in writing for both of you',
];

const DOES_NOT = [
  'Suggest a price',
  'Judge a commission or a client',
  'Hand you a verdict on a scam',
  'Act as a legally binding contract',
];

type ScopeCardsProps = {
  /** Heading level for the two card titles, to fit the page they're on. */
  headingLevel?: 'h2' | 'h3';
  /** Extra items for the "doesn't" list, for pages that say more. */
  moreDoesNot?: string[];
  className?: string;
};

/** What Klaro does and doesn't do, as two taped-down cards. */
export function ScopeCards({ headingLevel = 'h3', moreDoesNot = [], className }: ScopeCardsProps) {
  const Heading = headingLevel;

  return (
    // The "doesn't" card is staggered by moving it, not by a margin, so both
    // cards stay the same width. The wrapper's right padding is the room it
    // moves into: it ends where "does" would have, and nothing overflows.
    <div className={cn('flex min-w-0 flex-col gap-8 sm:pr-6', className)}>
      {/* Lime fill with an ink border that matches its ink offset shadow, so
          the edge holds up against cream (the fill alone is 1.54:1). */}
      <div className="relative rounded-panel border-2 border-foreground bg-primary p-6 text-foreground shadow-stack sm:p-8">
        <TapeStrip className="-top-3.5 left-9 w-25 bg-secondary -rotate-6" />
        <Heading className="mb-4 font-display text-[1.375rem] font-extrabold">Klaro does</Heading>
        <ul className="list-disc pl-5 text-[1.0625rem] leading-[1.8]">
          {DOES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      {/* White like the hero's agreement card, outlined in the same violet as
          the "How it works" button; the blue offset shadow stays. */}
      <div className="relative rounded-panel border-2 border-brand bg-card p-6 text-card-foreground shadow-stack-blue sm:translate-x-6 sm:p-8">
        <TapeStrip className="-top-3.5 right-10 w-25 bg-primary rotate-5" />
        <Heading className="mb-4 font-display text-[1.375rem] font-extrabold">
          Klaro doesn&rsquo;t
        </Heading>
        <ul className="list-disc pl-5 text-[1.0625rem] leading-[1.8]">
          {[...DOES_NOT, ...moreDoesNot].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
