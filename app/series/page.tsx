import type { Metadata } from 'next';
import { Suspense } from 'react';

import { BlogViewsNav } from '@/components/blog-views-nav';
import { SeriesFilter } from '@/components/series-filter';
import { SeriesFilterView } from '@/components/series-filter-view';
import { getAllPostMeta, getAllSeries } from '@/lib/posts';

export const metadata: Metadata = { title: '시리즈' };

/**
 * 시리즈 뷰. 시리즈 요약과 글은 빌드 타임에 모두 내려주고, `?series=` 선택만 클라이언트에서 읽는다
 * (static export 라 쿼리를 서버가 볼 수 없다). `/tags/` 와 같은 구조다.
 */
export default async function SeriesPage() {
  const [series, posts] = await Promise.all([getAllSeries(), getAllPostMeta()]);

  return (
    <>
      <h1 className="page-title">시리즈</h1>
      <BlogViewsNav current="series" />

      <Suspense fallback={<SeriesFilterView series={series} posts={posts} selectedSeries={null} />}>
        <SeriesFilter series={series} posts={posts} />
      </Suspense>
    </>
  );
}
