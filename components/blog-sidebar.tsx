import Link from 'next/link';

import { seriesHref, type SeriesSummary } from '@/lib/series';
import { tagHref, type TagCount } from '@/lib/tags';

/**
 * 블로그 뷰(글/태그/시리즈) 우측에 붙는 태그·시리즈 목록.
 *
 * props 만 받는 **순수 표현 서버 컴포넌트**다 — 클라이언트 훅이 없어야 세 뷰에 붙여도 번들이 늘지 않는다.
 * 그래서 현재 선택 항목 강조도 없다(그건 `useSearchParams()` 가 필요해 클라이언트 컴포넌트가 된다).
 * 타입·링크 규칙은 `lib/tags.ts` / `lib/series.ts` 에서만 가져온다 — `lib/posts.ts` 는 node:fs 를 쓰므로
 * 여기서 임포트하면 이 컴포넌트를 클라이언트에서 쓸 수 없게 된다.
 *
 * 정렬은 **props 순서를 그대로 따른다**(태그: 사용 횟수 내림차순, 시리즈: 최근 업데이트순).
 * 정렬 규칙의 단일 출처는 `getAllTags()`/`getAllSeries()` 라 여기서 다시 정렬하면 출처가 갈라진다.
 *
 * 배치(2단 레이아웃·좁은 화면 숨김)는 이 컴포넌트가 아니라 페이지 쪽 `.blog-layout` 이 맡는다.
 */
export function BlogSidebar({ tags, series }: { tags: TagCount[]; series: SeriesSummary[] }) {
  if (tags.length === 0 && series.length === 0) return null;

  return (
    <aside className="blog-sidebar">
      {tags.length > 0 && (
        <section className="blog-sidebar__section" aria-labelledby="blog-sidebar-tags">
          <h2 className="blog-sidebar__title" id="blog-sidebar-tags">
            Tags
          </h2>
          <ul className="blog-sidebar__list">
            {tags.map(({ tag, count }) => (
              <li key={tag}>
                {/* 칩 목록(.tag-cloud)과 달리 다른 뷰에서도 눌리므로 스크롤은 기본값(상단 이동)에 맡긴다. */}
                <Link href={tagHref(tag)} className="blog-sidebar__item">
                  <span className="blog-sidebar__label">{tag}</span>
                  <span className="blog-sidebar__count">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {series.length > 0 && (
        <section className="blog-sidebar__section" aria-labelledby="blog-sidebar-series">
          <h2 className="blog-sidebar__title" id="blog-sidebar-series">
            Series
          </h2>
          <ul className="blog-sidebar__list">
            {series.map(({ series: name, count }) => (
              <li key={name}>
                <Link href={seriesHref(name)} className="blog-sidebar__item">
                  <span className="blog-sidebar__label">{name}</span>
                  <span className="blog-sidebar__count">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}
