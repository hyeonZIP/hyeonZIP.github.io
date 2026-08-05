import { PortfolioCard } from '@/components/portfolio-card';
import { PrintButton } from '@/components/print-button';
import { getAllPortfolioMeta } from '@/lib/portfolio';

export const metadata = {
  title: '포트폴리오 | hyeonZIP',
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
