'use client';

import { useCallback, useId, useMemo, useState } from 'react';

import { addTag, isSameTag, removeTag, suggestTags, type TagCount } from '@/lib/tags';

/** 드롭다운에 한 번에 보여줄 자동완성 후보 개수. */
const SUGGESTION_LIMIT = 8;

/** 하이라이트된 후보가 없음. Enter 는 이때 입력값을 그대로 새 태그로 추가한다. */
const NO_ACTIVE = -1;

type TagInputProps = {
  /** 현재 선택된 태그. */
  tags: string[];
  /** 기존 태그 인덱스(태그명 + 사용 횟수, 사용 횟수순). 빌드 타임에 서버가 내려준다. */
  options: TagCount[];
  onChange: (tags: string[]) => void;
};

/**
 * 태그 입력. 세 부분이다: 선택된 태그 칩(X 로 제거) / 부분 매칭 자동완성 드롭다운이
 * 달린 입력 필드 / 기존 태그를 사용 횟수순으로 상시 보여주는 키워드 칩.
 *
 * 표기·중복·매칭 규칙은 전부 `lib/tags.ts` 에 있다(이 컴포넌트는 표시와 키 입력만 맡는다).
 * 드롭다운은 `<datalist>` 가 아니라 직접 그린다 — 브라우저마다 매칭 방식이 다르고
 * 사용 횟수를 함께 보여줄 수 없기 때문이다.
 */
export function TagInput({ tags, options, onChange }: TagInputProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(NO_ACTIVE);
  const [focused, setFocused] = useState(false);
  const listId = useId();

  // 대소문자만 다른 태그를 기존 표기로 흡수시키기 위한 후보 목록.
  const known = useMemo(() => options.map((option) => option.tag), [options]);
  const suggestions = useMemo(
    () => suggestTags(query, options, tags, SUGGESTION_LIMIT),
    [options, query, tags],
  );

  const commit = useCallback(
    (input: string) => {
      onChange(addTag(tags, input, known));
      setQuery('');
      setActive(NO_ACTIVE);
    },
    [known, onChange, tags],
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        // 하이라이트가 없으면 입력값 그대로 — 기존에 없는 태그도 Enter 로 추가된다.
        event.preventDefault();
        commit(active === NO_ACTIVE ? query : suggestions[active].tag);
        return;
      }

      if (event.key === 'ArrowDown' && suggestions.length > 0) {
        event.preventDefault();
        setActive((previous) => (previous + 1) % suggestions.length);
        return;
      }

      if (event.key === 'ArrowUp' && suggestions.length > 0) {
        event.preventDefault();
        setActive((previous) => (previous <= 0 ? suggestions.length - 1 : previous - 1));
        return;
      }

      if (event.key === 'Escape') {
        setQuery('');
        setActive(NO_ACTIVE);
      }
    },
    [active, commit, query, suggestions],
  );

  const open = focused && suggestions.length > 0;

  return (
    <div className="tag-input">
      {tags.length > 0 ? (
        <ul className="tag-chips tag-input__selected">
          {tags.map((tag) => (
            <li key={tag} className="tag-chip tag-chip--removable">
              {tag}
              <button
                type="button"
                className="tag-chip__remove"
                onClick={() => onChange(removeTag(tags, tag))}
                aria-label={`${tag} 태그 제거`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="tag-input__field">
        <input
          className="editor__field"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            // 후보 목록이 바뀌면 이전 하이라이트는 의미가 없다.
            setActive(NO_ACTIVE);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="태그를 입력하고 Enter (기존 태그는 자동완성됩니다)"
          aria-label="Tags"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
        />

        {open ? (
          <ul className="tag-input__suggestions" id={listId} role="listbox" aria-label="Tags 자동완성">
            {suggestions.map(({ tag, count }, index) => (
              <li
                key={tag}
                className="tag-input__suggestion"
                role="option"
                aria-selected={index === active}
                data-active={index === active ? 'true' : undefined}
                // mousedown 을 막아야 입력 필드가 blur 되지 않아 클릭이 살아난다.
                onMouseDown={(event) => {
                  event.preventDefault();
                  commit(tag);
                }}
                onMouseEnter={() => setActive(index)}
              >
                <span className="tag-input__suggestion-name">{tag}</span>
                <span className="tag-chip__count">{count}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {options.length > 0 ? (
        <>
          <p className="tag-input__hint">기존 태그</p>
          <ul className="tag-cloud tag-input__known">
            {options.map(({ tag, count }) => {
              // 이미 추가된 태그는 다시 누를 수 없다(중복 방지). 저장본이 대소문자만
              // 다르게 담고 있을 수 있으므로 isSameTag 로 본다.
              const added = tags.some((selected) => isSameTag(selected, tag));

              return (
                <li key={tag}>
                  <button
                    type="button"
                    className="tag-chip tag-chip--counted tag-chip--button"
                    onClick={() => commit(tag)}
                    disabled={added}
                    data-added={added ? 'true' : undefined}
                    aria-label={`${tag} 태그 추가 (${count}회 사용)`}
                  >
                    {tag}
                    <span className="tag-chip__count">{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </div>
  );
}
