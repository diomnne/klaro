import type { Metadata, Viewport } from "next";
import { DM_Sans, Unbounded } from "next/font/google";

import { SiteHeader } from "@/components/site-header";

import "./globals.css";

// latin-ext as well: the peso sign (₱) is only in that subset, and prices in
// pasted DMs and scam-check quotes would otherwise fall back to a system font.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Display face for the wordmark and headings only, which never carry a price.
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

// Lets the page use the whole screen on a phone, including behind the notch and
// the home indicator. Browsers then report those areas as safe-area insets, and
// the body pads the sides and bottom by them so nothing interactive sits
// underneath. The top inset is padded by the sticky header instead.
export const viewport: Viewport = {
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Klaro",
  description:
    "AI-powered commission agreements for independent visual artists in the Philippines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The scroll padding is the sticky header's height (144px stacked below md,
    // about 96px in one row from md) plus 16px of room and the notch inset, so
    // in-page anchors and elements scrolled into view on focus stop below it.
    <html
      lang="en"
      className={`${dmSans.variable} ${unbounded.variable} h-full scroll-pt-[calc(10rem+env(safe-area-inset-top))] antialiased md:scroll-pt-[calc(7rem+env(safe-area-inset-top))]`}
    >
      <body className="min-h-full flex flex-col pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
