'use client';

import { useEffect, useState } from 'react';

import { isLiked, setLiked } from '@/lib/post-likes';
import {
  formatCount,
  incrementView,
  isSupabaseConfigured,
  requestStats,
  toggleLike,
  type PostStats,
} from '@/lib/supabase';

/**
 * 이번 페이지 세션에서 이미 조회수를 올린 글.
 *
 * 모듈 스코프인 이유: ① dev 의 StrictMode 가 effect 를 두 번 돌려도 +2 가 되지 않고
 * ② 클라이언트 내비게이션으로 같은 글에 다시 들어와도 중복 집계되지 않는다.
 * 새로고침하면 비므로 '진입 시 1 증가' 는 그대로다.
 */
const counted = new Set<string>();

/**
 * 포스트 상세의 조회수/좋아요.
 *
 * Supabase 미설정이거나 호출이 실패하면 **아무것도 그리지 않는다** — 카운트만 사라지고
 * 본문·댓글 등 나머지는 그대로 동작한다(`lib/supabase.ts` 는 throw 하지 않는다).
 */
export function PostStatsBar({ slug }: { slug: string }) {
  const [stats, setStats] = useState<PostStats | null>(null);
  const [liked, setLikedState] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    let alive = true;
    setStats(null);
    // localStorage 는 첫 렌더가 아니라 마운트 후에 읽는다(서버 HTML 과 달라지면 hydration 이 깨진다).
    setLikedState(isLiked(slug));

    const first = !counted.has(slug);
    counted.add(slug);
    // 첫 진입이면 조회수를 올리고 그 응답을 쓴다(조회 요청이 따로 나가지 않는다).
    void (first ? incrementView(slug) : requestStats(slug)).then((next) => {
      if (alive) setStats(next);
    });

    return () => {
      alive = false;
    };
  }, [slug]);

  async function onToggleLike() {
    if (!stats || pending) return;

    const next = !liked;
    setPending(true);
    const updated = await toggleLike(slug, next);
    setPending(false);
    // 서버 카운트가 실제로 바뀐 뒤에만 브라우저 기록을 남긴다(실패 시 상태 유지).
    if (!updated) return;
    setStats(updated);
    setLiked(slug, next);
    setLikedState(next);
  }

  if (!stats) return null;

  return (
    <div className="post-stats" aria-label="이 글의 조회수와 좋아요">
      <span className="post-stats__item">
        조회 <strong className="post-stats__count">{formatCount(stats.views)}</strong>
      </span>
      <button
        type="button"
        className="post-stats__like"
        onClick={onToggleLike}
        disabled={pending}
        data-liked={liked}
        aria-pressed={liked}
      >
        <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
        <span>좋아요</span>
        <strong className="post-stats__count">{formatCount(stats.likes)}</strong>
      </button>
    </div>
  );
}
