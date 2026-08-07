'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import {
  UNSUPPORTED_IMAGE_MESSAGE,
  fileToBase64,
  imageFilePath,
  imageMarkdown,
  imagePublicUrl,
  insertAt,
  isAllowedImage,
  pastedImageName,
  replaceFirst,
  uploadingMarkdown,
  type ImageSrcOverrides,
} from '@/lib/editor-images';
import { publishErrorMessage, putBase64File, readToken } from '@/lib/github';

/**
 * 에디터에 첨부한 이미지를 GitHub 에 올리고 본문에 삽입하는 흐름.
 *
 * 드롭(`components/post-editor.tsx`)과 붙여넣기가 **같은 `uploadImages` 를 부르도록** 훅으로 뺐다.
 * 경로·마크다운 규칙은 `lib/editor-images.ts`, HTTP 와 오류 메시지는 `lib/github.ts` 가 맡는다 —
 * 여기서 상태 코드를 해석하거나 파일명 규칙을 다시 만들지 말 것.
 *
 * React 에 의존하므로 `lib/` 이 아니라 `components/` 에 둔다.
 */

export type ImageStatus = {
  tone: 'info' | 'success' | 'error';
  message: string;
};

const TOKEN_REQUIRED_MESSAGE =
  '이미지를 올리려면 GitHub 토큰(PAT)이 필요합니다. 위 발행 패널의 "GitHub 토큰" 칸에 입력하세요.';

/** 아직 아무것도 안 올린 상태. 모듈 스코프에 둬서 렌더마다 새 Map 이 생기지 않게 한다. */
const NO_PREVIEW_SOURCES: ImageSrcOverrides = new Map();

type UseEditorImagesOptions = {
  /**
   * 본문 갱신. 삽입·치환이 **최신 본문 위에서** 일어나야 해서
   * 값이 아니라 함수형 갱신만 받는다(업로드 중에도 사용자는 계속 타이핑한다).
   */
  setContent: (update: (previous: string) => string) => void;
};

/**
 * 드롭 좌표 → textarea 안 텍스트 인덱스.
 * 표준 `caretPositionFromPoint` → WebKit 계열의 `caretRangeFromPoint` → 현재 커서 순으로 폴백한다.
 */
export function caretIndexFromPoint(
  textarea: HTMLTextAreaElement,
  x: number,
  y: number,
): number {
  const document = textarea.ownerDocument;
  const fallback = textarea.selectionStart ?? textarea.value.length;

  let offset: number | null = null;
  if (typeof document.caretPositionFromPoint === 'function') {
    offset = document.caretPositionFromPoint(x, y)?.offset ?? null;
  }
  if (offset === null && typeof document.caretRangeFromPoint === 'function') {
    offset = document.caretRangeFromPoint(x, y)?.startOffset ?? null;
  }

  // 좌표가 다른 요소를 짚었거나 값 밖의 인덱스가 나오면 현재 커서로 되돌린다.
  if (offset === null || offset > textarea.value.length) return fallback;
  return offset;
}

/**
 * 클립보드에서 이미지 파일만 꺼낸다. 이름이 없거나 브라우저 기본값(`image.png`)이면
 * `pastedImageName` 으로 갈아끼운다 — `File` 은 name 이 읽기 전용이라 새로 만들어야 한다
 * (원본 Blob 을 참조하므로 복사가 아니다).
 *
 * 이미지가 없으면 빈 배열이다. **호출부는 이 결과로 `preventDefault` 여부를 정한다** —
 * 텍스트 붙여넣기의 기본 동작을 막으면 안 되기 때문이다.
 */
export function clipboardImages(clipboard: DataTransfer | null): File[] {
  if (!clipboard) return [];
  return Array.from(clipboard.files).flatMap((file) => {
    if (!isAllowedImage(file.type)) return [];
    const name = pastedImageName(file.name);
    return [name === file.name ? file : new File([file], name, { type: file.type })];
  });
}

