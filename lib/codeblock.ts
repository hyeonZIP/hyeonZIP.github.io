/**
 * 코드블럭 복사 버튼의 라벨 단일 출처.
 * 마크다운 렌더러(`lib/markdown.ts`)와 클릭 핸들러(`components/markdown-content.tsx`)가 함께 쓴다.
 * 파서 의존성이 클라이언트 번들에 끌려오지 않도록 별도 모듈로 분리해 둔다.
 */
export const COPY_LABEL = '복사';
export const COPIED_LABEL = '복사됨';
