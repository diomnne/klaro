import Link from 'next/link';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const BASE =
  'h-14 rounded-full px-7.5 font-display text-base font-semibold whitespace-normal';

// Both CTAs lift onto the hard ink shadow only when pointed at or focused, so
// at rest the page has no sticker shadow competing with the hero preview.
const VARIANTS = {
  /** Plain lime: the one thing to do on the page. On hover and focus it takes
   * an ink border, the same colour as the shadow, so the two read as one
   * cut-out edge. At rest the
   * border is there but transparent, so the button doesn't change size, and
   * bg-clip-border paints the lime under it: Button's base clips the fill to
   * the padding box, which would show the surface behind as a ring. */
  primary:
    'border-2 border-transparent bg-clip-border hover:border-foreground hover:bg-primary/85 hover:shadow-sticker focus-visible:border-foreground focus-visible:shadow-sticker',
  /** Violet outline on cream, for the secondary route. No fill on hover; the
   * outline turns ink to match the shadow. */
  outline:
    'border-2 border-brand bg-transparent text-brand hover:border-foreground hover:bg-transparent hover:text-brand hover:shadow-sticker focus-visible:border-foreground focus-visible:shadow-sticker',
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
