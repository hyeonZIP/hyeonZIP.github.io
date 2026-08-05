import { PortfolioCard } from '@/components/portfolio-card';
import { PrintButton } from '@/components/print-button';
import { getAllPortfolioMeta } from '@/lib/portfolio';

export const metadata = {
  // 접미사 없이 탭 이름 그대로 — layout 에 title.template 이 없어 자동으로 붙지 않고,
  // Resume/Tags/Series 가 모두 맨 이름이라 여기만 '… | hyeonZIP' 이면 브라우저 탭 표기가 갈라진다.
  title: 'Portfolio',
};

export default async function PortfolioPage() {
  const items = await getAllPortfolioMeta();

  return (
    <>
      {/* 제목 줄 = .page-header(제목 + 동작 버튼). 인쇄물의 모양은 이 페이지가 아니라
          globals.css 의 @media print 한 곳이 정한다(/resume 와 같은 배치). */}
      <div className="page-header">
        <h1 className="page-title">포트폴리오</h1>
        <PrintButton />
      </div>
      <p className="page-description">만들고 기록한 프로젝트 {items.length}개</p>

      {items.length === 0 ? (
        <p className="empty-state">아직 등록된 프로젝트가 없습니다.</p>
      ) : (
        <ul className="portfolio-grid">
          {items.map((item) => (
            <PortfolioCard key={item.slug} item={item} />
          ))}
        </ul>
      )}
    </>
  );
}
