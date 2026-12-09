import type { Metadata } from 'next';

import { ChatPanel } from '@/components/draft/chat-panel';
import { ComingNextPanel } from '@/components/draft/coming-next-panel';

export const metadata: Metadata = {
  title: 'Draft an agreement — Klaro',
  description:
    "Paste a client's message and Klaro checks it for common scam patterns before you reply, then talks through the commission's terms with you.",
};

export default function Draft() {
  return (
    <div className="flex flex-1 flex-col">
      {/* The header's width, so the title lines up under the wordmark. */}
      <main className="mx-auto flex w-full max-w-site flex-1 flex-col gap-8 px-4 pt-8 pb-20 sm:px-6">
        <h1 className="text-title font-display font-extrabold tracking-tight text-brand">
          Draft an agreement
        </h1>

        {/* The chat takes the room; the panel beside it keeps the design's
            300px. Stretched to the chat's height on wide screens. */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18.75rem]">
          <ChatPanel />
          <ComingNextPanel />
        </div>
      </main>
    </div>
  );
}
