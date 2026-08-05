/**
 * 에디터에 첨부한 이미지를 저장소에 올릴 때 쓰는 순수 규칙(허용 타입·경로·URL·인코딩).
 * fs·네트워크·React 에 의존하지 않아 `lib/post-file.ts` 처럼 단독으로 실행해 확인할 수 있다.
 *
 * 업로드 자체(HTTP·오류 메시지)는 `lib/github.ts`, 삽입 UI 는 `components/post-editor.tsx` 담당이다.
 */

import { slugify, todayISO } from '@/lib/post-file';

/**
 * 업로드한 이미지가 사는 디렉토리. Next 의 정적 자산 폴더라
 * `public/images/foo.png` 가 사이트에서는 `/images/foo.png` 로 서빙된다.
 */
export const IMAGES_CONTENT_DIR = 'public/images';

/**
 * 허용 MIME 타입 → 파일 확장자. **이 표가 허용 목록의 단일 출처다** —
 * 여기 없는 타입(동영상 포함)은 전부 거부한다.
 * 확장자는 원본 파일명이 아니라 이 표에서 가져온다(클립보드 이미지는 이름이 없을 수 있다).
 */
const IMAGE_EXTENSIONS = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
} as const;

export type AllowedImageType = keyof typeof IMAGE_EXTENSIONS;

/** 안내 문구에서 쓰라고 노출한다. UI 가 타입 목록을 다시 적지 않게. */
export const ALLOWED_IMAGE_TYPES = Object.keys(IMAGE_EXTENSIONS) as AllowedImageType[];

/** 허용 목록 밖(동영상 포함)을 첨부했을 때의 안내. 타입 목록의 출처가 갈라지지 않게 여기서 만든다. */
export const UNSUPPORTED_IMAGE_MESSAGE = `이미지만 첨부할 수 있습니다 (${ALLOWED_IMAGE_TYPES.join(', ')}).`;

/**
 * 드롭·붙여넣기된 파일의 MIME 타입이 지원 대상인지.
 * `in` 이 아니라 자기 속성만 보는 이유는 `'toString'` 같은 프로토타입 키가 통과하지 않게 하기 위해서다.
 */
export function isAllowedImage(type: string): type is AllowedImageType {
  return Object.prototype.hasOwnProperty.call(IMAGE_EXTENSIONS, type);
}

/** 확장자를 뗀 이름. 경로 구분자는 확장자로 오인하지 않는다(`a.b/c` → 그대로). */
function baseName(name: string): string {
  return name.replace(/\.[^./\\]+$/, '');
}

/** 같은 날 같은 이름을 여러 장 올려도 덮어쓰지 않도록 붙이는 짧은 접미사. */
function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 8).padEnd(6, '0');
}

export type ImageFileInput = {
  /** 원본 파일명. 확장자가 있어도 되고 없어도 된다(클립보드 이미지). */
  name: string;
  type: AllowedImageType;
  /** 기본값은 오늘. 검증에서 결과를 고정하려고 주입 가능하게 뒀다. */
  date?: string;
  /** 충돌 방지 접미사. 기본값은 랜덤. */
  suffix?: string;
};

/**
 * 저장소에 커밋할 경로: `public/images/{YYYY-MM-DD}-{slug}-{접미사}.{확장자}`.
 * slug 는 발행과 같은 `slugify` 를 쓴다 — 규칙이 갈라지지 않게 여기서 다시 구현하지 않는다.
 */
export function imageFilePath({
  name,
  type,
  date = todayISO(),
  suffix = randomSuffix(),
}: ImageFileInput): string {
  // 이름이 통째로 기호뿐이면 slug 가 비어 `2026-08-05--ab12.png` 처럼 하이픈이 겹친다.
  const slug = slugify(baseName(name)) || 'image';
  return `${IMAGES_CONTENT_DIR}/${date}-${slug}-${suffix}.${IMAGE_EXTENSIONS[type]}`;
}

/** 저장소 경로 → 사이트 URL. `public/` 접두사만 떼면 된다. */
export function imagePublicUrl(filePath: string): string {
  if (filePath.startsWith('public/')) return filePath.slice('public'.length);
  return filePath.startsWith('/') ? filePath : `/${filePath}`;
}

/**
 * alt 텍스트로 쓸 수 있게 다듬는다. `[`·`]` 는 링크 문법을 깨뜨리고
 * 줄바꿈은 이미지 문법 자체를 끊으므로 이스케이프·치환한다.
 */
function escapeAlt(text: string): string {
  return text.replace(/[\\[\]]/g, '\\$&').replace(/\s+/g, ' ').trim();
}

/** 본문에 삽입할 이미지 마크다운. alt 는 확장자를 뗀 원본 파일명이다. */
export function imageMarkdown(name: string, url: string): string {
  return `![${escapeAlt(baseName(name))}](${url})`;
}

/**
 * 클립보드 이미지가 달고 오는 무의미한 이름들. 브라우저는 붙여넣은 스크린샷에
 * 이름을 아예 안 주거나 `image.png` 같은 고정값을 준다 —
 * 그대로 두면 모든 스크린샷이 같은 slug(`…-image-…`)로 쌓여 구분이 안 된다.
 */
