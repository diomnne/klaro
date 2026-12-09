import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type SectionLabelProps = {
  /** Background color (a `bg-*` class). */
  className?: string;
  children: ReactNode;
};

/** The small uppercase pill above a section heading. */
export function SectionLabel({ className, children }: SectionLabelProps) {
  return (
    <p
      className={cn(
        'mb-4 inline-block rounded-full px-3.5 py-1.5 font-display text-xs font-semibold tracking-[0.125em] text-foreground uppercase',
        className,
      )}
    >
      {children}
    </p>
  );
}
