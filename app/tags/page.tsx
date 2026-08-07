import type { Metadata } from 'next';
import { Suspense } from 'react';

import { BlogLayout } from '@/components/blog-layout';
import { BlogViewsNav } from '@/components/blog-views-nav';
import { TagFilter } from '@/components/tag-filter';
import { TagFilterView } from '@/components/tag-filter-view';
import { getAllPostMeta, getAllSeries, getAllTags } from '@/lib/posts';

export const metadata: Metadata = { title: 'Tags' };

/**
 * 태그 뷰. 태그 목록과 글은 빌드 타임에 모두 내려주고, `?tag=` 필터링만 클라이언트에서 한다
 * (static export 라 쿼리를 서버가 볼 수 없다).
 *
 * fallback 은 선택 없음 상태의 같은 화면이라 정적 HTML 에도 전체 태그·전체 글이 그대로 들어간다.
 */
export default async function TagsPage() {
  const [tags, posts, series] = await Promise.all([
    getAllTags(),
    getAllPostMeta(),
    getAllSeries(),
  ]);

  return (
    // 사이드바는 <Suspense> 바깥이라 CSR bail-out 과 무관하게 정적 HTML 에 남는다.
    <BlogLayout tags={tags} series={series}>
      <h1 className="page-title">Tags</h1>
      <BlogViewsNav current="tags" />

      <Suspense fallback={<TagFilterView tags={tags} posts={posts} selectedTag={null} />}>
        <TagFilter tags={tags} posts={posts} />
      </Suspense>
    </BlogLayout>
  );
}
