'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';

/** trailingSlash: true 라 href 는 모두 슬래시로 끝난다. */
const NAV_ITEMS = [
  {
    href: '/',
    label: 'Blog',
    // 태그·시리즈 뷰도 블로그 탭 안이다. 블로그 하위 경로가 늘어나면 여기에 추가할 것.
    match: (path: string) =>
      path === '/' ||
      path.startsWith('/posts') ||
      path.startsWith('/tags') ||
      path.startsWith('/series'),
  },
  { href: '/portfolio/', label: 'Portfolio', match: (path: string) => path.startsWith('/portfolio') },
  { href: '/resume/', label: 'Resume', match: (path: string) => path.startsWith('/resume') },
] as const;

/**
 * 소유자용 에디터 진입점은 로컬 개발 서버에만 둔다 (배포된 사이트에는 입구가 없다).
 *
 * `process.env.NODE_ENV` 는 번들러가 **빌드 타임에 리터럴로 치환**하므로 이 상수는
 * 프로덕션 빌드에서 `false` 로 접히고 아래 분기가 통째로 제거된다 —
 * 정적 HTML·클라이언트 번들 어디에도 `/write/` 링크가 남지 않는다.
 * 런타임 분기(useState/useEffect)로 만들면 HTML 에 남거나 hydration mismatch 가 난다.
 */
const SHOW_WRITE_LINK = process.env.NODE_ENV === 'development';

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

        {/* 소유자용 에디터. 탭(블로그/포트폴리오)과 성격이 달라 네비 밖에 둔다.
            개발 서버에서만 렌더된다 — /write/ 라우트 자체는 빌드에 남아 URL 로 접근할 수 있다. */}
        {SHOW_WRITE_LINK && (
          <Link
            href="/write/"
            className="site-header__write"
            data-active={pathname.startsWith('/write') ? 'true' : undefined}
          >
            글쓰기
          </Link>
        )}

        <ThemeToggle />
      </div>
    </header>
  );
}
