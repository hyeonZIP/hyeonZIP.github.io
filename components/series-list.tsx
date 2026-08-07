import Link from 'next/link';

import { formatPostDate } from '@/lib/post-meta';
import { SERIES_PATH, seriesHref, type SeriesSummary } from '@/lib/series';

/**
 * 시리즈 카드 목록. 카드마다 시리즈명 / 글 개수 / 최근 업데이트일을 보여준다.
 * 선택된 카드는 강조되고, 다시 누르면 선택이 풀린다(해제 = 쿼리 없는 `/series/` 로 가는 링크).
 *
 * 상태를 링크로 표현하므로 static export 에서도 새로고침·뒤로가기·링크 공유가 그대로 동작한다.
 */
export function SeriesList({
  series,
  selectedSeries,
}: {
  series: SeriesSummary[];
  selectedSeries: string | null;
}) {
  if (series.length === 0) return null;

  return (
    <ul className="series-list" aria-label="전체 Series">
      {series.map(({ series: name, count, updatedAt }) => {
        const selected = name === selectedSeries;

        return (
          <li key={name}>
            <Link
              href={selected ? SERIES_PATH : seriesHref(name)}
              className="series-card"
              data-selected={selected ? 'true' : undefined}
              aria-current={selected ? 'true' : undefined}
              // 카드는 화면 위쪽에 있고 아래 목록만 바뀌므로 스크롤을 리셋하지 않는다.
              scroll={false}
            >
              <span className="series-card__name">{name}</span>
              <span className="series-card__meta">
                <span className="series-card__count">글 {count}개</span>
                <time className="series-card__date" dateTime={updatedAt}>
                  최근 업데이트 {formatPostDate(updatedAt)}
                </time>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
