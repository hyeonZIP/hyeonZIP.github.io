---
# 이력서 데이터 단일 출처. 섹션 키·필드 이름은 lib/resume.ts 의 타입과 짝이다.
# 값은 전부 **문자열로 따옴표를 씌운다** — 따옴표가 없으면 YAML 이 날짜/숫자로 파싱해
# 로더의 문자열 타입 가드에서 걸러져 항목이 통째로 사라진다.
# 필수 필드가 비면 그 항목은 렌더되지 않고, 선택 필드(description 등)는 생략해도 된다.
# 아래는 형식을 보여주는 자리표시자다 — 실제 이력으로 교체할 것.

career:
  - company: '회사 이름'
    role: '프론트엔드 개발자'
    period: '2025.03 ~ 재직 중'
    description: '맡은 업무와 성과를 한두 줄로 적는다.'
  - company: '이전 회사 이름'
    role: '웹 개발 인턴'
    period: '2024.07 ~ 2024.12'

education:
  - school: '학교 이름'
    major: '컴퓨터공학과'
    period: '2019.03 ~ 2025.02'
    description: '학점 4.0 / 4.5'

certifications:
  - name: '정보처리기사'
    issuer: '한국산업인력공단'
    date: '2025.06'
  - name: 'SQLD'
    issuer: '한국데이터산업진흥원'
    date: '2024.12'

awards:
  - name: '교내 해커톤 최우수상'
    issuer: '학교 이름'
    date: '2024.10'
    description: '팀 4인, 웹 프론트엔드 담당.'

activities:
  - name: '개발 동아리 이름'
    role: '스터디 운영'
    period: '2023.03 ~ 2024.02'
    description: '주 1회 프론트엔드 스터디를 운영했다.'

languages:
  - name: 'TOEIC'
    score: '900'
    date: '2025.01'

military:
  - status: '군필'
    branch: '육군 병장 만기전역'
    period: '2020.05 ~ 2022.02'
---

<!-- 이 파일의 본문은 렌더되지 않는다. 이력 항목은 위 frontmatter 에만 적을 것. -->
