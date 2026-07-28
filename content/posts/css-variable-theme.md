---
title: 'CSS 변수만으로 다크모드 깜빡임 없애기'
date: '2026-07-29'
description: 'React state 로 테마를 분기하면 첫 페인트가 깜빡입니다. data-theme 셀렉터로 옮긴 이야기.'
tags: ['CSS', '다크모드']
series: ''
seriesOrder: null
---

## 문제

테마 아이콘을 `useState` 로 분기했더니, hydration 전까지 기본값 아이콘이 보였다가 바뀌었습니다. 눈에 띄게 깜빡입니다.

## 해결

아이콘 두 개를 **모두 렌더**하고, 어느 쪽을 보여줄지는 CSS 가 고르게 했습니다.

```css
.theme-toggle__icon {
  display: none;
}

[data-theme='dark'] .theme-toggle__icon--sun,
[data-theme='light'] .theme-toggle__icon--moon {
  display: block;
}
```

`data-theme` 은 `<head>` 인라인 스크립트가 hydration 전에 확정하므로, 첫 페인트부터 맞는 아이콘이 그려집니다.

- [x] 테마 전환 깜빡임 제거
- [x] 코드블럭 색상도 같은 방식으로 분기
- [ ] 이미지 에셋도 테마별 분기 검토

> 정리하면 — **테마에 의존하는 표현은 state 가 아니라 셀렉터로 분기한다.**
