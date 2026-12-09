import { Search } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { PillButton } from '@/components/pill-button';
import { STATUS_PRIMARY_ACTION_CLASS, StatusPanel } from '@/components/status-panel';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page not found — Klaro',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <StatusPanel
      actions={
        <>
          <Button asChild className={STATUS_PRIMARY_ACTION_CLASS} size="default">
            <Link href="/draft">Check a client&rsquo;s message</Link>
          </Button>
          <PillButton asChild>
            <Link href="/">Go to the home page</Link>
          </PillButton>
        </>
      }
      icon={<Search aria-hidden="true" />}
      title="That page doesn’t exist"
    >
      <p>
        The address may have a typo, or the page may have moved. To check a client&rsquo;s
        message, start from the draft page.
      </p>
    </StatusPanel>
  );
}
