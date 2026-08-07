---
title: '코드블럭을 macOS 창처럼 꾸미기'
date: '2026-07-27'
description: 'rehype 플러그인으로 pre 태그를 감싸 신호등 버튼과 복사 버튼이 달린 타이틀바를 붙였습니다.'
tags: ['마크다운', 'CSS']
series: '마크다운 렌더러'
seriesOrder: 2
---

## pre 를 감싸는 플러그인

코드블럭 타이틀바는 마크다운에 없는 요소라 렌더 단계에서 만들어 넣습니다.
`unist-util-visit` 으로 `<pre>` 를 찾아 래퍼로 교체하면 됩니다.

| 요소 | 역할 |
| --- | --- |
| `.codeblock__dot` | 빨강/노랑/초록 신호등 |
| `.codeblock__lang` | 언어 라벨 |
| `[data-copy]` | 복사 버튼 |

언어는 `<code>` 의 `language-*` 클래스에서 꺼냅니다. 언어를 적지 않은 블럭에는 그 클래스가 안 붙으니 폴백이 필요합니다.

## 복사 버튼은 React 노드가 아니다

타이틀바가 HTML 문자열로 만들어지기 때문에 버튼에 `onClick` 을 걸 수 없습니다.
대신 본문을 감싸는 컴포넌트에서 이벤트 위임으로 받습니다.

- [x] 클릭 시 `navigator.clipboard.writeText`
- [x] 1.5초간 '복사됨' 라벨
- [ ] ~~버튼마다 React 포털~~ — 과했습니다
