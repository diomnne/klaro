'use client';

import { focusComposer } from '@/components/draft/focus-composer';
import { PillButton } from '@/components/pill-button';

/** The "Coming next" panel's one action: sends the artist to the composer to paste a message. */
export function FocusComposerButton() {
  return (
    <PillButton className="self-start" onClick={focusComposer}>
      Paste a message
    </PillButton>
  );
}
