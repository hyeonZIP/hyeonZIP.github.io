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
