import { PostCard } from '@/components/post-card';
import { TagCloud } from '@/components/tag-cloud';
import type { PostMeta } from '@/lib/post-meta';
import type { TagCount } from '@/lib/tags';

/**
 * 태그 뷰의 화면 전체(태그 칩 + 필터된 글 목록). `selectedTag` 만 받는 순수 표현 컴포넌트라
 * 서버(Suspense fallback = 필터 없는 초기 화면)와 클라이언트(`<TagFilter>`) 양쪽에서 같은 마크업을 그린다.
 *
 * 서버 전용 모듈(`lib/posts.ts`)을 임포트하면 안 된다 — 클라이언트 번들로 끌려온다.
 */
export function TagFilterView({
  tags,
  posts,
  selectedTag,
}: {
  tags: TagCount[];
  posts: PostMeta[];
  selectedTag: string | null;
}) {
  const filtered = selectedTag ? posts.filter((post) => post.tags.includes(selectedTag)) : posts;

  return (
    <>
      <p className="page-description">
        {selectedTag ? `‘${selectedTag}’ 태그의 글 ${filtered.length}개` : `태그 ${tags.length}개`}
      </p>

      {tags.length === 0 ? (
        <p className="empty-state">아직 태그가 없습니다.</p>
      ) : (
        <TagCloud tags={tags} selectedTag={selectedTag} />
      )}

      {filtered.length === 0 ? (
        <p className="empty-state">해당 태그의 글이 없습니다.</p>
      ) : (
        <ul className="post-list">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>
      )}
    </>
  );
}
