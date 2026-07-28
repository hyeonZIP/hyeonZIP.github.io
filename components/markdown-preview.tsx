'use client';

import { useMemo } from 'react';

import { MarkdownContent } from '@/components/markdown-content';
import { renderMarkdown } from '@/lib/markdown';

type MarkdownPreviewProps = {
  /** 마크다운 원문 */
  source: string;
  className?: string;
};

/**
 * 브라우저에서 마크다운 원문을 그대로 렌더한다 (에디터 실시간 프리뷰용).
 * 빌드 타임에 이미 HTML 을 만들어 둔 페이지는 `MarkdownContent` 를 직접 쓸 것 —
 * 이 컴포넌트를 쓰면 마크다운 파서가 클라이언트 번들에 함께 들어간다.
 */
export function MarkdownPreview({ source, className }: MarkdownPreviewProps) {
  const html = useMemo(() => renderMarkdown(source), [source]);
  return <MarkdownContent html={html} className={className} />;
}
