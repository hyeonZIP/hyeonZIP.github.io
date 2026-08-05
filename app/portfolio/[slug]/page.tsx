import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { MarkdownContent } from '@/components/markdown-content';
import { PortfolioLinks } from '@/components/portfolio-links';
import { PrintButton } from '@/components/print-button';
import { TechChips } from '@/components/tech-chips';
import { renderMarkdown } from '@/lib/markdown';
import { getAllPortfolioSlugs, getPortfolioBySlug } from '@/lib/portfolio';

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
      <header className="portfolio-header">
        {/* 제목 줄만 .page-header 로 묶어 PDF 버튼을 오른쪽에 세운다 —
            아래 기간·요약·칩·링크 줄은 .portfolio-header 의 세로 흐름 그대로다. */}
        <div className="page-header">
          <h1 className="page-title">{item.title}</h1>
          <PrintButton />
        </div>
        {item.period && <p className="portfolio-header__period">{item.period}</p>}
        {item.summary && <p className="page-description">{item.summary}</p>}
        <TechChips items={item.techStack} label={`${item.title} 기술 스택`} />
        <PortfolioLinks links={item.links} />
      </header>

      {/* 본문은 포스트 상세와 같은 렌더러를 쓴다(lib/markdown.ts 단일 진입점). */}
      <MarkdownContent html={renderMarkdown(item.content)} />
    </article>
  );
}
