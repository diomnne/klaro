import { cn } from '@/lib/utils';

type AsteriskProps = {
  /** Size, position and color (a `stroke-*` class). */
  className?: string;
  /** Arm thickness in viewBox units; thinner reads better at small sizes. */
  weight?: number;
};

/** A chunky eight-arm asterisk. Decorative: hidden from assistive tech. */
export function Asterisk({ className, weight = 18 }: AsteriskProps) {
  return (
    <svg aria-hidden="true" className={cn('shrink-0', className)} viewBox="0 0 100 100">
      <g strokeLinecap="round" strokeWidth={weight}>
        <line x1="50" x2="50" y1="12" y2="88" />
        <line x1="12" x2="88" y1="50" y2="50" />
        <line x1="23" x2="77" y1="23" y2="77" />
        <line x1="77" x2="23" y1="23" y2="77" />
      </g>
    </svg>
  );
}
