import type { ResumeSection as ResumeSectionData } from '@/lib/resume';

/**
 * 이력서 한 섹션의 표시를 단일 담당하는 순수 표현 컴포넌트(서버).
 *
 * 섹션마다 frontmatter 필드 이름이 다르지만(company/school/name/status …) 이 컴포넌트는 그걸 모른다 —
 * `resumeSections()` 가 접어준 `{ 기간 | 제목 · 부제 | 설명 }` 3단만 그린다.
 * **섹션별로 다른 마크업을 만들지 말 것**: 새 섹션이 생겨도 여기는 그대로여야 한다.
 *
 * 라벨 문자열(`section.label`)도 여기서 정하지 않는다 — `lib/resume.ts` 의 `SECTION_LABELS` 가 단일 출처다.
 * 타입만 임포트하므로(`import type`) 서버 전용 모듈인 `lib/resume.ts` 가 런타임 의존으로 딸려오지 않는다.
 */
export function ResumeSection({ section }: { section: ResumeSectionData }) {
  return (
    <section className="resume-section">
      <h2 className="resume-section__title">{section.label}</h2>

      <ul className="resume-section__list">
        {section.entries.map((entry, index) => (
          <li className="resume-entry" key={`${entry.title}-${index}`}>
            {entry.period ? <p className="resume-entry__period">{entry.period}</p> : null}

            <div className="resume-entry__body">
              <h3 className="resume-entry__heading">
                {entry.title}
                {/* 제목·부제 사이 구분점은 장식이라 CSS(::before)가 넣는다 — 본문 텍스트에 섞지 않는다. */}
                {entry.subtitle ? <span className="resume-entry__subtitle">{entry.subtitle}</span> : null}
              </h3>

              {entry.description ? <p className="resume-entry__description">{entry.description}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
