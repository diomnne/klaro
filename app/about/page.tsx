import type { Metadata } from 'next';

import { ScopeCards } from '@/components/landing/scope-cards';

export const metadata: Metadata = {
  title: 'About | Klaro',
  description: 'What Klaro does, what it doesn’t do, and what happens to your chat.',
};

/** The limits the home page's shorter list leaves out. */
const MORE_DOES_NOT = ['Process payments', 'Collect e-signatures', 'Give legal advice'];

export default function About() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto flex w-full max-w-site flex-1 flex-col gap-10 px-4 pt-8 pb-20 sm:px-6">
        <h1 className="text-title font-display font-extrabold tracking-tight text-brand">
          About Klaro
        </h1>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <ScopeCards className="pt-3" headingLevel="h2" moreDoesNot={MORE_DOES_NOT} />

          {/* The anchor is on the section, not the heading, so a link from the
              draft page lands with the whole card below the sticky header. */}
          {/* TODO: revisit if we move to a paid tier */}
          <section
            aria-labelledby="what-happens-to-your-chat-title"
            className="scroll-mt-4 rounded-panel border-[1.5px] border-border bg-card p-6 sm:p-8"
            id="what-happens-to-your-chat"
          >
            <h2
              className="mb-4 font-display text-[1.375rem] font-extrabold text-brand"
              id="what-happens-to-your-chat-title"
            >
              What happens to your chat
            </h2>
            <p className="text-base leading-relaxed text-foreground">
              Pasted text is sent to Google&rsquo;s Gemini API to be processed. Klaro uses
              Gemini&rsquo;s free tier, and Google&rsquo;s terms allow free-tier prompts to be used to
              improve its products for users outside the EU, UK, and Switzerland &mdash; the
              Philippines isn&rsquo;t covered by that exception. Leave out anything you wouldn&rsquo;t
              want stored elsewhere, like the client&rsquo;s address, phone number, or payment
              details. Drafts themselves are saved in your browser only.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
