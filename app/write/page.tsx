import type { Metadata } from 'next';

import { PostEditor } from '@/components/post-editor';
import { getAllSeries, getAllTags } from '@/lib/posts';

export const metadata: Metadata = {
  title: '글쓰기',
  // 소유자용 도구라 검색엔진에 노출할 이유가 없다.
  robots: { index: false },
};

/**
 * 분할 화면 마크다운 에디터. 상태·저장은 전부 클라이언트(`PostEditor`)에 있고,
 * 서버는 빌드 타임에 아는 값(기존 시리즈명, 태그 인덱스)만 내려준다.
 *
 * 태그 인덱스(`{ tag, count }[]`)는 별도 JSON 파일을 만들지 않고 props 로 내려준다 —
 * static export 에서 props 는 빌드 타임에 계산돼 페이지 payload 에 JSON 으로 박히므로
 * 결과가 같고, 파일을 따로 두면 `getAllTags()` 와 동기화가 어긋날 수 있다.
 */
export default async function WritePage() {
  const [series, tags] = await Promise.all([getAllSeries(), getAllTags()]);

  return <PostEditor seriesOptions={series.map((entry) => entry.series)} tagOptions={tags} />;
}
