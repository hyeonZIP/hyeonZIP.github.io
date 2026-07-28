'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';

/** trailingSlash: true 라 href 는 모두 슬래시로 끝난다. */
const NAV_ITEMS = [
  { href: '/', label: '블로그', match: (path: string) => path === '/' || path.startsWith('/posts') },
  { href: '/portfolio/', label: '포트폴리오', match: (path: string) => path.startsWith('/portfolio') },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo">
          hyeon<span className="site-header__logo-accent">ZIP</span>
        </Link>

        <nav className="site-nav" aria-label="주요 메뉴">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav__link"
                data-active={active ? 'true' : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
