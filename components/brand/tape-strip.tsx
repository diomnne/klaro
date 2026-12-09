import { cn } from '@/lib/utils';

type TapeStripProps = {
  /** Position, rotation and color (a `bg-*` class). */
  className?: string;
};

/**
 * A strip of washi tape across a card's top edge. The parent must be
 * positioned. Decorative: hidden from assistive tech.
 */
export function TapeStrip({ className }: TapeStripProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute h-7 w-24 opacity-90', className)}
    />
  );
}
