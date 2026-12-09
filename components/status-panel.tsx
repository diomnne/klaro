import type { ReactNode } from 'react';

/**
 * The main action on a status page: a lime pill, at least 44px tall, that
 * wraps its label rather than overflowing (the vendored Button never shrinks).
 */
export const STATUS_PRIMARY_ACTION_CLASS =
  'h-auto min-h-11 shrink rounded-full px-5 py-2 font-semibold whitespace-normal';

type StatusPanelProps = {
  /** A lucide icon, already marked aria-hidden. */
  icon: ReactNode;
  title: string;
  children: ReactNode;
  /** A line under the message, such as an error reference. */
  footnote?: ReactNode;
  /** The ways out, main action first. */
  actions: ReactNode;
};

/**
 * The calm panel the 404 and the route error pages share: an icon badge, a
 * display heading, what happened, and the ways out.
 */
export function StatusPanel({ icon, title, children, footnote, actions }: StatusPanelProps) {
  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 pt-8 pb-20 sm:px-6">
        <div className="flex flex-col gap-4 rounded-panel border-[1.5px] border-border bg-card p-6 sm:p-8">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-brand [&_svg]:size-5">
            {icon}
          </span>
          <h1 className="text-title font-display font-extrabold tracking-tight text-brand">
            {title}
          </h1>
          <div className="flex flex-col gap-2 text-base leading-relaxed text-muted-foreground">
            {children}
          </div>
          {footnote ? (
            <p className="text-[0.8125rem] text-muted-foreground">{footnote}</p>
          ) : null}
          <div className="flex flex-wrap gap-2.5 pt-2">{actions}</div>
        </div>
      </main>
    </div>
  );
}
