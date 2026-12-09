import Link from 'next/link';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const BASE =
  'h-14 rounded-full px-7.5 font-display text-base font-semibold whitespace-normal';

const VARIANTS = {
  /** Lime with a hard ink shadow: the one thing to do on the page. */
  primary: 'shadow-sticker hover:bg-primary/85',
  /** Violet outline on cream, for the secondary route. */
  outline:
    'border-2 border-brand bg-transparent text-brand hover:bg-accent hover:text-brand',
} as const;

type CtaLinkProps = {
  href: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: ReactNode;
};

/** The landing page's pill-shaped call-to-action links. */
export function CtaLink({ href, variant = 'primary', className, children }: CtaLinkProps) {
  return (
    <Button
      asChild
      className={cn(BASE, VARIANTS[variant], className)}
      variant={variant === 'primary' ? 'default' : 'outline'}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}
