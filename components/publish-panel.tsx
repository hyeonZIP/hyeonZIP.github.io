'use client';

import { useCallback, useEffect, useState } from 'react';

import type { PostDraft } from '@/lib/editor-draft';
import {
  GITHUB_BRANCH,
  GITHUB_OWNER,
  GITHUB_REPO,
  clearToken,
  getFileSha,
  publishErrorMessage,
  putFile,
  readToken,
  writeToken,
} from '@/lib/github';
import { buildPostFile, postFilePath, slugify, todayISO } from '@/lib/post-file';

type Status = {
  tone: 'info' | 'success' | 'error';
  message: string;
  /** 성공했을 때 결과를 볼 수 있는 GitHub 주소. */
  url?: string;
};

type PublishPanelProps = {
  draft: PostDraft;
  onSlugChange: (slug: string) => void;
  /**
   * 커밋이 성공한 뒤. 발행된 글을 임시저장 목록에서 어떻게 정리할지는
   * 호출부(`post-editor.tsx`)가 정한다 — 이 패널은 성공 사실만 알린다.
   */
  onPublished: () => void;
};

/**
 * GitHub Contents API 로 글을 커밋하는 발행 패널.
 *
 * static export 라 서버가 없으므로 브라우저가 직접 GitHub 을 호출한다.
 * PAT 는 이 브라우저의 localStorage 에만 남고(`lib/github.ts` 가 키의 단일 출처),
 * frontmatter 생성 규칙은 `lib/post-file.ts` 에 있다 — 이 컴포넌트는 입력과 피드백만 맡는다.
 */
export function PublishPanel({ draft, onSlugChange, onPublished }: PublishPanelProps) {
  const [token, setToken] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);

  // 토큰도 draft 와 같은 이유로 마운트 뒤에 읽는다(서버 HTML 과 달라지면 hydration 이 깨진다).
  useEffect(() => {
    setToken(readToken());
  }, []);

  const handleToken = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.trim();
    setToken(value);
    writeToken(value);
  }, []);

  const handleForget = useCallback(() => {
    setToken('');
    clearToken();
    setStatus({ tone: 'info', message: '저장된 토큰을 지웠습니다.' });
  }, []);

  // 비어 있으면 제목에서 자동 생성한 값을 보여준다 — 고치면 그 값이 draft 에 남는다.
  const slugValue = draft.slug || slugify(draft.title);
  const slug = slugify(slugValue);
  const path = postFilePath(slug);

  const handlePublish = useCallback(async () => {
    if (!token) {
      setStatus({ tone: 'error', message: 'GitHub 토큰을 먼저 입력하세요.' });
      return;
    }
    if (!draft.title.trim()) {
      setStatus({ tone: 'error', message: '제목을 입력하세요.' });
      return;
    }
    if (!slug) {
      setStatus({ tone: 'error', message: 'slug 를 만들 수 없습니다. 제목이나 slug 를 확인하세요.' });
      return;
    }

    setPublishing(true);
    setStatus({ tone: 'info', message: '발행 중입니다…' });

    try {
      const sha = await getFileSha(path, token);
      if (sha && !window.confirm(`${path} 파일이 이미 있습니다. 덮어쓸까요?`)) {
        setStatus({ tone: 'info', message: '발행을 취소했습니다.' });
        return;
      }

      const { url } = await putFile({
        path,
        content: buildPostFile(draft, todayISO()),
        message: `${sha ? 'update' : 'add'} post: ${slug}`,
        sha,
        token,
      });

      setStatus({
        tone: 'success',
        message: `${sha ? '수정' : '발행'}했습니다. 배포가 끝나면 /posts/${slug}/ 에서 볼 수 있습니다.`,
        url,
      });
      onPublished();
    } catch (error) {
      setStatus({ tone: 'error', message: publishErrorMessage(error) });
    } finally {
      setPublishing(false);
    }
  }, [draft, onPublished, path, slug, token]);

  return (
    <section className="publish" aria-label="발행">
      <div className="publish__row">
        <label className="publish__label">
          slug (파일명)
          <input
            className="editor__field"
            value={slugValue}
            onChange={(event) => onSlugChange(event.target.value)}
            placeholder="제목에서 자동 생성됩니다"
            spellCheck={false}
          />
        </label>

        <label className="publish__label">
          GitHub 토큰 (PAT)
          <input
            className="editor__field"
            type="password"
            value={token}
            onChange={handleToken}
            placeholder="github_pat_..."
            autoComplete="off"
            spellCheck={false}
          />
        </label>

        <button
          type="button"
          className="publish__button"
          onClick={() => void handlePublish()}
          disabled={publishing}
        >
          {publishing ? '발행 중…' : '발행'}
        </button>
      </div>

      <p className="publish__hint">
        <code className="publish__path">
          {GITHUB_OWNER}/{GITHUB_REPO}
        </code>
        {' 의 '}
        <code className="publish__path">{GITHUB_BRANCH}</code>
        {' 브랜치에 '}
        <code className="publish__path">{slug ? path : '제목을 입력하면 정해집니다'}</code>
        {' 로 커밋합니다. 발행일은 오늘 날짜로 기록됩니다. 토큰은 이 브라우저에만 저장됩니다.'}
        {token ? (
          <button type="button" className="publish__ghost" onClick={handleForget}>
            토큰 지우기
          </button>
        ) : null}
      </p>

      {status ? (
        <p className="publish__status" data-tone={status.tone} role="status">
          {status.message}
          {status.url ? (
            <a className="publish__link" href={status.url} target="_blank" rel="noreferrer">
              GitHub 에서 보기
            </a>
          ) : null}
        </p>
      ) : null}
    </section>
  );
}
