'use client';

import { useCallback, useDeferredValue, useEffect, useRef, useState } from 'react';

import { DraftList } from '@/components/draft-list';
import { MarkdownPreview } from '@/components/markdown-preview';
import { PublishPanel } from '@/components/publish-panel';
import { TagInput } from '@/components/tag-input';
import { caretIndexFromPoint, clipboardImages, useEditorImages } from '@/components/use-editor-images';
import {
  EMPTY_DRAFT,
  createDraft,
  readActiveId,
  readDrafts,
  removeDraft,
  upsertDraft,
  writeActiveId,
  writeDrafts,
  type PostDraft,
} from '@/lib/editor-draft';
import type { TagCount } from '@/lib/tags';

/** 좁은 화면에서 한 번에 보이는 쪽. 넓은 화면에서는 둘 다 보이므로 무시된다. */
type Pane = 'write' | 'preview';

const PANES: readonly { id: Pane; label: string }[] = [
  { id: 'write', label: '작성' },
  { id: 'preview', label: '프리뷰' },
];

/** 임시저장 디바운스(ms). 키 입력마다 localStorage 를 때리지 않기 위한 값. */
const SAVE_DELAY = 400;

const SERIES_OPTIONS_ID = 'editor-series-options';

/** 드래그 중인 게 파일인지. 텍스트 드래그에는 강조도 업로드도 걸지 않는다. */
function hasFiles(transfer: DataTransfer | null): boolean {
  return transfer ? Array.from(transfer.types).includes('Files') : false;
}

type PostEditorProps = {
  /** 기존 시리즈명 (datalist 자동완성 후보). 빌드 타임에 서버가 내려준다. */
  seriesOptions: string[];
  /** 기존 태그 인덱스(태그명 + 사용 횟수, 사용 횟수순). 빌드 타임에 서버가 내려준다. */
  tagOptions: TagCount[];
};

/**
 * 좌: draft 목록 / 우: (마크다운 원문 | 실시간 프리뷰) 분할 에디터.
 *
 * 프리뷰는 포스트 상세와 같은 렌더러(`renderMarkdown`)를 `MarkdownPreview` 로 감싼 것이다.
 * 입력값은 localStorage 목록에 디바운스 저장되고, 좁은 화면에서는 CSS 로 한쪽만 보여준다
 * (탭 상태는 state 지만 넓은 화면 표시에는 영향을 주지 않는다).
 *
 * 저장·정렬·삭제 규칙은 전부 `lib/editor-draft.ts` 에 있다 — 여기서는 **순서만** 지킨다:
 * 전환·새 글·비우기는 모두 '현재 내용을 목록에 반영한 뒤 갈아탄다'.
 */
