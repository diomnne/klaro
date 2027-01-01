import Link from 'next/link';

import { SiteNav } from '@/components/site-nav';

export function SiteHeader() {
  return (
    // Sticky, full-bleed and opaque, so page content scrolls under it rather
    // than showing through or beside it. It pads the top safe-area inset itself
    // (the body pads the other three sides), so once stuck its own background
    // covers a phone's notch area. The root's scroll-padding in the layout
    // keeps anchors and focused elements from landing underneath it.
    <header className="sticky top-0 z-40 bg-background pt-[env(safe-area-inset-top)] shadow-header">
      {/* Below md: the wordmark on one row, the nav on a full-width row below. */}
      <div className="mx-auto flex w-full max-w-site flex-col gap-3 px-4 py-5.5 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-4">
        {/* self-start: in the stacked layout a flex item stretches across the
            row, which would make the whole row the link's tap and focus area. */}
        <Link
          className="self-start rounded-md font-display text-2xl font-extrabold tracking-tight text-brand md:self-auto"
          href="/"
        >
          klaro
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
