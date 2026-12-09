import type { ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * Klaro's soft secondary action: a cream pill, at least 44px tall at every
 * width. The edge uses the input token so it reads as a control at 3:1, not
 * the lighter divider color. Long labels wrap instead of overflowing a narrow
 * card, which needs `shrink` too: the vendored Button never shrinks.
 */
export function PillButton({ asChild, className, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button
      asChild={asChild}
      className={cn(
        'h-auto min-h-11 shrink rounded-full border-[1.5px] border-input bg-background px-4.5 py-2 text-center text-sm font-medium whitespace-normal text-foreground hover:bg-accent',
        className,
      )}
      size="default"
      // A link rendered through asChild keeps its own semantics.
      type={asChild ? undefined : 'button'}
      variant="outline"
      {...props}
    />
  );
}
