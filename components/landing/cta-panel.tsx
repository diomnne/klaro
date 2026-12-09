import { Asterisk } from '@/components/brand/asterisk';
import { Starburst } from '@/components/brand/starburst';
import { CtaLink } from '@/components/landing/cta-link';

/** The closing call to action: a lavender poster with one button. */
export function CtaPanel() {
  return (
    <section
      aria-labelledby="cta-title"
      className="on-secondary relative overflow-hidden rounded-poster bg-secondary px-5 pt-14 pb-20 text-center text-secondary-foreground sm:px-10 sm:py-16"
    >
      {/* On a phone the heading fills the panel's width, so the asterisk
          would sit on it; only the corner starburst stays. */}
      <Starburst className="absolute -bottom-8 -left-8 size-20 fill-brand-blue sm:-bottom-10 sm:-left-10 sm:size-40" />
      <Asterisk
        className="absolute top-7 right-8 hidden size-27.5 stroke-primary sm:block"
        weight={16}
      />
      <h2
        className="text-cta relative mx-auto mb-4 max-w-190 font-display font-black"
        id="cta-title"
      >
        Got a DM waiting? Paste it before you reply.
      </h2>
      <p className="relative mx-auto mb-8 max-w-130 text-lg leading-relaxed">
        Klaro never suggests a price. Nothing is sent until you press send.
      </p>
      {/* A notch smaller on a phone, so the label stays on one line at 320px. */}
      <CtaLink className="relative px-6 text-[0.9375rem] sm:px-8 sm:text-base" href="/draft">
        Draft an agreement
      </CtaLink>
    </section>
  );
}
