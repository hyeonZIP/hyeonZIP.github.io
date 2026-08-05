/**
 * 에디터(`/write`) 임시저장본. localStorage 만 쓰고 fs·React 에 의존하지 않는다.
 * 키·스키마·정렬 규칙의 단일 출처 — 저장 형식을 바꾸면 여기만 고친다.
 *
 * 저장본은 **목록**(`hyeonzip-drafts`)이고 지금 편집 중인 항목의 id 는 따로 둔다
 * (`hyeonzip-draft-active`). 옛 단일 키(`hyeonzip-draft`)는 첫 읽기에서 1회 이관된 뒤 사라진다.
 */

import { addTag } from '@/lib/tags';

export type PostDraft = {
  /**
   * 목록에서 이 draft 를 가리키는 키. **발행 frontmatter 로 나가지 않는다**
   * (`lib/post-file.ts` 의 `PostFileFields` 가 제외한다).
   */
  id: string;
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
  /**
   * 마지막 저장 시각(epoch ms). 목록 정렬 기준이고 `id` 와 마찬가지로
   * 발행 frontmatter 로 나가지 않는다.
   */
  updatedAt: number;
};

/** 옛 단일 저장본 키. 이제는 마이그레이션에서만 읽는다. */
export const DRAFT_STORAGE_KEY = 'hyeonzip-draft';

/** draft 목록(배열) 저장 키. */
export const DRAFTS_STORAGE_KEY = 'hyeonzip-drafts';

/** 지금 편집 중인 draft 의 id 저장 키. 목록과 분리해 둔다. */
export const ACTIVE_DRAFT_STORAGE_KEY = 'hyeonzip-draft-active';

/**
 * 빈 draft. **id 가 비어 있는 게 의도**다 — 첫 렌더(서버 HTML)와 같아야 하므로
 * 여기서 id 를 만들면 안 된다. 새 글을 시작할 때는 `createDraft()` 를 쓸 것.
 */
export const EMPTY_DRAFT: PostDraft = {
  id: '',
  title: '',
  slug: '',
  description: '',
  tags: [],
  series: '',
  seriesOrder: '',
  content: '',
  updatedAt: 0,
};

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function asTimestamp(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

/** 저장본의 태그 배열을 정규화한다(문자열 아닌 항목·빈 값·중복 제거). */
function asTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.reduce<string[]>(
    (tags, entry) => (typeof entry === 'string' ? addTag(tags, entry) : tags),
    [],
  );
}

/** 임의의 값을 draft 로 정규화한다. 객체가 아니면 null. */
function toDraft(value: unknown): PostDraft | null {
  if (typeof value !== 'object' || value === null) return null;
  const record = value as Record<string, unknown>;

  return {
    id: asString(record.id),
    title: asString(record.title),
    slug: asString(record.slug),
    description: asString(record.description),
    tags: asTags(record.tags),
    series: asString(record.series),
    seriesOrder: asString(record.seriesOrder),
    content: asString(record.content),
    updatedAt: asTimestamp(record.updatedAt),
  };
}

/** 저장된 JSON 문자열을 draft 로 정규화한다. 형식이 깨졌으면 null. */
export function parseDraft(raw: string | null): PostDraft | null {
  if (!raw) return null;

  try {
    return toDraft(JSON.parse(raw));
  } catch {
    return null;
  }
}

/**
 * 제목과 본문이 모두 비었으면 저장할 게 없는 draft다.
 * 목록에 '제목 없음' 빈 항목이 쌓이지 않도록 읽기·쓰기 양쪽에서 이 판정을 쓴다.
 */
export function isEmptyDraft(draft: PostDraft): boolean {
  return draft.title.trim() === '' && draft.content.trim() === '';
}

/**
 * 새 draft id. `crypto.randomUUID()` 는 보안 컨텍스트(https·localhost)에서만 있으므로
 * (LAN IP 로 띄운 dev 서버 등) 폴백을 둔다 — id 는 목록 안에서만 유일하면 된다.
 */
