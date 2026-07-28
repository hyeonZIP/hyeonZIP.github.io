import type { Metadata } from 'next';

import { PostEditor } from '@/components/post-editor';
import { getAllSeries } from '@/lib/posts';

export const metadata: Metadata = {
  title: '글쓰기',
  // 소유자용 도구라 검색엔진에 노출할 이유가 없다.
  robots: { index: false },
};

/**
 * 분할 화면 마크다운 에디터. 상태·저장은 전부 클라이언트(`PostEditor`)에 있고,
 * 서버는 빌드 타임에 아는 값(기존 시리즈명)만 내려준다.
 */
export default async function WritePage() {
  const series = await getAllSeries();

  return <PostEditor seriesOptions={series.map((entry) => entry.series)} />;
}
