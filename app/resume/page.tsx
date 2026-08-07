import { PrintButton } from '@/components/print-button';
import { ResumeSection } from '@/components/resume-section';
import { getResume, resumeSections } from '@/lib/resume';

export const metadata = {
  title: 'Resume',
};

/**
 * 이력서 한 장. `getResume()` 결과를 빌드 타임에 그대로 그리는 서버 컴포넌트다(클라이언트 훅 없음).
 * 섹션 순서·제목은 `lib/resume.ts` 의 `SECTION_ORDER`/`SECTION_LABELS` 가 단일 출처라
 * 여기서 다시 정렬하거나 라벨을 갖지 않는다 — 하는 일은 **빈 섹션을 걸러내는 것뿐**이다.
 */
export default async function ResumePage() {
  const resume = await getResume();
  const sections = resumeSections(resume).filter((section) => section.entries.length > 0);

  return (
    <>
      {/* PDF 저장은 인쇄 대화상자를 여는 것뿐이라 이 페이지는 인쇄에 대해 아무것도 모른다 —
          인쇄물의 모양은 globals.css 의 @media print 한 곳이 정한다. */}
      <div className="page-header">
        <h1 className="page-title">Resume</h1>
        <PrintButton />
      </div>
      <p className="page-description">이력과 활동 기록</p>

      {sections.length === 0 ? (
        <p className="empty-state">아직 등록된 이력이 없습니다.</p>
      ) : (
        <div className="resume">
          {sections.map((section) => (
            <ResumeSection key={section.key} section={section} />
          ))}
        </div>
      )}
    </>
  );
}
