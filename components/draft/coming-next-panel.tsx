import { FocusComposerButton } from '@/components/draft/focus-composer-button';

const ITEMS = [
  {
    title: 'Agreement card',
    description: 'The terms from your chat, ready to edit before anything is sent.',
  },
  {
    title: 'Evidence checklist',
    description:
      'Agreed terms, payment confirmations and the client’s messages, worth keeping as a record.',
  },
];

/**
 * What the draft page will grow into, said plainly: titles and one line each,
 * no example fields or made-up data. The one action leads back to what works
 * today, the chat.
 */
export function ComingNextPanel() {
  return (
    <aside
      aria-label="Coming soon"
      className="flex min-w-0 flex-col gap-5.5 rounded-panel border-[1.5px] border-dashed border-input/50 bg-card p-6 sm:p-7"
    >
      <span className="self-start rounded-full bg-muted px-3 py-1 text-[0.8125rem] font-bold text-muted-foreground">
        Coming soon
      </span>
      {ITEMS.map(({ title, description }) => (
        <div key={title}>
          <h2 className="mb-1.5 font-display text-[1.0625rem] font-semibold text-brand">{title}</h2>
          <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>
        </div>
      ))}
      <FocusComposerButton />
    </aside>
  );
}
