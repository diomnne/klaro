import { cn } from '@/lib/utils';

type WaveEdgeProps = {
  /** Fill color (a `fill-*` class) matching the section it tops. */
  className?: string;
};

/**
 * A wavy top edge for a full-bleed section. It sits inside the section and
 * hangs above it; overlapping by a pixel hides the seam between the two.
 */
export function WaveEdge({ className }: WaveEdgeProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn('-mt-14.75 block h-15 w-full', className)}
      preserveAspectRatio="none"
      viewBox="0 0 1440 60"
    >
      <path d="M0 40 C 180 0 360 60 540 30 S 900 0 1080 30 S 1320 60 1440 24 V60 H0 Z" />
    </svg>
  );
}
