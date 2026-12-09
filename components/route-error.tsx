'use client';

import { TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { useEffect, type ReactNode } from 'react';

import { PillButton } from '@/components/pill-button';
import { STATUS_PRIMARY_ACTION_CLASS, StatusPanel } from '@/components/status-panel';
import { Button } from '@/components/ui/button';

type RouteErrorProps = {
  /** The error the boundary caught. Logged in the console, never shown. */
  error: Error & { digest?: string };
  /** Re-fetches and re-renders the segment. */
  onRetry: () => void;
  title: string;
  children: ReactNode;
  /** An extra way out, for errors a plain retry can't fix. */
  extraAction?: ReactNode;
};

/**
 * The calm page a failed route shows. It says what happened and what is safe,
 * and offers a retry and a way home. The error itself goes to the console for
 * whoever is debugging; the message is never rendered, since in production it
 * is a generic string and in development it can carry internals.
 */
export function RouteError({
  error,
  onRetry,
  title,
  children,
  extraAction,
}: RouteErrorProps) {
  useEffect(() => {
    console.error('[route error]', error);
  }, [error]);

  return (
    <StatusPanel
      actions={
        <>
          <Button
            className={STATUS_PRIMARY_ACTION_CLASS}
            onClick={onRetry}
            size="default"
            type="button"
          >
            Try again
          </Button>
          {extraAction}
          <PillButton asChild>
            <Link href="/">Go to the home page</Link>
          </PillButton>
        </>
      }
      footnote={
        error.digest ? `If you contact us, mention this reference: ${error.digest}` : null
      }
      icon={<TriangleAlert aria-hidden="true" />}
      title={title}
    >
      {children}
    </StatusPanel>
  );
}
