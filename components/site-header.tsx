import Link from 'next/link';

import { NavLink } from '@/components/nav-link';
import { cn } from '@/lib/utils';

// 44px tall on phones for a comfortable tap; the design's 38px from sm up.
// The current page stays in the foreground color: on the lavender pill it's
// the only token that reaches 4.5:1 (5.24). It's set explicitly so it doesn't
// follow a later change to the other links. NavLink marks the current page
// with aria-current for assistive tech.
const NAV_LINK_CLASS =
  'inline-flex min-h-11 items-center rounded-full px-3 font-display text-[0.8125rem] font-semibold text-foreground decoration-2 underline-offset-4 hover:underline aria-[current=page]:text-foreground sm:min-h-0 sm:px-4.5 sm:py-2.5';

// Below md the nav is a row of its own, as wide as the header, so the links
// share the pill equally instead of bunching at its left.
const NAV_LINK_LAYOUT_CLASS = 'flex-1 justify-center md:flex-none';

// Draft is the main action, not one of the tabs. Inside the lavender bar a
// lime pill read as the selected option, so it sits outside the bar as a
// button with the same hard ink shadow as the page's other main buttons.
// Ink on lime is 9.35:1; the ink shadow gives it a visible edge on cream.
const DRAFT_LINK_CLASS =
  'inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-primary px-5 font-display text-[0.8125rem] font-semibold text-primary-foreground shadow-sticker hover:bg-primary/85 active:translate-y-px';

export function SiteHeader() {
  return (
    // Sticky, full-bleed and opaque, so page content scrolls under it rather
    // than showing through or beside it. It pads the top safe-area inset itself
    // (the body pads the other three sides), so once stuck its own background
    // covers a phone's notch area. The root's scroll-padding in the layout
    // keeps anchors and focused elements from landing underneath it.
    <header className="sticky top-0 z-40 bg-background pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex w-full max-w-site flex-col gap-3 px-4 py-5.5 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-4">
        {/* self-start: in the stacked layout a flex item stretches across the
            row, which would make the whole row the link's tap and focus area. */}
        <Link
          className="self-start rounded-md font-display text-2xl font-extrabold tracking-tight text-brand md:self-auto"
          href="/"
        >
          klaro
        </Link>
        {/* Draft stays inside the nav landmark: it's still navigation, and
            NavLink marks it as the current page on /draft. */}
        <nav aria-label="Main" className="flex items-center gap-2 md:gap-3">
          <div className="on-secondary flex flex-1 items-center gap-1 rounded-full bg-secondary p-1.5 sm:gap-2 md:flex-none">
            <NavLink className={cn(NAV_LINK_CLASS, NAV_LINK_LAYOUT_CLASS)} href="/#features">
              Features
            </NavLink>
            <NavLink className={cn(NAV_LINK_CLASS, NAV_LINK_LAYOUT_CLASS)} href="/about">
              About
            </NavLink>
          </div>
          <NavLink className={DRAFT_LINK_CLASS} href="/draft">
            Draft
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
