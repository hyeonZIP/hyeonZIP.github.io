import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';

/**
 * 이 모듈은 node:fs 를 쓰므로 **서버(빌드 타임) 전용**이다.
 * 클라이언트 컴포넌트에서 임포트하면 빌드가 깨진다 — 필요한 값은 props 로 내려줄 것.
 */

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

/** 목록/카드에 필요한 frontmatter. 본문은 포함하지 않는다. */
export type PostMeta = {
  /** 파일명(확장자 제외) = slug */
  slug: string;
  title: string;
  /** ISO 날짜 문자열 (YYYY-MM-DD) */
  date: string;
  description: string;
  tags: string[];
  series: string | null;
  seriesOrder: number | null;
};

export type Post = PostMeta & {
  /** frontmatter 를 제거한 마크다운 본문 */
  content: string;
};

/** 시리즈 소속 글의 위치와 앞뒤 글. 시리즈에 속하지 않으면 null 이다. */
export type SeriesNavigation = {
  series: string;
  /** 시리즈 안에서의 순번 (1부터 시작) */
  position: number;
  /** 시리즈에 속한 글 개수 */
  total: number;
  previous: PostMeta | null;
  next: PostMeta | null;
};

/** 태그와 사용 횟수. */
export type TagCount = { tag: string; count: number };

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function asNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function toPost(slug: string, raw: string): Post {
  const { data, content } = matter(raw);
  const series = asString(data.series).trim();

  return {
    slug,
    title: asString(data.title, slug),
    // gray-matter 는 따옴표 없는 날짜를 Date 로 파싱하므로 문자열로 정규화한다.
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : asString(data.date),
    description: asString(data.description),
    tags: asStringArray(data.tags),
    series: series || null,
    seriesOrder: asNumber(data.seriesOrder),
    content,
  };
}

/** 최신순(date 내림차순, 동일 날짜는 slug 오름차순)으로 정렬한다. */
function byNewest(a: PostMeta, b: PostMeta): number {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  return a.slug.localeCompare(b.slug);
}

/** 시리즈 내부 정렬: seriesOrder 오름차순(없으면 맨 뒤), 같으면 date 오름차순 → slug. */
function bySeriesOrder(a: PostMeta, b: PostMeta): number {
  const orderA = a.seriesOrder ?? Number.POSITIVE_INFINITY;
  const orderB = b.seriesOrder ?? Number.POSITIVE_INFINITY;
  if (orderA !== orderB) return orderA - orderB;
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  return a.slug.localeCompare(b.slug);
}

async function readAllPosts(): Promise<Post[]> {
  const entries = await readdir(POSTS_DIR, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md'));

  const posts = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(POSTS_DIR, file.name), 'utf8');
      return toPost(file.name.replace(/\.md$/, ''), raw);
    }),
  );

  return posts.sort(byNewest);
}

/** 모든 포스트의 메타를 최신순으로 반환한다. */
export async function getAllPostMeta(): Promise<PostMeta[]> {
  const posts = await readAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    description: post.description,
    tags: post.tags,
    series: post.series,
    seriesOrder: post.seriesOrder,
  }));
}

/** slug 목록. 동적 라우트의 generateStaticParams 용. */
export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await readAllPosts();
  return posts.map((post) => post.slug);
}

/** 본문까지 포함한 단일 포스트. 없으면 null. */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await readAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

/**
 * 시리즈 내비게이션. 해당 글이 시리즈에 속하지 않으면 null.
 * 순번/앞뒤 글은 date 가 아니라 `seriesOrder` 오름차순 기준이다.
 */
export async function getSeriesNavigation(slug: string): Promise<SeriesNavigation | null> {
  const posts = await getAllPostMeta();
  const current = posts.find((post) => post.slug === slug);
  if (!current?.series) return null;

  const siblings = posts.filter((post) => post.series === current.series).sort(bySeriesOrder);
  const index = siblings.findIndex((post) => post.slug === slug);
  if (index < 0) return null;

  return {
    series: current.series,
    position: index + 1,
    total: siblings.length,
    previous: siblings[index - 1] ?? null,
    next: siblings[index + 1] ?? null,
  };
}

/** 전체 태그를 사용 횟수 내림차순(같으면 이름순)으로 반환한다. */
export async function getAllTags(): Promise<TagCount[]> {
  const posts = await getAllPostMeta();
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** `2026-07-28` → `2026년 7월 28일`. 타임존/로케일에 의존하지 않도록 문자열로 계산한다. */
export function formatPostDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return date;

  const [, year, month, day] = match;
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}
