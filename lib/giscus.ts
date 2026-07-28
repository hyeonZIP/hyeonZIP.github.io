/**
 * Giscus(GitHub Discussions 기반 댓글) 설정의 단일 출처.
 *
 * 컴포넌트는 여기서 만든 속성/메시지만 쓰고 giscus 의 옵션 이름을 직접 알지 않는다.
 * 설정을 바꾸려면 `GISCUS_CONFIG` 만 고치면 된다(발급 절차는 README 참고).
 *
 * fs·React 의존이 없어 클라이언트에서 임포트해도 안전하다.
 */

import { GITHUB_OWNER, GITHUB_REPO } from '@/lib/github';
import type { Theme } from '@/lib/theme';

/** giscus 위젯의 출처. postMessage 의 targetOrigin 으로도 쓴다(아무 데나 보내지 않기 위해). */
export const GISCUS_ORIGIN = 'https://giscus.app';

export const GISCUS_SCRIPT_SRC = `${GISCUS_ORIGIN}/client.js`;

/** giscus 가 만드는 iframe. 테마 동기화 대상을 찾을 때 쓴다. */
export const GISCUS_FRAME_SELECTOR = 'iframe.giscus-frame';

export type GiscusConfig = {
  /** `owner/repo`. 댓글이 저장될 Discussions 가 있는 저장소다. */
  repo: string;
  /** 저장소의 GraphQL node id (`R_...`). giscus.app 이 알려준다. */
  repoId: string;
  /** Discussions 카테고리 이름. Announcement 형식이어야 방문자가 새 토론을 못 만든다. */
  category: string;
  /** 카테고리의 node id (`DIC_...`). giscus.app 이 알려준다. */
  categoryId: string;
  /** 글 ↔ 토론 매핑 기준. 이 블로그는 경로(`/posts/{slug}/`)로 묶는다. */
  mapping: 'pathname' | 'url' | 'title' | 'og:title' | 'specific' | 'number';
  strict: '0' | '1';
  reactionsEnabled: '0' | '1';
  emitMetadata: '0' | '1';
  inputPosition: 'top' | 'bottom';
  lang: string;
  loading: 'lazy' | 'eager';
};

export const GISCUS_CONFIG: GiscusConfig = {
  // 저장소 좌표는 발행(lib/github.ts)과 같은 값을 쓴다.
  repo: `${GITHUB_OWNER}/${GITHUB_REPO}`,
  repoId: 'R_kgDOTlrufA',
  category: 'Announcements',
  // Discussions 를 켜고 giscus 앱을 설치해야 발급된다(README 의 '댓글(Giscus)' 절차).
  categoryId: '',
  mapping: 'pathname',
  strict: '1',
  reactionsEnabled: '1',
  emitMetadata: '0',
  inputPosition: 'bottom',
  lang: 'ko',
  loading: 'lazy',
};

/**
 * 설정이 끝났는지. id 두 개가 채워지기 전에는 위젯을 띄워도 giscus 가 에러만 그린다 —
 * 미설정 상태에서는 아예 스크립트를 넣지 않고 안내문으로 대체한다.
 */
export function isGiscusConfigured(config: GiscusConfig = GISCUS_CONFIG): boolean {
  return config.repoId.trim() !== '' && config.categoryId.trim() !== '';
}

/** 사이트 테마 → giscus 테마 이름. */
const GISCUS_THEME: Record<Theme, string> = {
  dark: 'dark_dimmed',
  light: 'light',
};

export function giscusTheme(theme: Theme): string {
  return GISCUS_THEME[theme];
}

/** `<script>` 에 붙일 data-* 속성들. giscus 는 이 속성으로만 설정을 읽는다. */
export function giscusAttributes(theme: Theme, config: GiscusConfig = GISCUS_CONFIG): Record<string, string> {
  return {
    'data-repo': config.repo,
    'data-repo-id': config.repoId,
    'data-category': config.category,
    'data-category-id': config.categoryId,
    'data-mapping': config.mapping,
    'data-strict': config.strict,
    'data-reactions-enabled': config.reactionsEnabled,
    'data-emit-metadata': config.emitMetadata,
    'data-input-position': config.inputPosition,
    'data-theme': giscusTheme(theme),
    'data-lang': config.lang,
    'data-loading': config.loading,
  };
}

/** 이미 떠 있는 위젯의 테마를 바꾸는 postMessage 본문. */
export function giscusThemeMessage(theme: Theme): { giscus: { setConfig: { theme: string } } } {
  return { giscus: { setConfig: { theme: giscusTheme(theme) } } };
}
