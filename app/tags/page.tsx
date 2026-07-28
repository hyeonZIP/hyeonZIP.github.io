import type { Metadata } from 'next';
import { Suspense } from 'react';

import { BlogViewsNav } from '@/components/blog-views-nav';
import { TagFilter } from '@/components/tag-filter';
import { TagFilterView } from '@/components/tag-filter-view';
import { getAllPostMeta, getAllTags } from '@/lib/posts';

export const metadata: Metadata = { title: '태그' };

/**
 * 태그 뷰. 태그 목록과 글은 빌드 타임에 모두 내려주고, `?tag=` 필터링만 클라이언트에서 한다
 * (static export 라 쿼리를 서버가 볼 수 없다).
 *
 * fallback 은 선택 없음 상태의 같은 화면이라 정적 HTML 에도 전체 태그·전체 글이 그대로 들어간다.
 */
export default async function TagsPage() {
  const [tags, posts] = await Promise.all([getAllTags(), getAllPostMeta()]);

  return (
    <>
      <h1 className="page-title">태그</h1>
      <BlogViewsNav current="tags" />

      <Suspense fallback={<TagFilterView tags={tags} posts={posts} selectedTag={null} />}>
        <TagFilter tags={tags} posts={posts} />
      </Suspense>
    </>
  );
}
