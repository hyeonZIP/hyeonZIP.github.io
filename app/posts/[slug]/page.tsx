import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Comments } from '@/components/comments';
import { MarkdownContent } from '@/components/markdown-content';
import { PostStatsBar } from '@/components/post-stats-bar';
import { SeriesBox } from '@/components/series-box';
import { TagChips } from '@/components/tag-chips';
import { renderMarkdown } from '@/lib/markdown';
import { formatPostDate, getAllPostSlugs, getPostBySlug, getSeriesNavigation } from '@/lib/posts';

type PageProps = { params: Promise<{ slug: string }> };

/** static export 필수: 모든 slug 를 빌드 타임에 알려준다. */
export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return { title: post.title, description: post.description };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const series = await getSeriesNavigation(slug);

  return (
    <>
      <article>
        <header className="post-header">
          <h1 className="page-title">{post.title}</h1>
          <time className="post-header__date" dateTime={post.date}>
            {formatPostDate(post.date)}
          </time>
          {post.tags.length > 0 && (
            <div className="post-header__tags">
              <TagChips tags={post.tags} />
            </div>
          )}
        </header>

        {series && <SeriesBox navigation={series} />}

        <MarkdownContent html={renderMarkdown(post.content)} />

        {/* 조회수 +1 은 이 컴포넌트가 마운트될 때 클라이언트에서 일어난다. */}
        <PostStatsBar slug={slug} />
      </article>

      <Comments />
    </>
  );
}
