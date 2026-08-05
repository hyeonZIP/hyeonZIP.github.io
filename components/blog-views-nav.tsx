import Link from 'next/link';

import { SERIES_PATH } from '@/lib/series';
import { TAGS_PATH } from '@/lib/tags';

/**
 * 블로그 탭 안의 보기 전환(글 / 태그 / 시리즈).
 * 활성 항목은 `usePathname()` 대신 **`current` prop** 으로 받는다 — 서버 컴포넌트로 남겨
 * 클라이언트 번들을 늘리지 않기 위해서다. 새 보기를 추가하면 `VIEWS` 와 `BlogView` 에 함께 넣을 것.
 */
export type BlogView = 'posts' | 'tags' | 'series';

const VIEWS: readonly { id: BlogView; href: string; label: string }[] = [
  { id: 'posts', href: '/', label: 'Posts' },
  { id: 'tags', href: TAGS_PATH, label: 'Tags' },
  { id: 'series', href: SERIES_PATH, label: 'Series' },
];

export function BlogViewsNav({ current }: { current: BlogView }) {
  return (
    <nav className="view-nav" aria-label="블로그 보기">
      {VIEWS.map(({ id, href, label }) => {
        const active = id === current;

        return (
          <Link
            key={id}
            href={href}
            className="view-nav__link"
            data-active={active ? 'true' : undefined}
            aria-current={active ? 'page' : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
