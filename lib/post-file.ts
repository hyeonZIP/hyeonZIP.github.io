/**
 * 발행할 마크다운 파일(frontmatter + 본문)을 만드는 규칙.
 * 순수 함수만 있고 fs·네트워크·React 에 의존하지 않는다 — 에디터(클라이언트)가 임포트한다.
 *
 * **frontmatter 필드명은 `lib/posts.ts` 의 로더(`toPost`)와 정확히 일치해야 한다.**
 * 한쪽만 바꾸면 발행은 성공하는데 글이 목록에서 사라진다.
 */

import type { PostDraft } from '@/lib/editor-draft';

/** 저장소에서 글이 사는 디렉토리. 파일명이 곧 slug 다. */
export const POSTS_CONTENT_DIR = 'content/posts';

/**
 * 발행에 필요한 draft 필드. slug 는 파일 경로라 따로 다루고,
 * `id`/`updatedAt` 은 목록 관리용이라 **frontmatter 로 나가면 안 되므로** 타입에서 뺀다.
 */
export type PostFileFields = Omit<PostDraft, 'slug' | 'id' | 'updatedAt'>;

export function postFilePath(slug: string): string {
  return `${POSTS_CONTENT_DIR}/${slug}.md`;
}

/**
 * 제목이나 직접 입력한 값에서 slug 를 만든다.
 * 문자·숫자만 남기고 나머지(공백·기호)는 하이픈으로 바꾼다 — 한글은 문자라 그대로 남는다.
 * 파일명이 곧 URL 이므로 앞뒤 하이픈은 떼어낸다.
 */
export function slugify(input: string): string {
  return input
    // macOS 파일명은 분해형(NFD)일 수 있어 한글을 조합형으로 맞춘다.
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

/** 오늘 날짜를 `YYYY-MM-DD` 로. toISOString 은 UTC 라 자정 근처에서 하루가 밀린다. */
export function todayISO(now: Date = new Date()): string {
  const month = `${now.getMonth() + 1}`.padStart(2, '0');
  const day = `${now.getDate()}`.padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** YAML 큰따옴표 스칼라. JSON 문자열 이스케이프는 YAML 에서도 그대로 유효하다. */
function yaml(value: string): string {
  return JSON.stringify(value);
}

/**
 * frontmatter + 본문을 합친 파일 내용을 만든다.
 *
 * - `series` 가 비어 있으면 `series`/`seriesOrder` 를 아예 쓰지 않는다
 *   (빈 문자열을 남기면 로더가 `null` 로 정규화하긴 하지만 파일이 지저분해진다)
 * - `seriesOrder` 는 draft 에서 문자열(입력 중 빈 값 가능)이라 숫자로 바꾼다
 */
export function buildPostFile(draft: PostFileFields, date: string): string {
  const series = draft.series.trim();
  const seriesOrder = Number.parseInt(draft.seriesOrder, 10);

  const front = [
    '---',
    `title: ${yaml(draft.title.trim())}`,
    `date: ${yaml(date)}`,
    `description: ${yaml(draft.description.trim())}`,
    `tags: [${draft.tags.map(yaml).join(', ')}]`,
  ];

  if (series) {
    front.push(`series: ${yaml(series)}`);
    // 순번은 시리즈가 있을 때만 의미가 있다. 입력이 비어 있으면 생략한다.
    if (Number.isFinite(seriesOrder)) front.push(`seriesOrder: ${seriesOrder}`);
  }

  front.push('---', '');

  return `${front.join('\n')}\n${draft.content.trim()}\n`;
}