const CLIPBOARD_DEFAULT_NAMES = new Set(['image', 'clipboard', 'unknown', 'untitled']);

/**
 * 붙여넣은 이미지의 파일명. 이름이 없거나 위 기본값이면 `pasted-{타임스탬프}` 로 만든다.
 * 사용자가 이름을 가진 파일을 복사해 붙여넣은 경우(예: `설계도.png`)는 그대로 둔다.
 *
 * `timestamp` 는 검증에서 결과를 고정하려고 주입 가능하게 뒀다(`imageFilePath` 의 `date` 와 같은 이유).
 */
export function pastedImageName(name: string, timestamp: number = Date.now()): string {
  const base = baseName(name).trim();
  if (base && !CLIPBOARD_DEFAULT_NAMES.has(base.toLowerCase())) return name;
  return `pasted-${timestamp}`;
}

/**
 * 업로드가 끝나기 전에 본문에 넣어두는 자리표시자.
 * 성공하면 `imageMarkdown` 으로, 실패하면 빈 문자열로 치환한다 —
 * **삽입과 치환이 같은 함수를 보게** 해서 문자열이 어긋나지 않게 한다.
 *
 * alt 에는 확장자를 남긴다(어느 파일이 올라가는 중인지 보이게).
 */
export function uploadingMarkdown(name: string): string {
  return `![업로드 중: ${escapeAlt(name)}]()`;
}

/** `index` 위치에 끼워 넣는다. 범위를 벗어난 index 는 양 끝으로 자른다. */
export function insertAt(source: string, index: number, insertion: string): string {
  const at = Math.max(0, Math.min(index, source.length));
  return source.slice(0, at) + insertion + source.slice(at);
}

/**
 * 첫 번째 `target` 만 `replacement` 로 바꾼다. 없으면 원본 그대로 —
 * 업로드 중에 사용자가 자리표시자를 지웠을 수 있고, 그때 본문 끝에 되살리면 안 된다.
 *
 * `String.prototype.replace` 를 쓰지 않는 이유는 replacement 의 `$&`·`$1` 이
 * 치환 패턴으로 해석되기 때문이다(URL·파일명에 `$` 가 들어갈 수 있다).
 */
export function replaceFirst(source: string, target: string, replacement: string): string {
  const at = source.indexOf(target);
  if (at < 0) return source;
  return source.slice(0, at) + replacement + source.slice(at + target.length);
}

/**
 * 방금 올린 이미지의 사이트 URL(`/images/…`) → 그 파일의 objectURL.
 * 커밋 직후에는 GitHub Pages 배포 전이라 `/images/…` 가 404 이므로 프리뷰에서만 갈아끼운다.
 */
export type ImageSrcOverrides = ReadonlyMap<string, string>;

/** 렌더된 HTML 의 `<img …>` 태그. 속성 안에 `>` 가 없는 rehype-stringify 출력만 상대한다. */
const IMAGE_TAG = /<img\b[^>]*>/gi;

/** 그 태그 안의 `src="…"`. rehype-stringify 는 속성값을 항상 큰따옴표로 감싼다. */
const SRC_ATTRIBUTE = /(\ssrc=")([^"]*)(")/i;

/**
 * 렌더된 마크다운 HTML 에서 **매핑에 있는 이미지 src 만** 바꾼다.
 * 매핑에 없는 URL(기존 글의 이미지·외부 링크)은 손대지 않는다.
 *
 * 마크다운 렌더러가 URL 을 percent-encoding 하므로(`/images/스크린샷.png` →
 * `/images/%EC%8A%A4…png`) 원문 키로 한 번, 디코딩한 값으로 한 번 찾는다.
 *
 * 치환은 콜백으로 한다 — objectURL·파일명에 `$&` 가 들어가면 문자열 replacement 는 패턴으로 해석된다.
 */
export function overrideImageSources(html: string, overrides: ImageSrcOverrides): string {
  if (overrides.size === 0) return html;
  return html.replace(IMAGE_TAG, (tag) =>
    tag.replace(SRC_ATTRIBUTE, (attribute, before: string, src: string, after: string) => {
      const decoded = decodeUri(src);
      const replacement = overrides.get(src) ?? (decoded === null ? undefined : overrides.get(decoded));
      return replacement ? `${before}${replacement}${after}` : attribute;
    }),
  );
}

/** 잘린 percent-encoding 이 섞인 src 에서 throw 하지 않도록 감싼다. */
function decodeUri(value: string): string | null {
  try {
    return decodeURI(value);
  } catch {
    return null;
  }
}

/**
 * 바이트 → base64. GitHub Contents API 는 base64 만 받는다.
 *
 * `btoa(문자열)` 로 바로 넘기면 바이너리가 깨지므로 반드시 바이트 배열을 거친다.
 * 통째로 `String.fromCharCode(...bytes)` 하면 큰 이미지에서 스택이 넘쳐 조각내 붙인다.
 */
export function encodeBase64(data: ArrayBuffer | Uint8Array): string {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const chunkSize = 0x8000;
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

/** 드롭·붙여넣기로 받은 파일을 그대로 base64 로. 리사이즈·압축은 하지 않는다(원본 커밋). */
export async function fileToBase64(file: Blob): Promise<string> {
  return encodeBase64(await file.arrayBuffer());
}
