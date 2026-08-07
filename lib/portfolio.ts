import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';

/**
 * 포트폴리오 로딩 단일 진입점. `lib/posts.ts` 와 같은 모양이며 **서버(빌드 타임) 전용**이다
 * (node:fs 를 쓰므로 클라이언트 컴포넌트에서 임포트하면 빌드가 깨진다).
 *
 * frontmatter 는 신뢰하지 않고 여기서 정규화한다 — 빈 `thumbnail` 은 `null`,
 * `links` 는 UI 가 키 이름을 몰라도 되도록 `{ key, label, url }` 배열로 편다.
 */

const PORTFOLIO_DIR = path.join(process.cwd(), 'content', 'portfolio');

/** 외부 링크 버튼 하나. frontmatter 의 `links` 객체를 편 결과다. */
export type PortfolioLink = {
  /** frontmatter 의 키 (`github`, `demo`, ...) */
  key: string;
  /** 버튼에 표시할 이름 */
  label: string;
  url: string;
};

/** 카드에 필요한 frontmatter. 본문은 포함하지 않는다. */
export type PortfolioMeta = {
  /** 파일명(확장자 제외) = slug */
  slug: string;
  title: string;
  summary: string;
  techStack: string[];
  period: string;
  /** 없으면 null — 카드가 플레이스홀더를 그린다. */
  thumbnail: string | null;
  links: PortfolioLink[];
};

export type PortfolioItem = PortfolioMeta & {
  /** frontmatter 를 제거한 마크다운 본문 */
  content: string;
};

/** 알려진 링크 키의 표시 이름. 없는 키는 키 이름을 그대로 쓴다. */
const LINK_LABELS: Record<string, string> = {
  github: 'GitHub',
  demo: '데모',
  site: '사이트',
  blog: '블로그',
};

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function toLinks(value: unknown): PortfolioLink[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];

  return Object.entries(value as Record<string, unknown>)
    .map(([key, url]) => ({ key, label: LINK_LABELS[key] ?? key, url: asString(url).trim() }))
    .filter((link) => link.url !== '');
}

function toPortfolioItem(slug: string, raw: string): PortfolioItem {
  const { data, content } = matter(raw);
  const thumbnail = asString(data.thumbnail).trim();

  return {
    slug,
    title: asString(data.title, slug),
    summary: asString(data.summary),
    techStack: asStringArray(data.techStack),
    period: asString(data.period),
    thumbnail: thumbnail || null,
    links: toLinks(data.links),
    content,
  };
}

/**
 * 최근 프로젝트가 먼저 오도록 `period` 내림차순, 같으면 slug 오름차순.
 * `period` 는 `2026.07 ~ 진행 중` 처럼 **시작 시점(YYYY.MM)으로 시작**한다는 전제다 —
 * 문자열 비교만으로 최신순이 되고 빌드 결과가 결정적이다.
 */
function byRecentPeriod(a: PortfolioMeta, b: PortfolioMeta): number {
  if (a.period !== b.period) return a.period < b.period ? 1 : -1;
  return a.slug.localeCompare(b.slug);
}

async function readAllPortfolio(): Promise<PortfolioItem[]> {
  const entries = await readdir(PORTFOLIO_DIR, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md'));

  const items = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(PORTFOLIO_DIR, file.name), 'utf8');
      return toPortfolioItem(file.name.replace(/\.md$/, ''), raw);
    }),
  );

  return items.sort(byRecentPeriod);
}

/** 모든 포트폴리오 항목의 메타를 최근순으로 반환한다. */
export async function getAllPortfolioMeta(): Promise<PortfolioMeta[]> {
  const items = await readAllPortfolio();
  return items.map((item) => ({
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    techStack: item.techStack,
    period: item.period,
    thumbnail: item.thumbnail,
    links: item.links,
  }));
}

/** slug 목록. 동적 라우트의 generateStaticParams 용. */
export async function getAllPortfolioSlugs(): Promise<string[]> {
  const items = await readAllPortfolio();
  return items.map((item) => item.slug);
}

/** 본문까지 포함한 단일 항목. 없으면 null. */
export async function getPortfolioBySlug(slug: string): Promise<PortfolioItem | null> {
  const items = await readAllPortfolio();
  return items.find((item) => item.slug === slug) ?? null;
}
