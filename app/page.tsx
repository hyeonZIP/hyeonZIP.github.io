import { BlogLayout } from '@/components/blog-layout';
import { BlogViewsNav } from '@/components/blog-views-nav';
import { PostCard } from '@/components/post-card';
import { getAllPostMeta, getAllSeries, getAllTags } from '@/lib/posts';

export default async function Home() {
  const [posts, tags, series] = await Promise.all([
    getAllPostMeta(),
    getAllTags(),
    getAllSeries(),
  ]);

  return (
    <BlogLayout tags={tags} series={series}>
      <h1 className="page-title">블로그</h1>
      <BlogViewsNav current="posts" />
      <p className="page-description">기록하고 정리한 글 {posts.length}개</p>

      {posts.length === 0 ? (
        <p className="empty-state">아직 발행된 글이 없습니다.</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>
      )}
    </BlogLayout>
  );
}
