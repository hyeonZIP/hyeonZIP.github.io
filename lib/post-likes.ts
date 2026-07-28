/**
 * '이 브라우저가 좋아요를 누른 글' 목록. localStorage 단일 출처다.
 *
 * 로그인이 없으므로 서버는 누가 눌렀는지 모른다 — 브라우저당 1회 제한은 이 목록으로만 만든다
 * (`lib/theme.ts`/`lib/github.ts` 와 같은 규칙: 저장 키와 읽기·쓰기 함수를 한 곳에 둔다).
 */

export const LIKES_STORAGE_KEY = 'hyeonzip-likes';

/** 좋아요를 누른 slug 목록. 저장이 막힌 환경(사생활 보호 모드 등)에서는 빈 배열. */
export function readLikedSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LIKES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((slug): slug is string => typeof slug === 'string');
  } catch {
    // 손으로 고친 값이 JSON 이 아니어도 좋아요 기록만 잃고 넘어간다.
    return [];
  }
}

export function isLiked(slug: string): boolean {
  return readLikedSlugs().includes(slug);
}

/** 좋아요 기록을 켜고 끈다. 서버 카운트가 실제로 바뀐 뒤에 부를 것. */
export function setLiked(slug: string, liked: boolean): void {
  if (typeof window === 'undefined') return;
  const next = readLikedSlugs().filter((item) => item !== slug);
  if (liked) next.push(slug);
  try {
    window.localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 저장이 막힌 환경에서는 이번 세션에서만 유효하다.
  }
}
