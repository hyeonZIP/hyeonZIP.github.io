/**
 * 기술 스택 칩 목록. 태그 칩(`components/tag-chips.tsx`)과 달리 **링크가 아니라 표시 전용**이라
 * 카드 전체를 감싸는 `<Link>` 안에 두어도 된다(링크 중첩이 아니다).
 */
export function TechChips({ items, label = '기술 스택' }: { items: string[]; label?: string }) {
  if (items.length === 0) return null;

  return (
    <ul className="tech-chips" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="tech-chip">
          {item}
        </li>
      ))}
    </ul>
  );
}
