import { readFile } from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';

/**
 * 이력서 로딩 단일 진입점. `lib/posts.ts` / `lib/portfolio.ts` 와 같은 모양이며
 * **서버(빌드 타임) 전용**이다 (node:fs 를 쓰므로 클라이언트 컴포넌트에서 임포트하면 빌드가 깨진다).
 *
 * 데이터 출처는 `content/resume.md` 의 frontmatter 하나다. frontmatter 는 신뢰하지 않고
 * 여기서 정규화한다 — 필수 필드가 빠진 항목은 버리고, 선택 필드는 `null`, 배열이 아닌 섹션은 빈 배열이다.
 *
 * 섹션의 **표시 이름과 순서도 이 모듈이 단일 출처**다 (`SECTION_LABELS` / `SECTION_ORDER` —
 * `lib/portfolio.ts` 의 `LINK_LABELS` 와 같은 패턴). UI 는 라벨 문자열을 직접 갖지 않고,
 * 항목의 frontmatter 키 이름도 모른다 (`resumeSections()` 가 공통 표시 형태로 펴서 내려준다).
 */

const RESUME_FILE = path.join(process.cwd(), 'content', 'resume.md');

export type CareerEntry = {
  company: string;
  role: string;
  period: string;
  description: string | null;
};

export type EducationEntry = {
  school: string;
  major: string;
  period: string;
  description: string | null;
};

export type CertificationEntry = {
  name: string;
  issuer: string;
  date: string;
};

export type AwardEntry = {
  name: string;
  issuer: string;
  date: string;
  description: string | null;
};

export type ActivityEntry = {
  name: string;
  role: string | null;
  period: string;
  description: string | null;
};

export type LanguageEntry = {
  name: string;
  score: string;
  date: string;
};

export type MilitaryEntry = {
  status: string;
  branch: string | null;
  period: string | null;
};

export type Resume = {
  career: CareerEntry[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
  awards: AwardEntry[];
  activities: ActivityEntry[];
  languages: LanguageEntry[];
  military: MilitaryEntry[];
};

/** 화면에 그릴 섹션 순서. 페이지는 이 순서를 그대로 쓰고 다시 정렬하지 않는다. */
export const SECTION_ORDER = [
  'career',
  'education',
  'certifications',
  'awards',
  'activities',
  'languages',
  'military',
] as const;

export type ResumeSectionKey = (typeof SECTION_ORDER)[number];

/** 섹션 제목의 단일 출처. UI 는 이 문자열을 직접 갖지 않는다. */
export const SECTION_LABELS: Record<ResumeSectionKey, string> = {
  career: '경력',
  education: '학력',
  certifications: '자격증',
  awards: '수상',
  activities: '활동',
  languages: '어학',
  military: '병역',
};

/**
 * 모든 섹션이 공유하는 표시 형태 `{ 기간 | 제목 · 부제 | 설명 }`.
 * 섹션별 필드 이름(company/school/name/status …)을 여기로 접어서 UI 가 키 이름을 모르게 한다.
 */
export type ResumeEntry = {
  period: string | null;
  title: string;
  subtitle: string | null;
  description: string | null;
};

export type ResumeSection = {
  key: ResumeSectionKey;
  label: string;
  /** 비어 있을 수 있다 — "빈 섹션을 그릴지" 는 화면이 판단한다. */
  entries: ResumeEntry[];
};

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function optionalText(value: unknown): string | null {
  return asText(value) || null;
}

/** 객체 항목만 남긴다 (문자열·숫자·배열이 섞여 들어와도 조용히 버린다). */
function objectEntries(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is Record<string, unknown> =>
      typeof item === 'object' && item !== null && !Array.isArray(item),
  );
}

/** `map` 이 `null` 을 돌려준 항목(= 필수 필드가 빈 항목)은 버린다. */
function toEntries<T>(value: unknown, map: (raw: Record<string, unknown>) => T | null): T[] {
  return objectEntries(value)
    .map(map)
    .filter((entry): entry is T => entry !== null);
}

