'use client';

import { useEffect, useState } from 'react';

import { formatCount, isSupabaseConfigured, requestStats, type PostStats } from '@/lib/supabase';

/**
 * 목록 카드의 조회수. 값이 오기 전이나 Supabase 미설정·오류일 때는 아무것도 그리지 않는다
 * (카드 레이아웃이 흔들리지 않도록 자리도 잡지 않는다).
 *
 * 카드마다 호출해도 `requestStats` 가 같은 tick 의 slug 를 모아 요청 1번으로 처리한다.
 */
export function PostViews({ slug }: { slug: string }) {
  const [stats, setStats] = useState<PostStats | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    let alive = true;
    void requestStats(slug).then((next) => {
      if (alive) setStats(next);
    });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (!stats) return null;

  return <span className="post-card__views">조회 {formatCount(stats.views)}</span>;
}
