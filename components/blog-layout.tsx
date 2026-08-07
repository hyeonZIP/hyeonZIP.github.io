import type { ReactNode } from 'react';

import { BlogSidebar } from '@/components/blog-sidebar';
import type { SeriesSummary } from '@/lib/series';
import type { TagCount } from '@/lib/tags';

/**
 * 블로그 뷰(글/태그/시리즈) 공통 2단 레이아웃 — 본문 좌측 + 태그·시리즈 사이드바 우측.
 *
 * 세 페이지가 같은 마크업을 보게 하는 게 목적이라 여기도 **순수 표현 서버 컴포넌트**다
 * (클라이언트 훅이 없어야 `BlogSidebar` 의 "번들이 늘지 않는다" 성질이 유지된다).
 * 데이터는 각 페이지가 빌드 타임에 `getAllTags()`/`getAllSeries()` 로 계산해 넘긴다.
 *
 * 필터 뷰(`/tags/`·`/series/`)에서 `<Suspense>` 는 `children` 안에 있으므로
 * 사이드바는 자동으로 경계 **바깥**의 정적 영역에 남는다.
 *
 * 폭·좁은 화면 처리는 `.blog-layout`(app/globals.css)에 있다.
 */
export function BlogLayout({
  tags,
  series,
  children,
}: {
  tags: TagCount[];
  series: SeriesSummary[];
  children: ReactNode;
}) {
  return (
    <div className="blog-layout">
      <div className="blog-layout__main">{children}</div>
      <BlogSidebar tags={tags} series={series} />
    </div>
  );
}