export function createDraftId(): string {
  const uuid = globalThis.crypto?.randomUUID?.();
  if (uuid) return uuid;
  return `draft-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** 새 id 를 붙인 빈 draft. id 를 주입하면 결과를 고정할 수 있다(검증용). */
export function createDraft(id: string = createDraftId()): PostDraft {
  return { ...EMPTY_DRAFT, id };
}

/** 최근 수정 먼저. **목록 정렬 규칙은 이 모듈에만 있다** — 화면에서 다시 정렬하지 말 것. */
function byRecent(a: PostDraft, b: PostDraft): number {
  return b.updatedAt - a.updatedAt;
}

/**
 * 저장된 JSON 문자열을 draft 목록으로 정규화한다.
 * 배열이 아니거나 깨진 항목·id 없는 항목·빈 draft 는 조용히 걸러낸다(throw 하지 않는다).
 */
export function parseDrafts(raw: string | null): PostDraft[] {
  if (!raw) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  return parsed
    .map(toDraft)
    .filter((draft): draft is PostDraft => draft !== null && draft.id !== '' && !isEmptyDraft(draft))
    .sort(byRecent);
}

/** 목록에서 id 로 draft 를 뺀다. 없으면 그대로. */
export function removeDraft(list: PostDraft[], id: string): PostDraft[] {
  return list.filter((draft) => draft.id !== id);
}

/**
 * draft 를 목록에 반영한다(같은 id 가 있으면 갈아끼우고 없으면 추가).
 * 저장 시각을 `now` 로 새로 찍고 최근 수정순으로 정렬해 돌려준다.
 *
 * - id 가 없는 draft(`EMPTY_DRAFT`)는 가리킬 키가 없어 목록에 넣지 않는다
 * - **빈 draft 는 저장하지 않는다** — 이미 목록에 있었다면 빠진다(비우기 = 목록에서 제거)
 */
export function upsertDraft(
  list: PostDraft[],
  draft: PostDraft,
  now: number = Date.now(),
): PostDraft[] {
  if (draft.id === '') return list;
  if (isEmptyDraft(draft)) return removeDraft(list, draft.id);

  return [{ ...draft, updatedAt: now }, ...removeDraft(list, draft.id)].sort(byRecent);
}

function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // 사생활 보호 모드 등 저장이 막힌 환경에서는 조용히 넘어간다.
  }
}

function removeStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // writeStorage 와 같은 이유.
  }
}

/**
 * 옛 단일 키(`hyeonzip-draft`)를 새 목록으로 1회 이관한다.
 * 목록이 비어 있을 때만 불리므로(=아직 이관 전) 같은 저장본이 두 번 들어가지 않는다.
 * 빈 저장본은 옮길 게 없으니 옛 키만 지운다.
 */
function migrateSingleDraft(): PostDraft[] {
  const legacy = parseDraft(readStorage(DRAFT_STORAGE_KEY));
  if (!legacy) return [];

  removeStorage(DRAFT_STORAGE_KEY);
  if (isEmptyDraft(legacy)) return [];

  const migrated = upsertDraft([], { ...legacy, id: legacy.id || createDraftId() });
  writeDrafts(migrated);
  return migrated;
}

/**
 * draft 목록을 최근 수정순으로 읽는다. 서버(빌드 타임)나 localStorage 가 막힌 환경에서는 빈 배열.
 * 첫 렌더가 아니라 마운트 뒤에 호출할 것 — 서버 HTML 과 달라져 hydration 이 깨진다.
 *
 * 목록이 비어 있으면 옛 단일 키를 이관한다(그 뒤로는 새 키만 본다).
 */
export function readDrafts(): PostDraft[] {
  const list = parseDrafts(readStorage(DRAFTS_STORAGE_KEY));
  if (list.length > 0) return list;
  return migrateSingleDraft();
}

export function writeDrafts(list: PostDraft[]): void {
  writeStorage(DRAFTS_STORAGE_KEY, JSON.stringify(list));
}

/** 지금 편집 중인 draft 의 id. 없으면 null(목록의 첫 항목으로 폴백하는 건 호출부 몫). */
export function readActiveId(): string | null {
  return readStorage(ACTIVE_DRAFT_STORAGE_KEY) || null;
}

export function writeActiveId(id: string | null): void {
  if (!id) {
    removeStorage(ACTIVE_DRAFT_STORAGE_KEY);
    return;
  }
  writeStorage(ACTIVE_DRAFT_STORAGE_KEY, id);
}

/**
 * 옛 단일 저장본을 읽는다. 마이그레이션 전의 값을 보는 용도로만 남아 있다
 * (에디터는 `readDrafts()` 를 쓴다).
 */
export function readDraft(): PostDraft | null {
  return parseDraft(readStorage(DRAFT_STORAGE_KEY));
}

export function writeDraft(draft: PostDraft): void {
  writeStorage(DRAFT_STORAGE_KEY, JSON.stringify(draft));
}

export function clearDraft(): void {
  removeStorage(DRAFT_STORAGE_KEY);
}
