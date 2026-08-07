'use client';

import { useSearchParams } from 'next/navigation';

import { TagFilterView } from '@/components/tag-filter-view';
import type { PostMeta } from '@/lib/post-meta';
import { TAG_QUERY_PARAM, type TagCount } from '@/lib/tags';

/**
 * URL 쿼리(`?tag=`)를 읽어 태그 뷰를 그린다. 필터 상태를 URL 에만 두므로
 * 새로고침·뒤로가기·링크 공유에서 선택이 그대로 유지된다.
 *
 * static export 에서는 빌드 타임에 쿼리를 알 수 없어 `useSearchParams()` 가 항상
 * **`<Suspense>` 경계**를 요구한다. 정적 HTML 에는 fallback 이 들어가므로
 * fallback 도 같은 `<TagFilterView>` 로(선택 없음 상태) 그려 첫 페인트를 맞춘다.
 */
export function TagFilter({ tags, posts }: { tags: TagCount[]; posts: PostMeta[] }) {
  const selectedTag = useSearchParams().get(TAG_QUERY_PARAM);

  // 존재하지 않는 태그가 쿼리에 오면 선택 없음으로 취급한다(빈 목록 대신 전체 목록).
  const known = selectedTag && tags.some((entry) => entry.tag === selectedTag) ? selectedTag : null;

  return <TagFilterView tags={tags} posts={posts} selectedTag={known} />;
}
