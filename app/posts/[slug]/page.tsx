import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { MarkdownContent } from '@/components/markdown-content';
import { renderMarkdown } from '@/lib/markdown';
import { formatPostDate, getAllPostSlugs, getPostBySlug } from '@/lib/posts';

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

  return (
    <article>
      <header className="post-header">
        <h1 className="page-title">{post.title}</h1>
        <time className="post-header__date" dateTime={post.date}>
          {formatPostDate(post.date)}
        </time>
      </header>

      <MarkdownContent html={renderMarkdown(post.content)} />
    </article>
  );
}
