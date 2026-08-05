import type { Metadata } from 'next';
import { Suspense } from 'react';

import { BlogLayout } from '@/components/blog-layout';
import { BlogViewsNav } from '@/components/blog-views-nav';
import { SeriesFilter } from '@/components/series-filter';
import { SeriesFilterView } from '@/components/series-filter-view';
import { getAllPostMeta, getAllSeries, getAllTags } from '@/lib/posts';

export const metadata: Metadata = { title: 'Series' };

/**
 * 시리즈 뷰. 시리즈 요약과 글은 빌드 타임에 모두 내려주고, `?series=` 선택만 클라이언트에서 읽는다
 * (static export 라 쿼리를 서버가 볼 수 없다). `/tags/` 와 같은 구조다.
 */
export default async function SeriesPage() {
  const [series, posts, tags] = await Promise.all([
    getAllSeries(),
    getAllPostMeta(),
    getAllTags(),
  ]);

  return (
    // 사이드바는 <Suspense> 바깥이라 CSR bail-out 과 무관하게 정적 HTML 에 남는다.
    <BlogLayout tags={tags} series={series}>
      <h1 className="page-title">Series</h1>
      <BlogViewsNav current="series" />

      <Suspense fallback={<SeriesFilterView series={series} posts={posts} selectedSeries={null} />}>
        <SeriesFilter series={series} posts={posts} />
      </Suspense>
    </BlogLayout>
  );
}
