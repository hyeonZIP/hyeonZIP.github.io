import { PostCard } from '@/components/post-card';
import { SeriesList } from '@/components/series-list';
import type { PostMeta } from '@/lib/post-meta';
import { postsInSeries, type SeriesSummary } from '@/lib/series';

/**
 * 시리즈 뷰의 화면 전체(시리즈 카드 + 선택된 시리즈의 글 목록).
 * `selectedSeries` 만 받는 순수 표현 컴포넌트라 서버(Suspense fallback = 선택 없는 초기 화면)와
 * 클라이언트(`<SeriesFilter>`) 양쪽에서 같은 마크업을 그린다. `/tags/` 와 같은 구조다.
 *
 * 서버 전용 모듈(`lib/posts.ts`)을 임포트하면 안 된다 — 클라이언트 번들로 끌려온다.
 *
 * 글 목록은 시리즈를 골랐을 때만 그린다. 그래서 시리즈 미소속 글은 어떤 상태에서도 나타나지 않는다.
 */
export function SeriesFilterView({
  series,
  posts,
  selectedSeries,
}: {
  series: SeriesSummary[];
  posts: PostMeta[];
  selectedSeries: string | null;
}) {
  // 목록의 최신순이 아니라 읽는 순서(seriesOrder 오름차순)로 나열한다.
  const ordered = selectedSeries ? postsInSeries(posts, selectedSeries) : [];

  return (
    <>
      <p className="page-description">
        {selectedSeries
          ? `‘${selectedSeries}’ 시리즈의 글 ${ordered.length}개`
          : `시리즈 ${series.length}개`}
      </p>

      {series.length === 0 ? (
        <p className="empty-state">아직 시리즈가 없습니다.</p>
      ) : (
        <SeriesList series={series} selectedSeries={selectedSeries} />
      )}

      {series.length > 0 &&
        (selectedSeries === null ? (
          <p className="empty-state">시리즈를 선택하면 글이 순서대로 나열됩니다.</p>
        ) : (
          <ul className="post-list">
            {ordered.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </ul>
        ))}
    </>
  );
}
