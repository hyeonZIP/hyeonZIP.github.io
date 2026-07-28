/**
 * Supabase(조회수·좋아요) 설정과 REST 호출의 단일 출처.
 *
 * static export 라 서버가 없다 — 브라우저가 Supabase REST/RPC 를 직접 부른다.
 * anon key 는 공개돼도 되는 값이지만 **RLS 로 쓰기를 막고 RPC 로만 증감**하는 게 전제다
 * (테이블 정의와 정책 SQL 은 README 의 '조회수·좋아요 (Supabase)' 절).
 *
 * 이 모듈의 함수는 **절대 throw 하지 않는다.** 미설정·네트워크 오류·권한 오류는 모두
 * `null`(또는 빈 결과)로 돌아오고, UI 는 카운트만 숨긴 채 나머지가 정상 동작한다.
 *
 * fs·React 의존이 없어 클라이언트에서 임포트해도 안전하다.
 */

export type SupabaseConfig = {
  /** 프로젝트 URL (`https://xxxx.supabase.co`). */
  url: string;
  /** anon public key. RLS 가 켜져 있어야 공개해도 안전하다. */
  anonKey: string;
};

export const SUPABASE_CONFIG: SupabaseConfig = {
  url: '',
  anonKey: '',
};

/** 테이블·RPC 이름. SQL 을 바꾸면 여기도 같이 고쳐야 한다. */
export const STATS_TABLE = 'post_stats';
export const INCREMENT_VIEW_RPC = 'increment_view';
export const TOGGLE_LIKE_RPC = 'toggle_like';

/** 글 하나의 카운트. `post_stats` 의 컬럼과 이름이 같다. */
export type PostStats = {
  slug: string;
  views: number;
  likes: number;
};

/**
 * 카운트 표기. `toLocaleString` 대신 문자열 조작이다 —
 * 이 저장소는 로케일 의존 포맷을 쓰지 않는다(`formatPostDate` 와 같은 이유).
 */
export function formatCount(count: number): string {
  return Math.max(0, Math.trunc(count))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * 설정이 끝났는지. 둘 중 하나라도 비면 요청을 아예 보내지 않는다
 * (giscus 와 같은 규칙 — 미설정 상태에서 에러를 내지 않고 조용히 숨긴다).
 */
export function isSupabaseConfigured(config: SupabaseConfig = SUPABASE_CONFIG): boolean {
  return config.url.trim() !== '' && config.anonKey.trim() !== '';
}

function restUrl(path: string): string {
  return `${SUPABASE_CONFIG.url.replace(/\/+$/, '')}/rest/v1/${path}`;
}

function headers(extra?: HeadersInit): HeadersInit {
  return {
    apikey: SUPABASE_CONFIG.anonKey,
    Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
    ...extra,
  };
}

/** 응답 한 줄을 `PostStats` 로. 모양이 다르면 null(카운트 숨김). */
function toStats(row: unknown): PostStats | null {
  const record = row as { slug?: unknown; views?: unknown; likes?: unknown } | null;
  if (!record || typeof record.slug !== 'string') return null;
  if (typeof record.views !== 'number' || typeof record.likes !== 'number') return null;
  return { slug: record.slug, views: record.views, likes: record.likes };
}

/** PostgREST 의 `in.(...)` 값. 슬러그에 쉼표가 있어도 깨지지 않게 큰따옴표로 감싼다. */
function inList(slugs: readonly string[]): string {
  return slugs.map((slug) => `"${slug.replace(/"/g, '""')}"`).join(',');
}

/**
 * 여러 글의 카운트를 한 번에.
 *
 * **실패(null)와 '기록 없음'(빈 Map)을 구분한다** — 실패는 카운트를 숨겨야 하고,
 * 기록 없음은 아직 아무도 안 본 글이라 0 으로 보여줘야 한다.
 */
async function fetchStats(slugs: readonly string[]): Promise<Map<string, PostStats> | null> {
  const result = new Map<string, PostStats>();
  if (slugs.length === 0 || !isSupabaseConfigured()) return result;

  try {
    const query = `select=slug,views,likes&slug=in.(${encodeURIComponent(inList(slugs))})`;
    const response = await fetch(restUrl(`${STATS_TABLE}?${query}`), {
      headers: headers(),
      cache: 'no-store',
    });
    if (!response.ok) return null;

    const body: unknown = await response.json();
    if (!Array.isArray(body)) return null;
    for (const row of body) {
      const stats = toStats(row);
      if (stats) result.set(stats.slug, stats);
    }
  } catch {
    // 네트워크 오류. 카운트만 숨기고 페이지는 그대로 동작한다.
    return null;
  }
  return result;
}

type Batch = {
  slugs: Set<string>;
  waiters: Array<(stats: Map<string, PostStats> | null) => void>;
};

/** 같은 커밋에서 마운트된 카드들의 요청을 모으는 중인 배치. 없으면 null. */
let batch: Batch | null = null;

/**
 * 글 하나의 카운트. **목록 카드가 각자 불러도 요청은 한 번**이다 —
 * 같은 tick 에 들어온 slug 를 모아 `in.(...)` 한 번으로 조회한다.
 *
 * 아직 아무도 안 본 글은 0 카운트, 미설정·실패는 null(= 카운트 숨김) 이다.
 */
export function requestStats(slug: string): Promise<PostStats | null> {
  if (!isSupabaseConfigured()) return Promise.resolve(null);

  if (!batch) {
    const current: Batch = { slugs: new Set(), waiters: [] };
    batch = current;
    // 마이크로태스크 = 이번 커밋의 effect 가 전부 돈 뒤. 카드가 20장이어도 요청은 1개다.
    queueMicrotask(() => {
      batch = null;
      void fetchStats([...current.slugs]).then((stats) => {
        for (const waiter of current.waiters) waiter(stats);
      });
    });
  }

  const current = batch;
  current.slugs.add(slug);
  return new Promise((resolve) => {
    current.waiters.push((stats) => resolve(stats ? (stats.get(slug) ?? { slug, views: 0, likes: 0 }) : null));
  });
}

/** RPC 한 번. 실패(미설정·네트워크·권한)는 전부 null 이다. */
async function callRpc(name: string, body: Record<string, unknown>): Promise<PostStats | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const response = await fetch(restUrl(`rpc/${name}`), {
      method: 'POST',
      headers: headers({
        'Content-Type': 'application/json',
        // 함수가 행 하나를 돌려주므로 배열이 아니라 객체로 받는다.
        Accept: 'application/vnd.pgrst.object+json',
      }),
      body: JSON.stringify(body),
      cache: 'no-store',
    });
    if (!response.ok) return null;

    return toStats(await response.json());
  } catch {
    return null;
  }
}

/** 조회수 +1. 갱신된 카운트를 돌려준다. */
export function incrementView(slug: string): Promise<PostStats | null> {
  return callRpc(INCREMENT_VIEW_RPC, { post_slug: slug });
}

/** 좋아요 추가(`liked=true`) 또는 취소(`liked=false`). 갱신된 카운트를 돌려준다. */
export function toggleLike(slug: string, liked: boolean): Promise<PostStats | null> {
  return callRpc(TOGGLE_LIKE_RPC, { post_slug: slug, liked });
}
