/**
 * 태그 필터 링크의 단일 출처.
 * `lib/posts.ts` 와 달리 node:fs 의존이 없어 **클라이언트 컴포넌트에서도 임포트할 수 있다**.
 */

/** 태그 뷰 경로. trailingSlash: true 라 슬래시로 끝난다. */
export const TAGS_PATH = '/tags/';

/** 선택된 태그를 담는 쿼리 파라미터 이름. static export 라 필터 상태는 쿼리로만 표현한다. */
export const TAG_QUERY_PARAM = 'tag';

/** 태그와 사용 횟수. */
export type TagCount = { tag: string; count: number };

/** `/tags/?tag=Next.js` 형태의 태그 필터 링크를 만든다. */
export function tagHref(tag: string): string {
  return `${TAGS_PATH}?${TAG_QUERY_PARAM}=${encodeURIComponent(tag)}`;
}

/** 입력값을 태그 표기로 다듬는다. 빈 문자열이면 태그가 아니다. */
export function normalizeTag(input: string): string {
  return input.trim().replace(/\s+/g, ' ');
}

/** 태그 비교는 대소문자를 무시한다 — `CSS` 와 `css` 는 같은 태그다. */
export function isSameTag(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

/**
 * 태그 목록에 하나를 더한다. 빈 값과 중복(대소문자 무시)은 무시하고,
 * `known` 에 대소문자만 다른 태그가 있으면 **기존 표기를 따른다**(`css` → `CSS`).
 * 그래야 같은 주제의 태그가 표기만 다른 채로 갈라지지 않는다.
 */
export function addTag(tags: readonly string[], input: string, known: readonly string[] = []): string[] {
  const tag = normalizeTag(input);
  if (!tag) return [...tags];
  if (tags.some((existing) => isSameTag(existing, tag))) return [...tags];

  return [...tags, known.find((candidate) => isSameTag(candidate, tag)) ?? tag];
}

/** 태그 목록에서 하나를 뺀다(대소문자 무시). */
export function removeTag(tags: readonly string[], tag: string): string[] {
  return tags.filter((existing) => !isSameTag(existing, tag));
}

/**
 * 자동완성 후보. 부분 매칭(대소문자 무시)이고 이미 추가된 태그는 뺀다.
 * `options` 의 순서(사용 횟수순)를 그대로 유지한다.
 */
export function suggestTags(
  query: string,
  options: readonly TagCount[],
  selected: readonly string[],
  limit = 8,
): TagCount[] {
  const needle = normalizeTag(query).toLowerCase();
  if (!needle) return [];

  return options
    .filter(
      ({ tag }) =>
        tag.toLowerCase().includes(needle) && !selected.some((existing) => isSameTag(existing, tag)),
    )
    .slice(0, limit);
}
