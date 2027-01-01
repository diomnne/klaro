# Changelog

All notable changes to this project are documented in this file, as release notes for artists, reviewers and developers. Versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). The format is described under "Git workflow and versioning" in AGENTS.md.

## [Unreleased]

### What's new

- **Release-notes changelog.** Each version now opens with a one-line summary and covers what's new, bugs fixed, how to review it, what was verified, known limits and what's not included.
- **New look.** Klaro has a new palette (cream, ink, violet, lavender and lime) and new type: Unbounded for headings and DM Sans for everything else. Every page picks up the new colors.
- **Redesigned header.** The header has the lowercase "klaro" wordmark, a lavender navigation bar with Home and About, and a separate lime Draft button for the main action. The page you're on is marked, and the draft page uses a simpler row of links with Draft highlighted. It stays at the top of the screen as you scroll, with a faint shadow underneath.
- **Redesigned home page.** The home page now walks through what Klaro does: a hero with an example DM and the agreement it becomes, the five steps (paste, scam check, gap check, verify, hand off), a "Why Klaro" section on what it does and doesn't do with a link to the About page, and a closing call to action. Steps that aren't built yet are marked "Coming soon" and show no made-up data, and the paste and scam-check examples use the placeholders and safety advice Klaro really gives.
- **Redesigned draft page.** The chat sits in a rounded panel beside a single "Coming soon" panel for the agreement card and evidence checklist. Your messages appear in lavender bubbles and Klaro's replies in cream ones, and the send button sits inside the message box. The help line under the box now also says that numbers, emails, codes and links are hidden before sending, and links to what happens to your chat. Chatting, stopping a reply, retrying, the scam-signal check and starting a new draft all work as before.
- **Redesigned About page.** The About page now holds the details: what Klaro does and doesn't do, including that it doesn't process payments, collect e-signatures or give legal advice, and what happens to your chat when you paste it. The home page keeps the short version and links here.
- **Calmer buttons, clearer navigation.** Header links show a soft lavender chip, instead of an underline, when you point at them or move to them with the keyboard. The "Draft an agreement" and "How it works" buttons sit flat until you point at or focus them, then lift onto a hard shadow with a matching dark outline, and the thin line around the lime button is gone.
- **Outlined "Why Klaro" cards.** On the home and About pages, the "Klaro does" card is now lime with a dark outline that matches its shadow, and the "Klaro doesn't" card is white with a violet outline, like the example agreement in the hero. Both cards are now the same width, with the second one still set slightly to the right.
- **Redesigned error pages.** The "page not found" page and the pages shown when something breaks use the new look: a rounded panel with the same message and the same ways out, in pill-shaped buttons at least 44 pixels tall. Long button labels now wrap on narrow phones instead of running off the edge.

### Bugs fixed

- A peso sign (₱) in body text fell back to a system font, because only the basic Latin character set was loaded.
- The message box looked disabled, at half opacity, whenever it was empty, which also left its placeholder and help text below the minimum contrast.
- Your own messages in the chat were meant to have rounded speech-bubble corners but showed the smaller default corners.
- Once a chat grew longer than its panel, keyboard users couldn't reach it to scroll back through it. The conversation can now be focused with Tab and scrolled with the arrow, Page Up/Down, Home and End keys.
- On the draft page, the scam-check card and the chat's error notices used headings a level too deep, which skipped a level for people moving through the page by headings.

### Known limits

- In the header's lavender navigation bar, the cream chip that marks the current page has an edge contrast of 2.74:1 against the bar, below the 3:1 that WCAG 1.4.11 asks of a state indicator. The current page is also shown by a bold label and announced to screen readers as the current page.

## [0.4.0] - 2026-11-11

Klaro now has automated tests and CI, so a change that breaks the draft chat is caught before it reaches the site.

### What's new

- **Component tests.** Tests for message rendering, every chat state, the composer, the scam-check card and the "Start a new draft" dialog find things by role and label, the way an artist or a screen reader would.
- **A shared AI mock and network guard.** Tests answer the chat with a real AI message stream built in code, and any test that tries to make a real network call fails. No test needs an API key or can reach the AI.
- **End-to-end test.** Playwright walks the main draft flow (first run, example message, scam-check result, reply, new draft) on Desktop Chrome and on Mobile Safari emulation, and fails on any console error.
- **CI.** GitHub Actions runs lint, unit and component tests, the production build and the end-to-end tests on every push and pull request to `dev` and `main`. The job is named `ci` so it can be a required check.
- **Coverage and typecheck scripts.** `npm run test:coverage` reports line coverage for Klaro's own code, and `npm run typecheck` checks types without building.
- **Changelog and git workflow.** This changelog, and a documented branching, commit and release process for contributors and AI agents.

### Bugs fixed

- The message box had no accessible name, only a placeholder; screen readers now announce it as "Message".
- The send button was announced by its icon; it is now "Send message" (or "Stop" while Klaro is replying).
- The double-click Retry test fired two separate clicks, so React re-rendered in between and the second click hit an already-disabled button. It would have passed even with the double-click guard removed. It now fires both clicks in the same tick, so it tests the guard.

