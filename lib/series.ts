import type { PostMeta } from '@/lib/post-meta';

/**
 * 시리즈 뷰의 링크 규칙과 시리즈 내부 정렬 규칙.
 * `lib/posts.ts` 와 달리 node:fs 의존이 없어 **클라이언트 컴포넌트에서도 임포트할 수 있다**
 * (시리즈 필터가 브라우저에서 목록을 정렬한다).
 */

/** 시리즈 뷰 경로. trailingSlash: true 라 슬래시로 끝난다. */
export const SERIES_PATH = '/series/';

/** 선택된 시리즈를 담는 쿼리 파라미터 이름. static export 라 필터 상태는 쿼리로만 표현한다. */
export const SERIES_QUERY_PARAM = 'series';

/** 시리즈 하나의 요약. `updatedAt` 은 소속 글 중 가장 최근 날짜다. */
export type SeriesSummary = {
  series: string;
  /** 시리즈에 속한 글 개수 */
  count: number;
  /** ISO 날짜 문자열 (YYYY-MM-DD) */
  updatedAt: string;
};

/** `/series/?series=블로그%20만들기` 형태의 시리즈 필터 링크를 만든다. */
export function seriesHref(series: string): string {
  return `${SERIES_PATH}?${SERIES_QUERY_PARAM}=${encodeURIComponent(series)}`;
}

/**
 * 시리즈 내부 정렬: `seriesOrder` 오름차순(없으면 맨 뒤), 같으면 date 오름차순 → slug.
 * 목록의 최신순(date 내림차순)과 **정렬 축이 다르다** — 시리즈는 읽는 순서가 기준이다.
 */
export function bySeriesOrder(a: PostMeta, b: PostMeta): number {
  const orderA = a.seriesOrder ?? Number.POSITIVE_INFINITY;
  const orderB = b.seriesOrder ?? Number.POSITIVE_INFINITY;
  if (orderA !== orderB) return orderA - orderB;
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  return a.slug.localeCompare(b.slug);
}

/** 한 시리즈에 속한 글만 읽는 순서(`bySeriesOrder`)로 골라낸다. 입력 배열은 건드리지 않는다. */
export function postsInSeries(posts: PostMeta[], series: string): PostMeta[] {
  return posts.filter((post) => post.series === series).sort(bySeriesOrder);
}
