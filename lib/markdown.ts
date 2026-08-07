import type { Element, Root } from 'hast';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';

import { COPY_LABEL } from '@/lib/codeblock';

/** `language-ts` 형태의 클래스에서 언어 이름을 뽑는다. 없으면 null. */
function languageOf(code: Element): string | null {
  const className = code.properties?.className;
  if (!Array.isArray(className)) return null;

  for (const name of className) {
    if (typeof name === 'string' && name.startsWith('language-')) {
      return name.slice('language-'.length);
    }
  }
  return null;
}

function element(tagName: string, className: string, children: Element['children'] = []): Element {
  return {
    type: 'element',
    tagName,
    properties: { className: [className] },
    children,
  };
}

/**
 * `<pre>` 를 macOS 창 모양 타이틀바(신호등 3개 + 언어 라벨 + 복사 버튼)로 감싼다.
 * 복사할 원문은 클릭 시점에 `<pre>` 의 textContent 로 읽으므로 별도 저장하지 않는다.
 */
function rehypeCodeWindow() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element, index, parent) => {
      if (node.tagName !== 'pre' || !parent || index === undefined) return;
      if (parent.type === 'element' && parent.properties?.['data-codeblock'] === true) return;

      const code = node.children.find(
        (child): child is Element => child.type === 'element' && child.tagName === 'code',
      );
      const language = code ? languageOf(code) : null;

      const dots = element('span', 'codeblock__dots', [
        element('span', 'codeblock__dot codeblock__dot--red'),
        element('span', 'codeblock__dot codeblock__dot--yellow'),
        element('span', 'codeblock__dot codeblock__dot--green'),
      ]);
      dots.properties = { ...dots.properties, 'aria-hidden': 'true' };

      const label = element('span', 'codeblock__lang', [
        { type: 'text', value: language ?? 'code' },
      ]);

      const copy = element('button', 'codeblock__copy', [{ type: 'text', value: COPY_LABEL }]);
      copy.properties = {
        ...copy.properties,
        type: 'button',
        'data-copy': true,
        'aria-label': '코드 복사',
      };

      const bar = element('div', 'codeblock__bar', [dots, label, copy]);
      const wrapper = element('div', 'codeblock', [bar, node]);
      wrapper.properties = { ...wrapper.properties, 'data-codeblock': true };

      parent.children[index] = wrapper;
    });
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  // 마크다운 안의 raw HTML 은 그대로 통과시키지 않는다(rehype-raw 미사용) — 에디터 입력이 그대로 렌더되므로.
  .use(remarkRehype)
  .use(rehypeHighlight, { detect: true })
  .use(rehypeCodeWindow)
  .use(rehypeStringify);

/**
 * 마크다운 문자열을 HTML 문자열로 변환한다.
 * fs 등 Node 전용 API 를 쓰지 않아 서버(빌드 타임)/클라이언트(에디터 프리뷰) 양쪽에서 쓸 수 있다.
 */
export function renderMarkdown(source: string): string {
  return String(processor.processSync(source));
}
