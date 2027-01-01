// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SiteNav } from './site-nav';

const navigation = vi.hoisted(() => ({ pathname: '/' }));

vi.mock('next/navigation', () => ({
  usePathname: () => navigation.pathname,
}));

describe('SiteNav', () => {
  beforeEach(() => {
    navigation.pathname = '/';
  });

  it.each([
    ['/', 'Home'],
    ['/about', 'About'],
    ['/draft', 'Draft'],
  ])('marks only %s’s link as the current page', (pathname, current) => {
    navigation.pathname = pathname;
    render(<SiteNav />);

    const nav = screen.getByRole('navigation', { name: 'Main' });
    const marked = within(nav)
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'page');

    expect(marked).toHaveLength(1);
    expect(marked[0].textContent).toBe(current);
  });

  it('keeps Home, About and Draft on every route', () => {
    for (const pathname of ['/', '/about', '/draft']) {
      navigation.pathname = pathname;
      const { unmount } = render(<SiteNav />);

      const names = within(screen.getByRole('navigation', { name: 'Main' }))
        .getAllByRole('link')
        .map((link) => link.textContent);

      expect(names).toEqual(['Home', 'About', 'Draft']);
      unmount();
    }
  });
});
