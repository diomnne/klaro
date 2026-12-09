import { TriangleAlert } from 'lucide-react';

import { TapeStrip } from '@/components/brand/tape-strip';
import { WaveEdge } from '@/components/brand/wave-edge';
import {
  FeatureBody,
  FeatureCard,
  FeaturePlaceholder,
} from '@/components/landing/feature-card';
import { SectionLabel } from '@/components/landing/section-label';
import { NEVER_DO, PAYMENT_SAFE_STEP, SIGNALS } from '@/lib/ai/tools/check-scam-signals';

/** Read from the check itself so the example can't drift from what it really says. */
const OVERPAYMENT_NEVER_DO = NEVER_DO.find(({ when }) => when === 'overpayment_or_refund')?.item;

/** One of redact()'s placeholders, as it appears in the message that's sent. */
function Redacted({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-md bg-foreground px-2.5 text-[0.8125rem] leading-6 font-bold text-background">
      {children}
    </span>
  );
}

/** A pasted DM after redaction, using the placeholders Klaro actually sends. */
function RedactionExample() {
  return (
    <p className="rounded-[1.125rem] border-2 border-dashed border-brand-blue bg-card px-4.5 py-4 text-[0.9375rem] leading-[1.9] text-card-foreground">
      send the files to <Redacted>[email]</Redacted> or text me at{' '}
      <Redacted>[phone]</Redacted> po
    </p>
  );
}

/**
 * A scam-check finding, with the signal's real label and a safe step and
 * never-do item the check really gives for it. The quote is made up.
 */
function ScamCheckExample() {
  return (
    <div className="flex flex-col gap-3 rounded-[1.125rem] border-2 border-foreground bg-card px-4.5 py-4 text-card-foreground">
      <p className="flex items-center gap-2 text-[0.9375rem] font-bold">
        <TriangleAlert aria-hidden="true" className="size-4.5 shrink-0" />
        Signal: {SIGNALS.overpayment_or_refund.label}
      </p>
      <p className="rounded-xl bg-gap px-3.5 py-2.5 text-[0.9375rem] text-gap-foreground italic">
        &ldquo;I sent extra by mistake, just refund the difference po&rdquo;
      </p>
      <ul className="flex flex-col gap-2 text-[0.8125rem] font-bold">
        <li className="rounded-xl bg-lime-soft px-2.5 py-1.5 text-foreground">
          {PAYMENT_SAFE_STEP}
        </li>
        {OVERPAYMENT_NEVER_DO ? (
          <li className="rounded-xl bg-foreground px-2.5 py-1.5 text-background">
            {OVERPAYMENT_NEVER_DO}
          </li>
        ) : null}
      </ul>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section
      aria-labelledby="features-title"
      className="on-secondary relative scroll-mt-4 bg-secondary text-secondary-foreground"
      id="features"
    >
      <WaveEdge className="fill-secondary" />

      <div className="mx-auto max-w-site px-4 pt-14 pb-28 sm:px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-170">
            <SectionLabel className="bg-primary">Features</SectionLabel>
            <h2 className="text-section font-display font-black tracking-tight" id="features-title">
              From &ldquo;hi po&rdquo; to a deal you both can read.
            </h2>
          </div>
          <p className="max-w-95 text-lg leading-relaxed">
            Five steps, one chat. Warnings never block you, and nothing gets sent until you
            press send.
          </p>
        </div>

        <div className="mb-7 flex flex-wrap gap-7">
          <FeatureCard size="large" status="live" step={1} title="Paste">
            <TapeStrip className="-top-3 left-10 h-6.5 w-22.5 bg-brand-blue -rotate-5" />
            <FeatureBody large>
              Drop in a DM from Messenger, Instagram, Discord or X, or describe the request in
              your own words. Phone numbers, emails, codes, account numbers and link paths are
              redacted in your browser before anything leaves it.
            </FeatureBody>
            <RedactionExample />
          </FeatureCard>

          <FeatureCard
            size="large"
            status="live"
            step={2}
            title="Scam check"
          >
            <TapeStrip className="-top-3 right-12 h-6.5 w-22.5 bg-primary rotate-4" />
            <FeatureBody large>
              Klaro looks for patterns aimed at artists: overpayment and refund asks, requests
              for codes, fees to &ldquo;receive&rdquo; money. You get what it found, the exact
              quote, safe next steps and things never to do. Signals, never a verdict.
            </FeatureBody>
            <ScamCheckExample />
          </FeatureCard>
        </div>

        <div className="flex flex-wrap gap-7">
          <FeatureCard
            status="coming-next"
            step={3}
            title="Gap check"
          >
            <FeatureBody>
              Pulls out deliverables, deadline, revisions, payment, delivery and usage rights,
              then asks about what&rsquo;s missing. No down payment? A warning, not a wall.
            </FeatureBody>
            <FeaturePlaceholder className="h-16" />
          </FeatureCard>

          <FeatureCard
            status="coming-next"
            step={4}
            title="Verify"
          >
            <FeatureBody>
              The terms fill an editable agreement card. Fix anything the AI got wrong, then
              finalize. You get the last word, always.
            </FeatureBody>
            <FeaturePlaceholder className="h-11" />
          </FeatureCard>

          <FeatureCard
            status="coming-next"
            step={5}
            title="Hand off"
          >
            <FeatureBody>
              Copy the agreement and send it to your client in the same chat. Keep the evidence
              checklist: agreed terms, payment confirmations, their messages.
            </FeatureBody>
            <FeaturePlaceholder className="h-18" />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
