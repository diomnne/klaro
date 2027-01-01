'use client';

import { usePathname } from 'next/navigation';

import { NavLink } from '@/components/nav-link';

// The header follows the two design boards: the landing board's lavender pill
// and lime Draft button everywhere except /draft, which uses the draft
// board's plain links. NavLink sets aria-current="page" on the current link,
// and every style for the current page keys off that attribute. Every link
// points at a page, not a section, so each route has one marked: a "/#features"
// link would never match the pathname and "/" would have nothing current.

// Landing nav links inside the lavender pill. 44px tall on phones for a
// comfortable tap; the design's 38px from sm up. Below md the pill fills its
// row, so the links share it equally.
// The current page is a cream chip with a bolder label. The label is 14.37:1
// on the chip, but the chip's edge is only 2.74:1 against the lavender, under
// the 3:1 a state indicator should have; the 700 weight is the other cue.
// Hovering or focusing a link that isn't the current page shows a chip halfway
// between lavender and cream, in the same shape as the current-page chip; it's
// the only hover cue, so there's no underline. The current link is excluded so
// its chip never changes under the pointer. hover: only applies on devices
// that can hover, so a tap doesn't leave it stuck.
const HOVER_CHIP_CLASS =
  'not-aria-[current=page]:hover:bg-[color-mix(in_srgb,var(--secondary)_50%,var(--background))] not-aria-[current=page]:focus-visible:bg-[color-mix(in_srgb,var(--secondary)_50%,var(--background))]';

const PILL_LINK_CLASS = `inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-3 font-display text-[0.8125rem] font-semibold text-foreground aria-[current=page]:bg-background aria-[current=page]:font-bold aria-[current=page]:text-foreground sm:min-h-0 sm:px-4.5 sm:py-2.5 md:flex-none ${HOVER_CHIP_CLASS}`;

// Draft is the main action, not one of the tabs, so it sits outside the pill
// as a lime button. The export draws it without a shadow. Ink on lime is
// 9.35:1.
const DRAFT_BUTTON_CLASS =
  'inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-primary px-5 font-display text-[0.8125rem] font-semibold text-primary-foreground hover:bg-primary/85 active:translate-y-px';

// The draft board's links: no pill, ink at weight 500 in the body font. The
// current page is a lavender chip at weight 700 (ink on lavender is 5.24:1).
const PLAIN_LINK_CLASS = `inline-flex min-h-11 items-center rounded-full px-4 py-2.5 text-[0.9375rem] font-medium text-foreground aria-[current=page]:bg-secondary aria-[current=page]:font-bold ${HOVER_CHIP_CLASS}`;

/**
 * The main navigation. Focus rings come from the global :focus-visible rule
 * in globals.css: violet (--ring) on cream, switched to ink inside the
 * lavender pill by .on-secondary.
 */
export function SiteNav() {
  const pathname = usePathname();

  if (pathname === '/draft' || pathname.startsWith('/draft/')) {
    return (
      <nav aria-label="Main" className="flex items-center gap-1">
        <NavLink className={PLAIN_LINK_CLASS} href="/">
          Home
        </NavLink>
        <NavLink className={PLAIN_LINK_CLASS} href="/about">
          About
        </NavLink>
        <NavLink className={PLAIN_LINK_CLASS} href="/draft">
          Draft
        </NavLink>
      </nav>
    );
  }

  return (
    <nav aria-label="Main" className="flex items-center gap-2 md:gap-3">
      <div className="on-secondary flex flex-1 items-center gap-1 rounded-full bg-secondary p-1.5 sm:gap-2 md:flex-none">
        <NavLink className={PILL_LINK_CLASS} href="/">
          Home
        </NavLink>
        <NavLink className={PILL_LINK_CLASS} href="/about">
          About
        </NavLink>
      </div>
      <NavLink className={DRAFT_BUTTON_CLASS} href="/draft">
        Draft
      </NavLink>
    </nav>
  );
}
