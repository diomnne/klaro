import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { ScopeCards } from '@/components/landing/scope-cards';
import { SectionLabel } from '@/components/landing/section-label';

const PARAGRAPH_CLASS = 'mb-4.5 text-lg leading-[1.65]';

/**
 * The short pitch: why Klaro exists and what it does and doesn't do. The About
 * page carries the details, including what happens to a pasted chat, so this
 * section is labelled "Why Klaro" rather than "About" and links there.
 */
export function AboutSection() {
  return (
    <section
      aria-labelledby="why-klaro-title"
      className="mx-auto flex max-w-site scroll-mt-4 flex-wrap items-start gap-16 px-4 pt-30 pb-28 sm:px-6"
      id="why-klaro"
    >
      <div className="min-w-0 flex-1 basis-115">
        <SectionLabel className="bg-secondary">Why Klaro</SectionLabel>
        <h2
          className="text-section mb-7 font-display font-black tracking-tight text-brand"
          id="why-klaro-title"
        >
          Made for artists who&rsquo;d rather be drawing.
        </h2>
        <p className={PARAGRAPH_CLASS}>
          Most commissions here start in a DM. A &ldquo;hi po, can you draw my OC?&rdquo;, a
          few replies, a payment screenshot, and the actual terms end up buried somewhere in the
          scroll.
        </p>
        <p className={PARAGRAPH_CLASS}>
          Klaro reads the message before you reply. It flags patterns scammers use on artists,
          then helps you write down what you and your client agreed to, so nobody has to dig
          through chat history when a deadline slips.
        </p>
        <p className="mb-4 text-lg leading-[1.65]">
          It documents. That&rsquo;s the job. Your price is yours, and so is the call on who you
          work with.
        </p>
        <Link
          className="mb-8 inline-flex min-h-11 items-center gap-1.5 rounded-md text-lg font-semibold text-brand underline decoration-2 underline-offset-4 hover:text-foreground"
          href="/about"
        >
          More about Klaro and your data
          <ArrowRight aria-hidden="true" className="size-4.5 shrink-0" />
        </Link>
        <p className="flex items-center gap-3.5 font-display text-[0.9375rem] font-semibold">
          <svg
            aria-hidden="true"
            className="h-7 w-16 shrink-0 stroke-secondary"
            fill="none"
            viewBox="0 0 64 28"
          >
            <path d="M3 18 C 12 2, 20 26, 30 14 S 46 2, 61 12" strokeLinecap="round" strokeWidth="4" />
          </svg>
          Built by an artist who codes.
        </p>
      </div>

      <ScopeCards className="flex-1 basis-105 pt-3" />
    </section>
  );
}