function toResume(data: Record<string, unknown>): Resume {
  return {
    career: toEntries<CareerEntry>(data.career, (raw) => {
      const company = asText(raw.company);
      const role = asText(raw.role);
      const period = asText(raw.period);
      if (!company || !role || !period) return null;
      return { company, role, period, description: optionalText(raw.description) };
    }),
    education: toEntries<EducationEntry>(data.education, (raw) => {
      const school = asText(raw.school);
      const major = asText(raw.major);
      const period = asText(raw.period);
      if (!school || !major || !period) return null;
      return { school, major, period, description: optionalText(raw.description) };
    }),
    certifications: toEntries<CertificationEntry>(data.certifications, (raw) => {
      const name = asText(raw.name);
      const issuer = asText(raw.issuer);
      const date = asText(raw.date);
      if (!name || !issuer || !date) return null;
      return { name, issuer, date };
    }),
    awards: toEntries<AwardEntry>(data.awards, (raw) => {
      const name = asText(raw.name);
      const issuer = asText(raw.issuer);
      const date = asText(raw.date);
      if (!name || !issuer || !date) return null;
      return { name, issuer, date, description: optionalText(raw.description) };
    }),
    activities: toEntries<ActivityEntry>(data.activities, (raw) => {
      const name = asText(raw.name);
      const period = asText(raw.period);
      if (!name || !period) return null;
      return { name, role: optionalText(raw.role), period, description: optionalText(raw.description) };
    }),
    languages: toEntries<LanguageEntry>(data.languages, (raw) => {
      const name = asText(raw.name);
      const score = asText(raw.score);
      const date = asText(raw.date);
      if (!name || !score || !date) return null;
      return { name, score, date };
    }),
    military: toEntries<MilitaryEntry>(data.military, (raw) => {
      const status = asText(raw.status);
      if (!status) return null;
      return { status, branch: optionalText(raw.branch), period: optionalText(raw.period) };
    }),
  };
}

function emptyResume(): Resume {
  return {
    career: [],
    education: [],
    certifications: [],
    awards: [],
    activities: [],
    languages: [],
    military: [],
  };
}

function isMissingFile(error: unknown): boolean {
  return typeof error === 'object' && error !== null && (error as { code?: unknown }).code === 'ENOENT';
}

/**
 * 정규화된 이력서 하나를 반환한다.
 * `content/resume.md` 가 없으면 전 섹션이 빈 `Resume` 다 (파일이 없어도 빌드가 깨지지 않는다).
 * 그 외의 오류(YAML 파싱 실패 등)는 조용히 삼키지 않고 빌드를 실패시킨다.
 */
export async function getResume(): Promise<Resume> {
  let raw: string;
  try {
    raw = await readFile(RESUME_FILE, 'utf8');
  } catch (error) {
    if (isMissingFile(error)) return emptyResume();
    throw error;
  }

  const { data } = matter(raw);
  return toResume(data as Record<string, unknown>);
}

/**
 * `SECTION_ORDER` 순서의 섹션 배열. 각 항목은 `{ 기간 | 제목 · 부제 | 설명 }` 3단으로 접혀 있다.
 * 빈 섹션도 그대로 남기므로(entries: []) 화면은 "비었으면 안 그린다" 만 판단하면 된다.
 */
export function resumeSections(resume: Resume): ResumeSection[] {
  const byKey: Record<ResumeSectionKey, ResumeEntry[]> = {
    career: resume.career.map((entry) => ({
      period: entry.period,
      title: entry.company,
      subtitle: entry.role,
      description: entry.description,
    })),
    education: resume.education.map((entry) => ({
      period: entry.period,
      title: entry.school,
      subtitle: entry.major,
      description: entry.description,
    })),
    certifications: resume.certifications.map((entry) => ({
      period: entry.date,
      title: entry.name,
      subtitle: entry.issuer,
      description: null,
    })),
    awards: resume.awards.map((entry) => ({
      period: entry.date,
      title: entry.name,
      subtitle: entry.issuer,
      description: entry.description,
    })),
    activities: resume.activities.map((entry) => ({
      period: entry.period,
      title: entry.name,
      subtitle: entry.role,
      description: entry.description,
    })),
    languages: resume.languages.map((entry) => ({
      period: entry.date,
      title: entry.name,
      subtitle: entry.score,
      description: null,
    })),
    military: resume.military.map((entry) => ({
      period: entry.period,
      title: entry.status,
      subtitle: entry.branch,
      description: null,
    })),
  };

  return SECTION_ORDER.map((key) => ({ key, label: SECTION_LABELS[key], entries: byKey[key] }));
}
