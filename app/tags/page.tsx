import type { Metadata } from 'next';

import { PostCard } from '@/components/post-card';
import { TagChips } from '@/components/tag-chips';
import { getAllPostMeta, getAllTags } from '@/lib/posts';

export const metadata: Metadata = { title: '태그' };

/**
 * 태그 뷰. 지금은 전체 태그와 전체 글만 보여준다.
 * `?tag=` 쿼리로 목록을 좁히고 선택 태그를 강조하는 필터링은 US-006 에서 붙인다.
 */
export default async function TagsPage() {
  const [tags, posts] = await Promise.all([getAllTags(), getAllPostMeta()]);

  return (
    <>
      <h1 className="page-title">태그</h1>
      <p className="page-description">태그 {tags.length}개</p>

      {tags.length === 0 ? (
        <p className="empty-state">아직 태그가 없습니다.</p>
      ) : (
        <div className="tag-cloud">
          <TagChips tags={tags.map((entry) => entry.tag)} label="전체 태그" />
        </div>
      )}

      <ul className="post-list">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </ul>
    </>
  );
}
