import { PortfolioCard } from '@/components/portfolio-card';
import { getAllPortfolioMeta } from '@/lib/portfolio';

export const metadata = {
  title: '포트폴리오 | hyeonZIP',
};

export default async function PortfolioPage() {
  const items = await getAllPortfolioMeta();

  return (
    <>
      <h1 className="page-title">포트폴리오</h1>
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
