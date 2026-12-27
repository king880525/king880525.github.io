# 시라노의 작업 카페 (king880525.github.io)

개인 홈페이지이자 웹 개발 학습 프로젝트. 사이트를 만드는 과정 자체가 공부다.

## 작업 방식 (중요)

- 사용자는 홈페이지 구현을 직접 배우는 중이다. **완성된 코드를 통째로 써 주지 말고**, 먼저 무엇을 해야 하는지와 힌트를 주고, 사용자가 작성한 코드를 리뷰하는 방식으로 돕는다.
- 사용자가 명시적으로 "코드 써 줘"라고 할 때만 코드를 직접 작성한다.
- 설명은 한국어로 한다.
- 커밋과 push는 사용자가 요청할 때만 한다.

## 현재 단계: 1단계 (4주)

순수 HTML·CSS·JavaScript로 만들어 GitHub Pages에 배포한다.

**하지 않는 것**: 프레임워크(React, Astro, Next.js)와 빌드 도구, 백엔드·DB·외부 API, Obsidian 연동 자동화, 숫자 목표·연속 기록 기능, 취미 섹션 본격 구현, 개인 도메인

### 목표 폴더 구조

```
king880525.github.io/
├── index.html      홈: 한 줄 소개, 관심 분야, 최근 글 3개
├── posts.html      공개 글 목록(최신순), 태그 필터
├── projects.html   프로젝트 카드
├── hobby.html      취미 기록 카드, 태그로 종류 구분(기타·게임·영화)
├── 404.html
├── css/style.css   공통 스타일, 색상 변수
├── js/common.js    헤더·푸터, 다크 모드
├── js/posts.js     글 목록 불러오기, 필터
├── data/posts.json 공개 글 목록
├── images/
└── README.md
```

모든 페이지는 같은 `<header>`(제목, `<nav>` 메뉴, 다크 모드 버튼)와 `<footer>`(Threads, Instagram, GitHub 링크, 저작권)를 쓴다. X 링크는 넣지 않는다.

### posts.json 형식

```json
[
  {
    "date": "2026-12-22",
    "title": "GitHub SSH 키 설정하기",
    "tags": ["Git"],
    "summary": "한 줄 요약",
    "body": "본문"
  }
]
```

태그 목록: HTML, CSS, JS, Git, 배포, 기타

### 주차별 계획

| 주차 | 만드는 것 | 학습 포인트 |
| --- | --- | --- |
| 1 | 첫 배포, HTML 뼈대, 페이지 파일 나누기, 폴더 구조 | 시맨틱 태그, Git 기본, GitHub Pages |
| 2 | style.css, 반응형, posts.json과 글 목록 화면 | CSS 변수, Flexbox·Grid, 미디어 쿼리, fetch, DOM |
| 3 | 글 태그 필터, 프로젝트·취미 페이지 | 이벤트 처리, filter, 날짜 표시 형식, 카드 재사용 |
| 4 | 다크 모드, 404, 메타 태그, README | localStorage, prefers-color-scheme, Open Graph, Lighthouse |

### 다음 할 일 (2026-12-27 기준, 3주차 완료, 4주차 시작)

- [ ] style.css의 `burlywood`를 색상 변수로 옮기기 (다크 모드 준비)
- [ ] 다크 모드: 어두운 색상 변수, `prefers-color-scheme`, 헤더의 전환 버튼, localStorage 저장 (js/common.js)
- [ ] 404.html 만들기
- [ ] 메타 태그: description, Open Graph
- [ ] README에 사이트 소개와 사용 기술 적기
- [ ] 휴대폰 화면 확인과 Lighthouse 점검
- [ ] (나중에) 취미 태그 필터와 hobby.json: 태그마다 기록이 두세 개쯤 쌓이면

### 완료 기준

- [x] king880525.github.io 주소로 사이트가 열린다
- [ ] 홈, 글, 프로젝트, 취미, 404 페이지가 모두 있다
- [ ] 휴대폰 화면에서도 레이아웃이 깨지지 않는다
- [x] posts.json에 항목을 추가하고 push하면 사이트에 반영된다
- [x] 글 태그 필터가 동작한다
- [ ] 다크 모드 설정이 새로고침 후에도 유지된다
- [x] 공개 글을 1개 이상 게시했다
- [ ] README에 사이트 소개와 사용 기술을 적었다

## 기록 운영 원칙

- 원본은 NAS의 Obsidian. 데일리 노트의 "오늘 배운 것" 칸에 매일 기록한다 (비공개).
- 홈페이지에는 Obsidian `공개용` 폴더에 **다시 쓴 글만** 올린다. 업무 관련 내용은 공개하지 않는다.
- 글이 생길 때마다 올리고, 일요일에 공개용 폴더를 돌아본다. 0개여도 괜찮다.
- 공개용 폴더 → 홈페이지 자동화는 2단계(Astro)에서, 공개용 폴더만 대상으로 만든다.

## 컨벤션

- 커밋 메시지: 기능 작업은 `feat: header/main/footer 구조 추가`, 글 추가는 `post: 2026-12-22 SSH 키 설정`
- 로컬 미리보기: VS Code Live Server 또는 `python -m http.server`. `fetch`는 `file://`에서 동작하지 않는다.

## 2단계로 넘어갈 신호

헤더·푸터 복사가 귀찮아짐 / 글 본문을 마크다운으로 쓰고 싶어짐 / 공개용 폴더 연동을 자동화하고 싶어짐 / 취미 섹션에 외부 API가 필요해짐. 두 가지 이상이면 Astro로 옮기고, 호스팅은 Cloudflare Pages를 검토한다.

## 이후 로드맵 (참고)

- 2단계: Astro 전환, 마크다운 글, Obsidian 공개용 폴더 연동
- 3단계: 취미 섹션 (영화 TMDB API, 게임 Steam API, 기타 연습 일지), 필요 시 백엔드
- SNS 역할: Instagram 일상 / Threads 개발·취미 교류(새 글 링크 공유) / X 지인 교류