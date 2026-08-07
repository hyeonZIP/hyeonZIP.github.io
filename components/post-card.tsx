import Link from 'next/link';

import { PostViews } from '@/components/post-views';
import { TagChips } from '@/components/tag-chips';
// 서버 전용 로더(`lib/posts.ts`) 가 아니라 의존성 없는 `lib/post-meta.ts` 에서 가져온다 —
// 이 카드는 클라이언트 필터 뷰에서도 렌더되므로 node:fs 가 딸려오면 안 된다.
import { formatPostDate, type PostMeta } from '@/lib/post-meta';

/** 포스트 목록의 카드 한 장. 카드 전체가 상세로 가는 링크다. */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <li className="post-card">
      {/* trailingSlash: true 라 href 는 슬래시로 끝내야 리다이렉트 왕복이 없다. */}
      <Link href={`/posts/${post.slug}/`} className="post-card__link">
        <h2 className="post-card__title">{post.title}</h2>
        {post.description && <p className="post-card__description">{post.description}</p>}
        <p className="post-card__meta">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {/* 조회수는 Supabase 가 설정돼 있고 값이 왔을 때만 나타난다. */}
          <PostViews slug={post.slug} />
        </p>
      </Link>

      {/* 태그 칩은 링크라서 카드 <Link> 바깥에 있어야 한다 (링크 중첩 방지). */}
      <TagChips tags={post.tags} label={`${post.title} Tags`} />
    </li>
  );
}
