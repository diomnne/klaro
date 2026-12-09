import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** Live features show a working example; the rest are honest about not being built yet. */
export type FeatureStatus = 'live' | 'coming-next';

type FeatureCardProps = {
  step: number;
  title: string;
  status: FeatureStatus;
  /** Live cards are larger and lead the section. */
  size?: 'large' | 'small';
  /** Anything the card's position calls for. */
  className?: string;
  /** Body copy, then the example or placeholder. */
  children: ReactNode;
};

/**
 * One of the five steps in the features section. Every step uses the same
 * cream card, lime number disc and violet title, so the live and coming-next
 * steps read as one sequence; the badge is what tells them apart.
 */
export function FeatureCard({
  step,
  title,
  status,
  size = 'small',
  className,
  children,
}: FeatureCardProps) {
  const large = size === 'large';

  return (
    <article
      className={cn(
        'relative min-w-0 flex-1 rounded-panel',
        large ? 'basis-105 p-6 sm:p-9' : 'basis-70 p-6 sm:p-8',
        'bg-background text-foreground',
        className,
      )}
    >
      <div className="mb-4.5 flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex items-center justify-center rounded-full font-display font-black text-foreground',
            large ? 'size-14 text-[1.375rem]' : 'size-13 text-xl',
            'bg-primary',
          )}
        >
          {step}
        </span>
        {status === 'live' ? (
          <span className="rounded-full border-2 border-foreground px-3 py-1.5 text-[0.8125rem] font-bold">
            Live
          </span>
        ) : (
          <span className="rounded-full bg-foreground px-3 py-1.5 text-[0.8125rem] font-bold text-background">
            Coming next
          </span>
        )}
      </div>
      <h3
        className={cn(
          'mb-3 font-display font-extrabold',
          large ? 'text-[1.625rem]' : 'text-[1.375rem]',
          'text-brand',
        )}
      >
        <span className="sr-only">Step {step}: </span>
        {title}
      </h3>
      {children}
    </article>
  );
}

type FeatureBodyProps = {
  large?: boolean;
  children: ReactNode;
};

/** A feature card's description. */
export function FeatureBody({ large = false, children }: FeatureBodyProps) {
  return (
    <p className={cn('leading-relaxed', large ? 'mb-5.5 text-[1.0625rem]' : 'mb-4.5 text-base')}>
      {children}
    </p>
  );
}

type FeaturePlaceholderProps = {
  /** Height of the example this stands in for, so the card keeps its shape. */
  className?: string;
};

/**
 * Where a built feature would show an example: an empty dashed outline, with
 * no made-up data in it. Decorative, so it's hidden from assistive tech; the
 * "Coming next" badge says it in words.
 */
export function FeaturePlaceholder({ className }: FeaturePlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-2xl border-2 border-dashed border-current opacity-40', className)}
    />
  );
}
