/**
 * 포스트 메타의 **모양과 표기 규칙**만 담은 모듈.
 * `lib/posts.ts`(node:fs 로 파일을 읽는 로더) 와 달리 의존성이 전혀 없어
 * **클라이언트 컴포넌트에서도 임포트할 수 있다** — 목록 카드를 클라이언트에서 그릴 때 필요하다.
 *
 * 서버 코드는 그냥 `lib/posts.ts` 에서 가져다 쓰면 된다(재수출되어 있다).
 */

/** 목록/카드에 필요한 frontmatter. 본문은 포함하지 않는다. */
export type PostMeta = {
  /** 파일명(확장자 제외) = slug */
  slug: string;
  title: string;
  /** ISO 날짜 문자열 (YYYY-MM-DD) */
  date: string;
  description: string;
  tags: string[];
  series: string | null;
  seriesOrder: number | null;
};

/** `2026-07-28` → `2026년 7월 28일`. 타임존/로케일에 의존하지 않도록 문자열로 계산한다. */
export function formatPostDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return date;

  const [, year, month, day] = match;
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}
