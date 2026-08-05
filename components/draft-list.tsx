'use client';

import type { PostDraft } from '@/lib/editor-draft';

/**
 * 제목이 비어 있는 draft 의 표시 이름. **목록에서만 쓰는 라벨**이라 저장본에는 남지 않는다
 * (빈 제목은 `''` 그대로 저장된다). 삭제 버튼의 aria-label 도 이 이름을 쓴다.
 */
export const UNTITLED_DRAFT_LABEL = '제목 없음';

type DraftListProps = {
  /**
   * 저장된 draft 목록. **받은 순서를 그대로 그린다** —
   * 정렬(최근 수정순)은 `lib/editor-draft.ts` 가 이미 했다.
   */
  drafts: PostDraft[];
  /** 지금 편집 중인 draft 의 id. 목록에 없으면(새 글) 활성 항목이 없다. */
  activeId: string;
  /** 항목을 눌렀을 때. 저장 후 전환하는 순서는 호출부(`post-editor.tsx`)가 정한다. */
  onSelect: (id: string) => void;
  /** × 를 눌렀을 때. 확인 대화상자 없이 즉시 지운다. */
  onDelete: (id: string) => void;
  /** '새 글' 을 눌렀을 때. */
  onCreate: () => void;
};

/**
 * 에디터 좌측의 임시저장 목록. 제목만 보여주고 클릭(전환)·× (삭제)·'새 글' 을 콜백으로 올린다.
 *
 * **표시와 콜백만 맡는다** — 저장·정렬·삭제 규칙은 전부 `lib/editor-draft.ts` 에 있고
 * 여기서 재구현하지 않는다(`blog-sidebar.tsx` 가 `getAllTags()` 순서를 그대로 그리는 것과 같다).
 * 2단 배치와 좁은 화면 숨김도 이 컴포넌트가 아니라 페이지 레이아웃(`.editor-layout`) 쪽이다.
 *
 * 전환 클릭 핸들러는 제목 버튼이 아니라 **항목(li)** 에 둔다 — 행 어디를 눌러도 전환되고,
 * 제목 버튼은 키보드 초점을 받는 역할만 한다(그 클릭도 li 로 번져 같은 경로를 탄다).
 * 그래서 × 는 `stopPropagation()` 으로 번짐을 끊어야 삭제가 전환을 부르지 않는다.
 */
export function DraftList({ drafts, activeId, onSelect, onDelete, onCreate }: DraftListProps) {
  return (
    <aside className="draft-list" aria-label="임시저장 목록">
      <div className="draft-list__header">
        <h2 className="draft-list__title">임시저장</h2>
        <button type="button" className="draft-list__new" onClick={onCreate}>
          새 글
        </button>
      </div>

      {drafts.length === 0 ? (
        <p className="draft-list__empty">
          저장된 글이 없습니다. 작성을 시작하면 여기에 쌓입니다.
        </p>
      ) : (
        <ul className="draft-list__items">
          {drafts.map((draft) => {
            const title = draft.title.trim() || UNTITLED_DRAFT_LABEL;
            const active = draft.id === activeId;

            return (
              // 키보드 경로는 안쪽 제목 버튼이 담당한다(그 클릭이 여기로 번진다).
              <li
                key={draft.id}
                className="draft-list__item"
                data-active={active ? 'true' : undefined}
                onClick={() => onSelect(draft.id)}
              >
                <button
                  type="button"
                  className="draft-list__select"
                  aria-current={active ? 'true' : undefined}
                >
                  {title}
                </button>

                <button
                  type="button"
                  className="draft-list__remove"
                  onClick={(event) => {
                    // 항목(li)의 전환 핸들러로 번지면 지운 draft 를 곧바로 다시 여는 꼴이 된다.
                    event.stopPropagation();
                    onDelete(draft.id);
                  }}
                  aria-label={`${title} 삭제`}
                >
                  ×
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
