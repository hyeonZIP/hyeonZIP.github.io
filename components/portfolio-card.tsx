import Link from 'next/link';

import { TechChips } from '@/components/tech-chips';
import type { PortfolioMeta } from '@/lib/portfolio';

/**
 * 포트폴리오 그리드의 카드 한 장. 카드 전체가 상세로 가는 링크다.
 * 기술 스택 칩은 링크가 아니므로 `<Link>` 안에 있어도 된다.
 */
export function PortfolioCard({ item }: { item: PortfolioMeta }) {
  return (
    <li className="portfolio-card">
      {/* trailingSlash: true 라 href 는 슬래시로 끝내야 리다이렉트 왕복이 없다. */}
      <Link href={`/portfolio/${item.slug}/`} className="portfolio-card__link">
        <div className="portfolio-card__thumb">
          {item.thumbnail ? (
            /*
             * `next/image` 대신 <img> 를 쓴다. static export 라 `images.unoptimized: true` 로
             * 최적화 로더가 이미 꺼져 있어 얻는 게 없고, 클라이언트 JS 만 ~8kB 늘어난다
             * (/portfolio First Load 111kB → 103kB). 비율은 CSS(aspect-ratio)가 잡는다.
             */
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.thumbnail} alt="" loading="lazy" className="portfolio-card__image" />
          ) : (
            // 썸네일이 없으면 제목 첫 글자로 플레이스홀더를 그린다.
            <span className="portfolio-card__placeholder" aria-hidden="true">
              {item.title.slice(0, 1)}
            </span>
          )}
        </div>

        <div className="portfolio-card__body">
          <h2 className="portfolio-card__title">{item.title}</h2>
          {item.period && <p className="portfolio-card__period">{item.period}</p>}
          {item.summary && <p className="portfolio-card__summary">{item.summary}</p>}
          <TechChips items={item.techStack} label={`${item.title} 기술 스택`} />
        </div>
      </Link>
    </li>
  );
}
