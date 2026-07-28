---
title: 'hyeonZIP 개인 블로그'
summary: '브라우저에서 글을 쓰고 GitHub API 로 바로 발행하는 정적 블로그'
techStack: ['Next.js', 'TypeScript', 'GitHub Actions', 'Supabase']
period: '2026.07 ~ 진행 중'
thumbnail: '/portfolio/hyeonzip-blog.svg'
links:
  github: 'https://github.com/hyeonZIP/hyeonZIP.github.io'
  demo: 'https://hyeonZIP.github.io'
---

## 개요

서버 없이 GitHub Pages 만으로 운영하는 개인 블로그입니다. 사이트에 내장된 마크다운 에디터에서 글을 쓰고 발행 버튼을 누르면 GitHub Contents API 로 저장소에 커밋되고, GitHub Actions 가 사이트를 다시 배포합니다.

## 한 일

- Next.js static export 기반 블로그 구조 설계
- Velog 스타일 분할 화면 마크다운 에디터 구현
- 태그 / 시리즈 두 축의 콘텐츠 분류 체계 설계
- Giscus 댓글, Supabase 조회수·좋아요 연동

## 배운 점

정적 사이트에서도 외부 API 를 조합하면 동적인 기능 대부분을 무료로 구현할 수 있습니다.