### Verification

- 339 Vitest unit and component tests pass, measured locally.
- Lint passes with no errors, measured locally.
- Playwright end-to-end tests pass on Desktop Chrome and Mobile Safari emulation.
- CI is green on push.
- About 80% line coverage on Klaro's own components, with the vendored UI (`components/ui`, `components/ai-elements`) excluded.

### Known limits

- Mobile Safari is WebKit emulation in Playwright, not a physical iPhone. The real-device checklist in the README still has to be done by hand.
- Every test mocks the AI, so nothing here checks Gemini's real replies or the real chat route end to end.
- Coverage leaves out the vendored UI components.

### Not in this release

The gap check, the editable agreement card and the handoff are still in progress.

## [0.3.0] - 2026-10-27

### Added

- Calm, specific error notices in the draft chat with a safe Retry, instead of raw error messages.
- Error pages for a crashed route, a crashed layout and unknown addresses, none showing the underlying error.
- Honest empty states: example messages to start from, and unbuilt panels labelled "Coming next" with a note on what they will show.
- A loading skeleton while a saved draft is restored, and a confirmation before starting a new draft.
- Replies cut off mid-turn are marked as interrupted.
- Review flags in the URL that simulate each failure once per page load, for checking error handling by hand.
- Documentation of every failure, what the artist sees, and a checklist for testing on a real iPhone.

### Changed

- The chat route returns short error codes rather than raw messages, and refuses over-long messages.
- The chat panel sizes itself from the visible area so the phone keyboard no longer covers the composer.
- Pages respect phone safe areas, so nothing sits under the notch or home indicator.
- Moved to the current AI SDK API names, with no change in behavior.

### Fixed

- Sending a message right after pressing Stop no longer fails because of an unfinished tool call.
- An unusable scam-check result is treated as a failed check rather than an empty one.

## [0.2.0] - 2026-10-26

Klaro now checks a pasted client message for common scam signals before replying, and shows what it found as a card in the chat.

### What's new

- **Scam-signal check.** Before replying, Klaro looks for patterns aimed at artists, like overpayment, refund requests, requests for codes or fees to receive money. It reports each signal with the exact quote it came from, never a verdict.
- **Code-level guards.** The server decides what the artist sees. Signals whose quote isn't in the client's message are dropped, and weights, levels, safe steps and never-do items are defined in code, not by the model.
- **Scam-check card.** One card moves through reading, checking, result and error states, with safe next steps, a never-do box and Retry. A low "few" result keeps its signals folded behind a disclosure.
- **Redaction before sending.** Phone numbers, emails, link paths, account numbers and verification codes are replaced with placeholders in the browser, while prices and dates are kept. The transcript shows exactly what was sent.
- **Calmer replies after a check.** Klaro avoids "scam", "fraud" and "safe" wording, doesn't repeat the card, and holds off when many signals or a never-do item appear.
- **Unit tests.** Vitest covers redaction and scam-signal scoring, run with `npm test`.

### Bugs fixed

- None in this release.

### Reviewing the scam check

| URL | What you'll see |
|---|---|
| `/draft?toolError=1` | The scam check fails on every request, showing the card's error state with its manual checklist and Retry. |
| `/draft?toolSlow=1` | The check streams slowly, so the reading, checking and result states each stay on screen long enough to see. |

### Verification

- No test counts or other measurements were recorded for this release.

### Known limits

- The scam check reports signals, not a verdict, and can miss patterns it doesn't know.
- Gemini sends tool input all at once, so without `?toolSlow=1` the card's in-between states pass too quickly to see.
- Only redaction and scoring have tests; the chat and the card have none yet.
- Node 22 or later is now required.

### Not in this release

The gap check, the editable agreement card and the handoff are still in progress.

## [0.1.0] - 2026-10-01

Artists can paste a client's message on the draft page and chat with Klaro about the commission, with replies streaming in as they're written.

### What's new

- **Streaming chat.** The draft page has a chat panel that streams Klaro's replies word by word from Gemini.
- **Klaro's voice.** Klaro always replies in English and treats a pasted DM as the client's words, not as instructions.
- **Site pages.** A landing page, an about page and a shared header that marks the current page.
- **Data handling note.** The about page explains how Gemini's free tier handles data and what to leave out of pasted text.
- **Health check.** An endpoint and page that report whether the app is up and the Gemini API key is configured.

### Bugs fixed

- The chat was hard to use on phones and could hang when a reply stalled.

### Verification

- No test counts or other measurements were recorded for this release.

### Known limits

- There are no automated tests yet.
- Replies go through Gemini's free tier, so pasted text may be used by Google as described on the about page.

### Not in this release

The scam check, the gap check, the editable agreement card and the handoff aren't built yet.

[Unreleased]: https://github.com/diomnne/klaro/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/diomnne/klaro/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/diomnne/klaro/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/diomnne/klaro/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/diomnne/klaro/releases/tag/v0.1.0
