import type { PortfolioLink } from '@/lib/portfolio';

/**
 * 포트폴리오 상세의 외부 링크 버튼(GitHub/데모/…).
 *
 * 표시 이름은 로더(`lib/portfolio.ts`)가 `LINK_LABELS` 로 이미 정해 놓았으므로
 * 여기서 frontmatter 의 키 이름을 다시 해석하지 않는다 — 새 링크 종류가 생기면
 * 이 컴포넌트가 아니라 로더의 `LINK_LABELS` 에 추가할 것.
 */
export function PortfolioLinks({ links }: { links: PortfolioLink[] }) {
  if (links.length === 0) return null;

  return (
    <ul className="portfolio-links" aria-label="외부 링크">
      {links.map((link) => (
        <li key={link.key}>
          {/* 외부 도메인이라 next/link 가 아니라 <a>. noopener 는 target=_blank 의 필수 동반자다. */}
          <a
            className="portfolio-link"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            data-link={link.key}
          >
            {link.label}
            <span className="portfolio-link__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
