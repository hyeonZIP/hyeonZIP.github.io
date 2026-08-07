---
title: '자율 코딩 에이전트로 블로그 만들기'
summary: 'PRD 한 장을 주고 에이전트가 스토리 단위로 커밋하게 한 실험'
techStack: ['Claude Code', 'Bash', 'Node.js']
period: '2026.07'
thumbnail: ''
links:
  github: 'https://github.com/hyeonZIP/hyeonZIP.github.io'
---

## 개요

이 블로그는 사람이 한 줄씩 타이핑해서 만든 게 아니라, PRD 를 JSON 으로 정리해 주고 자율 코딩 에이전트가
사용자 스토리 하나씩 구현 → 품질 체크 → 커밋을 반복하게 한 결과물입니다.

## 한 일

- 요구사항을 `userStories[]` 로 쪼개고 우선순위·수락 기준을 정의
- 반복 실행 스크립트(`scripts/ralph/ralph.sh`)와 진행 로그 구조 설계
- 매 반복마다 typecheck / lint / build 를 통과해야 커밋되도록 게이트 구성
- 반복 사이에 학습을 넘기는 `progress.txt` 의 Codebase Patterns 섹션 운영

## 배운 점

에이전트가 매번 처음부터 코드베이스를 탐색하지 않도록 **패턴을 문서로 남기는 것**이 속도와 일관성을
가장 크게 좌우했습니다. 품질 체크를 커밋 조건으로 걸어 두면 되돌릴 커밋이 거의 생기지 않습니다.
