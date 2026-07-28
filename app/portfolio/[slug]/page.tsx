import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { MarkdownContent } from '@/components/markdown-content';
import { renderMarkdown } from '@/lib/markdown';
import { getAllPortfolioSlugs, getPortfolioBySlug } from '@/lib/portfolio';

/**
 * 카드 링크가 404 나지 않도록 한 최소 구현이다.
 * 기간·기술 스택 칩·외부 링크 버튼을 갖춘 상세 헤더는 US-014 몫.
 */

type PageProps = { params: Promise<{ slug: string }> };

/** static export 필수: 모든 slug 를 빌드 타임에 알려준다. */
export async function generateStaticParams() {
  const slugs = await getAllPortfolioSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPortfolioBySlug(slug);
  if (!item) return {};

  return { title: item.title, description: item.summary };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getPortfolioBySlug(slug);
  if (!item) notFound();

  return (
    <article>
      <header className="post-header">
        <h1 className="page-title">{item.title}</h1>
        {item.summary && <p className="page-description">{item.summary}</p>}
      </header>

      <MarkdownContent html={renderMarkdown(item.content)} />
    </article>
  );
}
