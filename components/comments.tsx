'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import {
  GISCUS_FRAME_SELECTOR,
  GISCUS_ORIGIN,
  GISCUS_SCRIPT_SRC,
  giscusAttributes,
  giscusThemeMessage,
  isGiscusConfigured,
} from '@/lib/giscus';
import { DEFAULT_THEME, isTheme, type Theme } from '@/lib/theme';

/** 지금 화면에 적용된 테마. 단일 출처는 언제나 `<html data-theme>` 이다. */
function appliedTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme');
  return isTheme(attr) ? attr : DEFAULT_THEME;
}

/**
 * 포스트 하단 댓글 위젯.
 *
 * giscus 는 `<script>` 의 data-* 속성으로만 설정을 받으므로 React 노드가 아니라
 * DOM 스크립트를 직접 넣는다. 설정 전에는 안내문만 그린다(에러 iframe 방지).
 */
export function Comments() {
  const containerRef = useRef<HTMLDivElement>(null);
  // 클라이언트 내비게이션으로 다른 글에 가면 위젯을 다시 만들어야 한다(pathname 매핑).
  const pathname = usePathname();
  const configured = isGiscusConfigured();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const script = document.createElement('script');
    script.src = GISCUS_SCRIPT_SRC;
    script.async = true;
    script.crossOrigin = 'anonymous';
    for (const [name, value] of Object.entries(giscusAttributes(appliedTheme()))) {
      script.setAttribute(name, value);
    }
    container.appendChild(script);

    // 테마 토글 컴포넌트와 직접 연결하지 않고 `data-theme` 변화를 관찰한다 —
    // 테마를 바꾸는 주체(토글/단축키/시스템 설정)가 늘어도 이 코드는 그대로다.
    const observer = new MutationObserver(() => {
      const frame = container.querySelector<HTMLIFrameElement>(GISCUS_FRAME_SELECTOR);
      frame?.contentWindow?.postMessage(giscusThemeMessage(appliedTheme()), GISCUS_ORIGIN);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      observer.disconnect();
      // 이전 글의 iframe 이 남지 않도록 비운다. giscus 는 스크립트를 다시 넣으면 새로 그린다.
      container.replaceChildren();
    };
  }, [pathname]);

  return (
    <section className="comments" aria-label="댓글">
      <h2 className="comments__title">댓글</h2>
      {configured ? (
        <div ref={containerRef} />
      ) : (
        <p className="comments__notice">
          댓글이 아직 설정되지 않았습니다. 저장소 README 의 <strong>댓글(Giscus)</strong> 절차대로
          Discussions 를 켜고 <code>lib/giscus.ts</code> 의 <code>categoryId</code> 를 채우면 이 자리에 댓글창이 뜹니다.
        </p>
      )}
    </section>
  );
}
