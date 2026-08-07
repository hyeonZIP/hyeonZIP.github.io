'use client';

import { useMemo } from 'react';

import { MarkdownContent } from '@/components/markdown-content';
import { overrideImageSources, type ImageSrcOverrides } from '@/lib/editor-images';
import { renderMarkdown } from '@/lib/markdown';

type MarkdownPreviewProps = {
  /** 마크다운 원문 */
  source: string;
  className?: string;
  /**
   * 이미지 URL → 대신 보여줄 주소. 방금 올린 이미지는 GitHub Pages 배포 전이라
   * `/images/…` 가 404 라서 에디터가 objectURL 을 넘겨준다.
   * 매핑에 없는 URL(기존 글·외부 이미지)은 그대로 렌더한다.
   */
  srcOverrides?: ImageSrcOverrides;
};

/**
 * 브라우저에서 마크다운 원문을 그대로 렌더한다 (에디터 실시간 프리뷰용).
 * 빌드 타임에 이미 HTML 을 만들어 둔 페이지는 `MarkdownContent` 를 직접 쓸 것 —
 * 이 컴포넌트를 쓰면 마크다운 파서가 클라이언트 번들에 함께 들어간다.
 */
export function MarkdownPreview({ source, className, srcOverrides }: MarkdownPreviewProps) {
  const rendered = useMemo(() => renderMarkdown(source), [source]);
  // 렌더와 치환을 나눠 둔다 — 업로드로 매핑만 늘었을 때 마크다운을 다시 파싱하지 않게.
  const html = useMemo(
    () => (srcOverrides ? overrideImageSources(rendered, srcOverrides) : rendered),
    [rendered, srcOverrides],
  );
  return <MarkdownContent html={html} className={className} />;
}
