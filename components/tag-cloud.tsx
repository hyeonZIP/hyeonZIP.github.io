import Link from 'next/link';

import { TAGS_PATH, tagHref, type TagCount } from '@/lib/tags';

/**
 * 사용 횟수를 함께 보여주는 태그 칩 목록. 선택된 칩은 강조되고, 다시 누르면 선택이 풀린다
 * (선택 해제 = 쿼리 없는 `/tags/` 로 가는 링크).
 *
 * 상태를 링크로 표현하므로 static export 에서도 새로고침·뒤로가기·링크 공유가 그대로 동작한다.
 * `components/tag-chips.tsx` 는 개수 없는 단순 칩(카드·상세용)이라 역할이 다르다.
 */
export function TagCloud({ tags, selectedTag }: { tags: TagCount[]; selectedTag: string | null }) {
  if (tags.length === 0) return null;

  return (
    <ul className="tag-cloud" aria-label="전체 Tags">
      {tags.map(({ tag, count }) => {
        const selected = tag === selectedTag;

        return (
          <li key={tag}>
            <Link
              href={selected ? TAGS_PATH : tagHref(tag)}
              className="tag-chip tag-chip--counted"
              data-selected={selected ? 'true' : undefined}
              aria-current={selected ? 'true' : undefined}
              // 칩은 화면 위쪽에 있고 아래 목록만 바뀌므로 스크롤을 리셋하지 않는다.
              scroll={false}
            >
              {tag}
              <span className="tag-chip__count">{count}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