export function useEditorImages({ setContent }: UseEditorImagesOptions) {
  const [status, setStatus] = useState<ImageStatus | null>(null);
  const [uploading, setUploading] = useState(false);

  /**
   * 방금 올린 이미지의 `/images/…` → objectURL. 커밋 직후에는 Pages 배포 전이라
   * 원본 경로가 404 라서 프리뷰에서만 이 매핑으로 갈아끼운다(발행되는 본문은 `/images/…` 그대로다).
   */
  const [previewSources, setPreviewSources] = useState<ImageSrcOverrides>(NO_PREVIEW_SOURCES);

  // 만든 objectURL 은 언마운트 때 전부 해제한다(안 하면 페이지를 떠날 때까지 메모리에 남는다).
  // state 가 아니라 ref 인 이유는 cleanup 이 최신 목록을 봐야 하기 때문이다(effect 는 마운트 때 한 번만 건다).
  const objectUrls = useRef<string[]>([]);
  useEffect(
    () => () => {
      for (const url of objectUrls.current) URL.revokeObjectURL(url);
      objectUrls.current = [];
    },
    [],
  );

  /**
   * `files` 중 이미지만 `index` 위치에 순서대로 삽입하고 업로드한다.
   *
   * 업로드는 **순차적으로** 한다: 같은 브랜치에 동시에 커밋하면 충돌이 나고,
   * 이름이 같은 파일이 여러 장이면 자리표시자 문자열도 같아져 치환 순서가 어긋난다.
   */
  const uploadImages = useCallback(
    async (files: readonly File[], index: number) => {
      // 타입 가드로 걸러낸 MIME 을 그대로 들고 다녀야 imageFilePath 에 넘길 수 있다.
      const images = files.flatMap((file) =>
        isAllowedImage(file.type) ? [{ file, type: file.type }] : [],
      );

      if (images.length === 0) {
        setStatus({ tone: 'error', message: UNSUPPORTED_IMAGE_MESSAGE });
        return;
      }

      const token = readToken();
      if (!token) {
        // 토큰이 없으면 자리표시자도 넣지 않는다 — 치환할 업로드가 아예 없다.
        setStatus({ tone: 'error', message: TOKEN_REQUIRED_MESSAGE });
        return;
      }

      const skipped = files.length - images.length;
      const placeholders = images.map(({ file }) => uploadingMarkdown(file.name));

      setContent((previous) => insertAt(previous, index, placeholders.join('\n')));
      setUploading(true);
      setStatus({ tone: 'info', message: `이미지 ${images.length}장을 올리는 중입니다…` });

      let uploaded = 0;
      let failure: string | null = null;

      for (const [order, { file, type }] of images.entries()) {
        const placeholder = placeholders[order];
        try {
          const path = imageFilePath({ name: file.name, type });
          await putBase64File({
            path,
            contentBase64: await fileToBase64(file),
            message: `add image: ${path}`,
            token,
          });
          const url = imagePublicUrl(path);
          setContent((previous) =>
            replaceFirst(previous, placeholder, imageMarkdown(file.name, url)),
          );
          // 배포 전까지 프리뷰가 빈 이미지를 그리지 않도록 로컬 사본을 매핑해 둔다.
          const objectUrl = URL.createObjectURL(file);
          objectUrls.current.push(objectUrl);
          setPreviewSources((previous) => new Map(previous).set(url, objectUrl));
          uploaded += 1;
        } catch (error) {
          failure = publishErrorMessage(error);
          setContent((previous) => replaceFirst(previous, placeholder, ''));
        }
      }

      setUploading(false);
      if (failure) {
        setStatus({
          tone: 'error',
          message: uploaded > 0 ? `${failure} (${uploaded}장은 올렸습니다)` : failure,
        });
        return;
      }
      setStatus({
        tone: skipped > 0 ? 'error' : 'success',
        message:
          skipped > 0
            ? `이미지 ${uploaded}장을 올렸습니다. ${UNSUPPORTED_IMAGE_MESSAGE}`
            : `이미지 ${uploaded}장을 올렸습니다.`,
      });
    },
    [setContent],
  );

  return { status, uploading, uploadImages, previewSources };
}
