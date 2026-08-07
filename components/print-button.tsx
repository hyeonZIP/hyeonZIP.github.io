'use client';

/**
 * 이 페이지를 PDF 로 저장하는 버튼. 하는 일은 `window.print()` 호출 하나다 —
 * 파일명·용지·여백은 브라우저 인쇄 대화상자 소관이라 PDF 생성 라이브러리를 두지 않는다.
 *
 * **인쇄물의 모양은 이 컴포넌트가 아니라 `app/globals.css` 의 `@media print` 한 곳이 정한다.**
 * `.print-hide` 가 그 블록과의 계약("인쇄물에서 뺀다")이고, 버튼 자신도 그걸로 사라진다 —
 * 인쇄에서 빼고 싶은 다른 요소도 새 규칙을 만들지 말고 이 클래스를 붙일 것.
 */
export function PrintButton() {
  return (
    <button type="button" className="print-button print-hide" onClick={() => window.print()}>
      PDF로 저장
    </button>
  );
}