export function PostEditor({ seriesOptions, tagOptions }: PostEditorProps) {
  const [draft, setDraft] = useState<PostDraft>(EMPTY_DRAFT);
  const [drafts, setDrafts] = useState<PostDraft[]>([]);
  const [restored, setRestored] = useState(false);
  const [pane, setPane] = useState<Pane>('write');
  const [dragging, setDragging] = useState(false);

  /**
   * 마지막으로 목록에서 꺼내거나 저장한 draft **객체**. 편집은 전부 스프레드로 새 객체를 만들므로
   * 참조가 그대로면 사용자가 아직 아무것도 고치지 않았다는 뜻이다 —
   * 복원·전환 직후에 저장이 도는 걸 막아 `updatedAt` 이 튀고 목록 순서가 흔들리지 않게 한다.
   */
  const savedRef = useRef<PostDraft | null>(null);

  // 첫 렌더는 서버와 같은 빈 draft 여야 한다(hydration mismatch 방지).
  // 저장본은 마운트 후에 얹는다.
  useEffect(() => {
    const list = readDrafts();
    const activeId = readActiveId();
    // 활성 id 가 없거나 목록에서 사라졌으면 가장 최근 항목으로, 목록도 비면 새 글로 시작한다.
    const active = list.find((entry) => entry.id === activeId) ?? list[0] ?? createDraft();

    setDrafts(list);
    setDraft(active);
    savedRef.current = active;
    setRestored(true);
  }, []);

  // 복원 전에 저장하면 빈 draft 가 저장본을 덮어쓴다 — restored 전에는 쓰지 않는다.
  useEffect(() => {
    if (!restored) return;
    // 복원·전환 직후(=아직 고친 게 없음)에는 저장할 것이 없다.
    if (savedRef.current === draft) return;

    const timer = setTimeout(() => {
      const now = Date.now();
      savedRef.current = draft;
      // 저장 대기 중에 다른 항목이 지워질 수 있으므로 최신 목록 위에서 계산한다.
      setDrafts((previous) => upsertDraft(previous, draft, now));
    }, SAVE_DELAY);
    return () => clearTimeout(timer);
  }, [draft, restored]);

  // 목록과 활성 id 는 state 를 그대로 비추기만 한다(무엇을 담을지는 위의 규칙들이 정한다).
  // `restored` 가드는 방어용이다 — 지금은 복원 effect 가 먼저 선언돼 있어 읽기가 항상 앞서지만,
  // 순서가 바뀌면 빈 초기값이 저장본을 덮어쓴다(그 사고는 테스트로 잡히지 않는다).
  useEffect(() => {
    if (!restored) return;
    writeDrafts(drafts);
  }, [drafts, restored]);

  useEffect(() => {
    if (!restored) return;
    writeActiveId(draft.id);
  }, [draft.id, restored]);

  /** 지금 내용을 반영한 목록. 고친 게 없으면 그대로 둔다(전환만으로 순서가 바뀌지 않게). */
  const listWithCurrent = useCallback(
    () => (savedRef.current === draft ? drafts : upsertDraft(drafts, draft)),
    [draft, drafts],
  );

  /** 목록을 확정한 뒤 편집 대상을 갈아탄다. **저장이 먼저** — 반대로 하면 마지막 입력이 날아간다. */
  const openDraft = useCallback((next: PostDraft, list: PostDraft[]) => {
    setDrafts(list);
    savedRef.current = next;
    setDraft(next);
  }, []);

  const handleSelect = useCallback(
    (id: string) => {
      if (id === draft.id) return;
      const list = listWithCurrent();
      const next = list.find((entry) => entry.id === id);
      if (!next) return;
      openDraft(next, list);
    },
    [draft.id, listWithCurrent, openDraft],
  );

  const handleCreate = useCallback(() => {
    openDraft(createDraft(), listWithCurrent());
  }, [listWithCurrent, openDraft]);

  const handleDelete = useCallback(
    (id: string) => {
      const index = drafts.findIndex((entry) => entry.id === id);
      const list = removeDraft(drafts, id);
      if (id !== draft.id) {
        setDrafts(list);
        return;
      }
      // 편집 중이던 항목을 지웠으면 그 다음 항목으로(마지막이었으면 앞 항목), 목록이 비면 새 글로.
      openDraft(list[index] ?? list[list.length - 1] ?? createDraft(), list);
    },
    [draft.id, drafts, openDraft],
  );

  const handlePublished = useCallback(() => {
    // 발행된 글은 저장소에 파일로 남으므로 임시저장 목록에 둘 이유가 없다.
    // 발행이 끝날 때까지 디바운스 저장이 돌았을 수 있어 최신 목록에서 지운다.
    const fresh = createDraft();
    savedRef.current = fresh;
    setDrafts((previous) => removeDraft(previous, draft.id));
    setDraft(fresh);
  }, [draft.id]);

  const update = useCallback(
    (field: keyof PostDraft) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setDraft((previous) => ({ ...previous, [field]: value }));
    },
    [],
  );

  // 태그는 문자열 배열이라 change 이벤트가 아니라 다음 값을 그대로 받는다.
  const updateTags = useCallback((tags: string[]) => {
    setDraft((previous) => ({ ...previous, tags }));
  }, []);

  // slug 도 같은 이유(발행 패널이 값만 돌려준다).
  const updateSlug = useCallback((slug: string) => {
    setDraft((previous) => ({ ...previous, slug }));
  }, []);

  // 이미지 업로드는 본문을 두 번(자리표시자 → 결과) 고치므로 함수형 갱신으로만 건드린다.
  const setContent = useCallback((update: (previous: string) => string) => {
    setDraft((previous) => ({ ...previous, content: update(previous.content) }));
  }, []);

  const { status: imageStatus, uploadImages, previewSources } = useEditorImages({ setContent });

  const handleDragOver = useCallback((event: React.DragEvent<HTMLTextAreaElement>) => {
    if (!hasFiles(event.dataTransfer)) return;
    // 막지 않으면 브라우저가 파일을 그냥 열어버린다(drop 이벤트도 오지 않는다).
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    setDragging(true);
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLTextAreaElement>) => {
      setDragging(false);
      const files = Array.from(event.dataTransfer.files);
      // 파일이 아닌 드래그(텍스트 등)는 기본 동작에 맡긴다.
      if (files.length === 0) return;
      event.preventDefault();
      const textarea = event.currentTarget;
      void uploadImages(files, caretIndexFromPoint(textarea, event.clientX, event.clientY));
    },
    [uploadImages],
  );

  const handlePaste = useCallback(
    (event: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const images = clipboardImages(event.clipboardData);
      // 이미지가 없으면(=평범한 텍스트 붙여넣기) 기본 동작을 그대로 둔다.
      if (images.length === 0) return;
      event.preventDefault();
      const textarea = event.currentTarget;
      // 붙여넣기의 삽입 위치는 드롭과 달리 좌표가 아니라 현재 커서다.
      void uploadImages(images, textarea.selectionStart ?? textarea.value.length);
    },
    [uploadImages],
  );

  const handleReset = useCallback(() => {
    if (!window.confirm('지금 편집 중인 글만 비웁니다. 다른 임시저장 글은 그대로 남습니다. 계속할까요?')) {
      return;
    }
    // 빈 draft 는 어차피 저장되지 않지만, 목록에 남은 이 항목은 여기서 빼야 사라진다.
    openDraft(createDraft(), removeDraft(drafts, draft.id));
  }, [draft.id, drafts, openDraft]);

  // 긴 글에서 키 입력마다 파서를 돌리지 않도록 프리뷰 입력을 뒤로 미룬다.
  const previewSource = useDeferredValue(draft.content);

  return (
    <div className="editor-layout">
      <DraftList
        drafts={drafts}
        activeId={draft.id}
        onSelect={handleSelect}
        onDelete={handleDelete}
        onCreate={handleCreate}
      />

      <div className="editor">
        <div className="editor__meta">
          <input
            className="editor__field editor__field--title"
            value={draft.title}
            onChange={update('title')}
            placeholder="제목을 입력하세요"
            aria-label="제목"
          />
          <input
            className="editor__field"
            value={draft.description}
            onChange={update('description')}
            placeholder="한 줄 설명 (목록 카드에 표시됩니다)"
            aria-label="설명"
          />

          <div className="editor__meta-row">
            <input
              className="editor__field"
              value={draft.series}
              onChange={update('series')}
              placeholder="Series (없으면 비워두세요)"
              aria-label="Series"
              list={SERIES_OPTIONS_ID}
            />
            <datalist id={SERIES_OPTIONS_ID}>
              {seriesOptions.map((series) => (
                <option key={series} value={series} />
              ))}
            </datalist>

            <input
              className="editor__field editor__field--order"
              type="number"
              min={1}
              step={1}
              value={draft.seriesOrder}
              onChange={update('seriesOrder')}
              placeholder="Order"
              aria-label="Series order"
            />
          </div>

          <TagInput tags={draft.tags} options={tagOptions} onChange={updateTags} />
        </div>

        <PublishPanel draft={draft} onSlugChange={updateSlug} onPublished={handlePublished} />

        <div className="editor__toolbar">
          <div className="editor__tabs" role="group" aria-label="보기 전환">
            {PANES.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className="editor__tab"
                onClick={() => setPane(id)}
                data-active={pane === id ? 'true' : undefined}
                aria-pressed={pane === id}
              >
                {label}
              </button>
            ))}
          </div>

          <p className="editor__status" role="status">
            작성 중인 내용은 이 브라우저에 자동 저장되고 왼쪽 목록에 쌓입니다. 이미지는 본문에
            끌어다 놓거나 붙여넣으면 첨부됩니다.
          </p>

          <button type="button" className="editor__reset" onClick={handleReset}>
            이 글 비우기
          </button>
        </div>

        {imageStatus ? (
          <p className="editor__notice" data-tone={imageStatus.tone} role="status">
            {imageStatus.message}
          </p>
        ) : null}

        <div className="editor__split" data-pane={pane}>
          <textarea
            className="editor__source"
            value={draft.content}
            onChange={update('content')}
            placeholder="마크다운으로 작성하세요"
            aria-label="마크다운 본문"
            spellCheck={false}
            data-dragging={dragging ? 'true' : undefined}
            onDragOver={handleDragOver}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onPaste={handlePaste}
          />

          <div className="editor__preview">
            {draft.title ? <h1 className="editor__preview-title">{draft.title}</h1> : null}
            {/* 방금 올린 이미지는 배포 전이라 /images/… 가 404 다 — 로컬 사본으로 메운다. */}
            <MarkdownPreview source={previewSource} srcOverrides={previewSources} />
          </div>
        </div>
      </div>
    </div>
  );
}
