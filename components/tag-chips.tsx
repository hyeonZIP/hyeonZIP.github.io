import Link from 'next/link';

import { tagHref } from '@/lib/tags';

/**
 * 태그 칩 목록. 칩 하나하나가 태그 필터 뷰로 가는 링크다.
 *
 * 포스트 카드에서 쓸 때는 **카드 전체를 감싸는 `<Link>` 바깥**에 두어야 한다 —
 * 링크 안에 링크를 넣으면 마크업이 깨진다.
 */
export function TagChips({ tags, label = 'Tags' }: { tags: string[]; label?: string }) {
  if (tags.length === 0) return null;

  return (
    <ul className="tag-chips" aria-label={label}>
      {tags.map((tag) => (
        <li key={tag}>
          <Link href={tagHref(tag)} className="tag-chip">
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
