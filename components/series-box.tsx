import Link from 'next/link';

import type { SeriesNavigation } from '@/lib/posts';
import { seriesHref } from '@/lib/series';

/** 시리즈 안에서의 위치와 앞뒤 글 링크. 시리즈 소속 글에서만 렌더한다. */
export function SeriesBox({ navigation }: { navigation: SeriesNavigation }) {
  const { series, position, total, previous, next } = navigation;

  return (
    <nav className="series-box" aria-label={`Series: ${series}`}>
      <p className="series-box__head">
        <span className="series-box__label">Series</span>
        {/* 시리즈명을 누르면 시리즈 뷰에서 전체 순서를 볼 수 있다. */}
        <Link href={seriesHref(series)} className="series-box__name">
          {series}
        </Link>
        <span className="series-box__count">
          {position}/{total}
        </span>
      </p>

      <ul className="series-nav">
        <li className="series-nav__item">
          {previous ? (
            <Link href={`/posts/${previous.slug}/`} className="series-nav__link">
              <span className="series-nav__direction">← 이전 글</span>
              <span className="series-nav__title">{previous.title}</span>
            </Link>
          ) : (
            <span className="series-nav__empty">시리즈의 첫 글입니다</span>
          )}
        </li>
        <li className="series-nav__item series-nav__item--next">
          {next ? (
            <Link href={`/posts/${next.slug}/`} className="series-nav__link">
              <span className="series-nav__direction">다음 글 →</span>
              <span className="series-nav__title">{next.title}</span>
            </Link>
          ) : (
            <span className="series-nav__empty">시리즈의 마지막 글입니다</span>
          )}
        </li>
      </ul>
    </nav>
  );
}
