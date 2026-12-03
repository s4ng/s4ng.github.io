# blog

[Astro](https://astro.build/) + Content Collections 기반 개인 블로그.

`main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드·배포합니다.

배포 주소: https://s4ng.github.io/

- 라이트/다크 테마 (기본값은 시스템 설정, 헤더 오른쪽 버튼으로 전환하며 선택은 `localStorage`에 저장)
- 상단 메뉴: 블로그 / 정보 / 테마 전환 버튼

## 콘텐츠 구조

모든 글은 `src/content/blog/`에 있고, 스키마는 `src/content.config.ts`에 정의되어 있습니다. 홈(`/`)에서 **최신순 단일 목록**(`YYYY.MM.DD` + 제목)으로 나열됩니다.

글 유형(`type`)은 두 가지입니다.

- `single` (기본값) — 일반 글 한 편. `YYYY-MM-DD-slug.md` 또는 `YYYY-MM-DD-slug/index.md`.
- `series` — 여러 편으로 이루어진 글. 폴더의 `index.md`가 시리즈 표지이고, 같은 폴더의 다른 `.md` 파일이 각 편입니다.
  - 목록에서 제목 앞에 시리즈 아이콘이 붙습니다.
  - 시리즈 페이지에는 각 편이 `order` 순서로 나열되고, 각 편 페이지 상단에는 브레드크럼(블로그 › 시리즈 › 편), 하단에는 이전/다음 링크가 있습니다.
  - URL: `/blog/<시리즈 폴더>/` , `/blog/<시리즈 폴더>/<편 파일 이름>/`

예전 학습기록(`/study/...`) 주소는 `astro.config.mjs`의 `redirects`로 새 주소로 넘어갑니다.

## 글 작성

### 단일 글

`src/content/blog/`에 `YYYY-MM-DD-slug.md` 파일을 만들고 frontmatter를 채웁니다.

```md
---
title: 글 제목
date: 2025-08-14
tags: [dev]
---

본문 시작...
```

### 시리즈 글

폴더를 만들고 `index.md`에 `type: series`를 지정한 뒤, 각 편을 같은 폴더에 둡니다.

```
src/content/blog/
└─ 2024-08-24-design-patterns/
   ├─ index.md          # 시리즈 표지 (title, date, type: series, tags). 본문은 선택(소개글)
   ├─ 1-strategy.md     # 각 편 (title, order)
   └─ 2-observer.md
```

```md
---
title: "전략 패턴"
order: 1
---

본문...
```

- 각 편에는 `date`가 없고, 시리즈 표지의 `date`가 목록에 쓰입니다.
- `order`는 시리즈 안의 정렬 순서입니다.

## 이미지 첨부

### 방식 A: 글 옆 폴더 (권장)

글을 폴더로 만들고 이미지를 옆에 둔 뒤 **상대경로**로 참조합니다. Astro가 자동으로 최적화(webp 변환 등)합니다.

```
src/content/blog/
└─ 2025-08-14-my-post/
   ├─ index.md          # 본문 (파일명 index.md 고정)
   └─ screenshot.png
```

```md
![스크린샷](screenshot.png)
```

### 방식 B: public 폴더 (공용 이미지·로고)

`public/`에 두고 **절대경로**(`public` 생략)로 참조합니다. 이 경로의 파일은 최적화 없이 그대로 서빙됩니다.

```md
![프로필](/profile.png)
```

- 큰 원본 이미지는 미리 줄여서 커밋하세요.

## 로컬 개발

```bash
npm install      # 최초 1회 (또는 의존성 변경 시)
npm run dev      # 개발 서버 (http://localhost:4321)
npm run build    # 프로덕션 빌드 (배포 전 검증, 출력: dist/)
npm run preview  # 빌드 결과를 로컬에서 확인
```

> 참고: `vite`를 `^6`으로 고정해 두었습니다(`package.json`의 `overrides`). Node 20.19 미만 환경에서 상위 vite가 끌려와 빌드가 깨지는 것을 막기 위함입니다.

## 배포

1. (최초 1회) GitHub 저장소 **Settings → Pages → Build and deployment → Source = "GitHub Actions"** 로 설정.
2. `main` 브랜치에 push → `.github/workflows/deploy.yml` 워크플로가 자동 실행되어 GitHub Pages(`dist/`)에 배포.

> 빠른 수정은 GitHub 웹 에디터(저장소에서 `.` 키 → github.dev)로도 가능합니다.
