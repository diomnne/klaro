import { Asterisk } from '@/components/brand/asterisk';
import { Starburst } from '@/components/brand/starburst';
import { CtaLink } from '@/components/landing/cta-link';
import { HeroPreview } from '@/components/landing/hero-preview';

/** The lime squiggle under "writing.", stretched to the word's width. */
function Squiggle() {
  return (
    <svg
      aria-hidden="true"
      className="absolute -bottom-[0.12em] left-0 h-[0.28em] w-full stroke-primary"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 200 24"
    >
      <path
        d="M4 14 C 30 2, 50 24, 76 12 S 124 2, 150 13 S 186 22, 196 8"
        strokeLinecap="round"
        strokeWidth="8"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="relative mx-auto max-w-site px-4 pt-12 pb-24 text-center sm:px-6 md:pt-18">
      {/* Corner stickers only once there's room beside the headline; on a
          phone they would sit on top of it. */}
      <Starburst className="absolute top-10 left-[2%] hidden size-30 fill-secondary -rotate-12 lg:block" />
      <Asterisk className="absolute top-17.5 right-[4%] hidden size-24 stroke-primary lg:block" />

      <h1 className="text-headline mx-auto max-w-250 font-display font-black tracking-tight text-brand">
        Paste the{' '}
        <span className="inline-block rounded-[0.3em] bg-brand-blue px-[0.22em] text-brand-blue-foreground -rotate-4">
          DM.
        </span>
        <br />
        Get it in{' '}
        <span className="relative inline-block">
          writing.
          <Squiggle />
        </span>
      </h1>

      <p className="mx-auto mt-8 max-w-150 text-lg leading-relaxed text-foreground sm:text-xl">
        Klaro reads a client&rsquo;s commission message before you reply, checks it for scam
        patterns aimed at artists, and turns a real request into a clear written agreement.
      </p>

      <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
        <CtaLink href="/draft">Draft an agreement</CtaLink>
        <CtaLink href="/#features" variant="outline">
          How it works
        </CtaLink>
      </div>

      <HeroPreview />
    </section>
  );
}
