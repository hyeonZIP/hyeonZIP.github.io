import { readFile } from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';
import type { Metadata } from 'next';

import { MarkdownContent } from '@/components/markdown-content';
import { renderMarkdown } from '@/lib/markdown';

export const metadata: Metadata = {
  title: '마크다운 렌더링 데모',
  robots: { index: false },
};

/** GFM(표/체크리스트/취소선)과 언어별 코드블럭을 한 번에 확인하는 고정 샘플. */
const GFM_SAMPLE = `## GFM

| 기능 | 지원 | 비고 |
| --- | :---: | --- |
| 표 | ✅ | remark-gfm |
| 체크리스트 | ✅ | \`- [x]\` |
| 취소선 | ✅ | \`~~text~~\` |

- [x] 표 렌더링
- [ ] 체크리스트 렌더링
- ~~취소선~~ 과 **강조**, [링크](https://github.com/hyeonZIP)

> 인용문도 확인합니다.

\`\`\`bash
npm run typecheck && npm run lint && npm run build
\`\`\`

\`\`\`
언어를 지정하지 않은 코드블럭
\`\`\`
`;

async function readSamplePost() {
  const filePath = path.join(process.cwd(), 'content', 'posts', 'hello-world.md');
  const raw = await readFile(filePath, 'utf8');
  const { content, data } = matter(raw);
  return { content, title: typeof data.title === 'string' ? data.title : 'hello-world' };
}

export default async function MarkdownDemoPage() {
  const post = await readSamplePost();

  return (
    <article>
      <h1 className="page-title">마크다운 렌더링 데모</h1>
      <p className="page-description">
        샘플 포스트 <strong>{post.title}</strong> 와 GFM 요소를 같은 렌더러로 그립니다.
      </p>

      <MarkdownContent html={renderMarkdown(post.content)} />
      <hr />
      <MarkdownContent html={renderMarkdown(GFM_SAMPLE)} />
    </article>
  );
}
