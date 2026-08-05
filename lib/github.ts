/**
 * GitHub Contents API 클라이언트. static export 라 서버가 없으므로
 * **브라우저에서 직접** 호출한다(PAT 는 소유자 브라우저의 localStorage 에만 있다).
 *
 * 토큰 저장 키와 에러 메시지의 단일 출처다 — UI 는 여기 함수만 부르고
 * 상태 코드 해석을 스스로 하지 않는다.
 */

export const GITHUB_OWNER = 'hyeonZIP';
export const GITHUB_REPO = 'hyeonZIP.github.io';
/** 발행 대상 브랜치. main 에 push 되면 배포 워크플로우가 돈다. */
export const GITHUB_BRANCH = 'main';

export const TOKEN_STORAGE_KEY = 'hyeonzip-github-token';

const API_BASE = 'https://api.github.com';

/** GitHub 이 200 이 아닌 응답을 준 경우. `message` 는 사용자에게 그대로 보여줄 한국어다. */
export class GitHubError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'GitHubError';
    this.status = status;
  }
}

/** 저장한 PAT. 서버(빌드 타임)나 저장이 막힌 환경에서는 빈 문자열. */
export function readToken(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function writeToken(token: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    // 사생활 보호 모드 등 저장이 막힌 환경에서는 조용히 넘어간다(이번 세션에서만 유효).
  }
}

export function clearToken(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // writeToken 과 같은 이유.
  }
}

function contentsUrl(path: string): string {
  // 경로 구분자는 살리고 각 조각만 인코딩한다(한글 slug 대응).
  const encoded = path.split('/').map(encodeURIComponent).join('/');
  return `${API_BASE}/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${encoded}`;
}

function authHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

/** 상태 코드를 사용자용 한국어 메시지로. 토큰 문제와 권한 문제를 구분해준다. */
function describeStatus(status: number, detail: string): string {
  switch (status) {
    case 401:
      return '토큰이 유효하지 않습니다(만료되었거나 잘못된 값). GitHub 에서 새 토큰을 발급해 다시 입력하세요.';
    case 403:
      return `토큰에 이 저장소(${GITHUB_OWNER}/${GITHUB_REPO})의 Contents 쓰기 권한이 없습니다.`;
    case 404:
      return `저장소나 경로를 찾을 수 없습니다(${GITHUB_OWNER}/${GITHUB_REPO}). 토큰의 저장소 접근 범위를 확인하세요.`;
    case 409:
    case 422:
      return '파일이 그사이 다른 곳에서 바뀌었습니다. 새로고침한 뒤 다시 발행하세요.';
    default:
      return `발행에 실패했습니다 (HTTP ${status})${detail ? `: ${detail}` : ''}`;
  }
}

async function toError(response: Response): Promise<GitHubError> {
  let detail = '';
  try {
    const body: unknown = await response.json();
    const message = (body as { message?: unknown } | null)?.message;
    if (typeof message === 'string') detail = message;
  } catch {
    // 본문이 JSON 이 아니어도 상태 코드만으로 메시지를 만든다.
  }
  return new GitHubError(describeStatus(response.status, detail), response.status);
}

/** 발행 실패 원인을 사용자용 문구로. 네트워크 오류(fetch 예외)까지 여기서 흡수한다. */
export function publishErrorMessage(error: unknown): string {
  if (error instanceof GitHubError) return error.message;
  return '네트워크 오류로 GitHub 에 연결하지 못했습니다. 연결 상태를 확인한 뒤 다시 시도하세요.';
}

/**
 * 파일의 현재 sha. 없으면 null(= 새 글).
 *
 * 저장소에 접근 권한이 없는 토큰도 404 를 받으므로 여기서는 구분하지 않는다 —
 * 이어지는 PUT 이 404 를 내면 위 `describeStatus` 가 접근 범위를 안내한다.
 */
export async function getFileSha(path: string, token: string): Promise<string | null> {
  const response = await fetch(`${contentsUrl(path)}?ref=${encodeURIComponent(GITHUB_BRANCH)}`, {
    headers: authHeaders(token),
    cache: 'no-store',
  });

  if (response.status === 404) return null;
  if (!response.ok) throw await toError(response);

  const body: unknown = await response.json();
  const sha = (body as { sha?: unknown } | null)?.sha;
  return typeof sha === 'string' ? sha : null;
}

/** UTF-8 문자열을 base64 로. Contents API 는 base64 만 받는다. */
function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return window.btoa(binary);
}

export type PutFileOptions = {
  path: string;
  /** 파일 내용(평문). base64 변환은 이 함수가 한다. */
  content: string;
  message: string;
  /** 기존 파일을 덮어쓸 때의 sha. 새 파일이면 생략. */
  sha?: string | null;
  token: string;
};

export type PutBase64FileOptions = Omit<PutFileOptions, 'content'> & {
  /** 이미 base64 로 인코딩된 내용. 바이너리는 이 경로로 올린다. */
  contentBase64: string;
};

export type PutFileResult = {
  /** 저장소에서 파일을 볼 수 있는 주소. 없으면 커밋 주소. */
  url: string;
};

/**
 * base64 로 인코딩된 내용을 그대로 커밋한다(이미지 등 바이너리 전용).
 *
 * `putFile` 은 평문을 받아 `toBase64`(TextEncoder 기반)로 인코딩하므로 바이너리에 쓸 수 없다 —
 * 바이트 → base64 는 `lib/editor-images.ts` 의 `encodeBase64` 가 맡고 여기는 전송만 한다.
 */
export async function putBase64File({
  path,
  contentBase64,
  message,
  sha,
  token,
}: PutBase64FileOptions): Promise<PutFileResult> {
  const response = await fetch(contentsUrl(path), {
    method: 'PUT',
    headers: { ...authHeaders(token), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      content: contentBase64,
      branch: GITHUB_BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!response.ok) throw await toError(response);

  const body: unknown = await response.json();
  const record = body as { content?: { html_url?: unknown }; commit?: { html_url?: unknown } } | null;
  const fileUrl = record?.content?.html_url;
  const commitUrl = record?.commit?.html_url;

  return {
    url:
      typeof fileUrl === 'string'
        ? fileUrl
        : typeof commitUrl === 'string'
          ? commitUrl
          : `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`,
  };
}

/** 파일을 커밋한다(생성/수정 공용). sha 를 주면 수정, 없으면 생성이다. */
export async function putFile({ content, ...rest }: PutFileOptions): Promise<PutFileResult> {
  return putBase64File({ ...rest, contentBase64: toBase64(content) });
}
