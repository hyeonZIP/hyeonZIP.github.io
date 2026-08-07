'use client';

import { useCallback, useRef } from 'react';

import { COPIED_LABEL, COPY_LABEL } from '@/lib/codeblock';

type MarkdownContentProps = {
  /** `renderMarkdown()` 이 만든 HTML 문자열 */
  html: string;
  className?: string;
};

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * 렌더된 마크다운 HTML 을 그리고, 코드블럭 복사 버튼을 이벤트 위임으로 처리한다.
 * 버튼은 HTML 문자열 안에 있어 React 노드가 아니므로 라벨은 DOM 을 직접 갱신한다.
 */
export function MarkdownContent({ html, className }: MarkdownContentProps) {
  const timers = useRef(new Map<HTMLElement, ReturnType<typeof setTimeout>>());

  const handleClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest<HTMLElement>('[data-copy]');
    if (!button) return;

    const code = button.closest('.codeblock')?.querySelector('pre');
    if (!code) return;

    void copyText(code.textContent ?? '').then((ok) => {
      if (!ok) return;

      button.textContent = COPIED_LABEL;
      button.dataset.copied = 'true';

      const previous = timers.current.get(button);
      if (previous) clearTimeout(previous);

      timers.current.set(
        button,
        setTimeout(() => {
          button.textContent = COPY_LABEL;
          delete button.dataset.copied;
          timers.current.delete(button);
        }, 1500),
      );
    });
  }, []);

  return (
    <div
      className={className ? `markdown ${className}` : 'markdown'}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
