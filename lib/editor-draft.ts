/**
 * 에디터(`/write`) 임시저장본. localStorage 만 쓰고 fs·React 에 의존하지 않는다.
 * 키/스키마의 단일 출처 — 저장 형식을 바꾸면 여기만 고친다.
 */

import { addTag } from '@/lib/tags';

export type PostDraft = {
  title: string;
  /**
   * 발행 파일명(`content/posts/{slug}.md`). 비어 있으면 제목에서 자동 생성한다
   * (`lib/post-file.ts` 의 `slugify`) — 즉 '수동으로 고쳤을 때만' 값이 찬다.
   */
  slug: string;
  description: string;
  /** 태그 목록. 표기·중복 규칙은 `lib/tags.ts` 의 `addTag` 가 단일 출처다. */
  tags: string[];
  series: string;
  /**
   * 시리즈 순번. 입력 도중 빈 값이 될 수 있어 **문자열**로 둔다
   * (frontmatter 로 나갈 때 숫자로 변환한다).
   */
  seriesOrder: string;
  /** 마크다운 본문 */
  content: string;
};

export const DRAFT_STORAGE_KEY = 'hyeonzip-draft';

export const EMPTY_DRAFT: PostDraft = {
  title: '',
  slug: '',
  description: '',
  tags: [],
  series: '',
  seriesOrder: '',
  content: '',
};

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

/** 저장본의 태그 배열을 정규화한다(문자열 아닌 항목·빈 값·중복 제거). */
function asTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.reduce<string[]>(
    (tags, entry) => (typeof entry === 'string' ? addTag(tags, entry) : tags),
    [],
  );
}

/** 저장된 JSON 문자열을 draft 로 정규화한다. 형식이 깨졌으면 null. */
export function parseDraft(raw: string | null): PostDraft | null {
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  if (typeof parsed !== 'object' || parsed === null) return null;
  const record = parsed as Record<string, unknown>;

  return {
    title: asString(record.title),
    slug: asString(record.slug),
    description: asString(record.description),
    tags: asTags(record.tags),
    series: asString(record.series),
    seriesOrder: asString(record.seriesOrder),
    content: asString(record.content),
  };
}

/**
 * 임시저장본을 읽는다. 서버(빌드 타임)나 localStorage 가 막힌 환경에서는 null.
 * 첫 렌더가 아니라 마운트 뒤에 호출할 것 — 서버 HTML 과 달라져 hydration 이 깨진다.
 */
export function readDraft(): PostDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseDraft(window.localStorage.getItem(DRAFT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeDraft(draft: PostDraft): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // 사생활 보호 모드 등 저장이 막힌 환경에서는 조용히 넘어간다.
  }
}

export function clearDraft(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // writeDraft 와 같은 이유.
  }
}
