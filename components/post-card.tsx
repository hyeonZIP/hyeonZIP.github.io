import Link from 'next/link';

import { formatPostDate, type PostMeta } from '@/lib/posts';

/** 포스트 목록의 카드 한 장. 카드 전체가 상세로 가는 링크다. */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <li className="post-card">
      {/* trailingSlash: true 라 href 는 슬래시로 끝내야 리다이렉트 왕복이 없다. */}
      <Link href={`/posts/${post.slug}/`} className="post-card__link">
        <h2 className="post-card__title">{post.title}</h2>
        {post.description && <p className="post-card__description">{post.description}</p>}
        <time className="post-card__date" dateTime={post.date}>
          {formatPostDate(post.date)}
        </time>
      </Link>

      {post.tags.length > 0 && (
        <ul className="tag-chips" aria-label="태그">
          {post.tags.map((tag) => (
            <li key={tag} className="tag-chip">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
