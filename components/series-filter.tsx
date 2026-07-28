'use client';

import { useSearchParams } from 'next/navigation';

import { SeriesFilterView } from '@/components/series-filter-view';
import type { PostMeta } from '@/lib/post-meta';
import { SERIES_QUERY_PARAM, type SeriesSummary } from '@/lib/series';

/**
 * URL 쿼리(`?series=`)를 읽어 시리즈 뷰를 그린다. 선택 상태를 URL 에만 두므로
 * 새로고침·뒤로가기·링크 공유에서 선택이 그대로 유지된다.
 *
 * static export 에서 `useSearchParams()` 는 항상 **`<Suspense>` 경계**를 요구한다.
 * 정적 HTML 에는 fallback 이 들어가므로 fallback 도 같은 `<SeriesFilterView>` 로(선택 없음 상태)
 * 그려 첫 페인트를 맞춘다.
 */
export function SeriesFilter({
  series,
  posts,
}: {
  series: SeriesSummary[];
  posts: PostMeta[];
}) {
  const selected = useSearchParams().get(SERIES_QUERY_PARAM);

  // 존재하지 않는 시리즈가 쿼리에 오면 선택 없음으로 취급한다(빈 목록 대신 시리즈 목록).
  const known = selected && series.some((entry) => entry.series === selected) ? selected : null;

  return <SeriesFilterView series={series} posts={posts} selectedSeries={known} />;
}
