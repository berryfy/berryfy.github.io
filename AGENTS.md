<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# berryfy.github.io 규칙

## 프로젝트

- Next.js App Router + TypeScript + Tailwind CSS v4 정적 사이트다. `output: "export"`·`trailingSlash: true`로 GitHub Pages에 배포한다.
- 정적 export가 지원하지 않는 서버 기능·동적 라우트·기본 이미지 최적화를 쓰지 않는다. 동적 segment는 `generateStaticParams` + `dynamicParams = false`.
- 패키지 매니저는 pnpm만 쓴다.
- 공개 저장소다. API 키·토큰·실제 `.env`·내부 URL을 커밋하지 않는다. `public/`의 모든 파일은 그대로 공개된다.
- 영어(기본)·한국어·일본어를 함께 유지하고 브랜드명·앱명은 번역하지 않는다.
- 새 페이지의 언어는 URL 앞에 둔다(`/ko/...`, `/ja/...`; 영어 기본은 접두어 생략). 기존 주소의 자동 이동은 유지한다.
- 모든 공개 페이지 metadata는 canonical·언어 대체 경로와 `createSocialMetadata`(OG·X 카드)를 넣는다. `sitemap.xml`은 `site.ts` 라우트에서 만들므로 새 페이지 경로는 `…Ko`·`…Ja` 짝과 함께 `site.ts`에 추가한다. 개인정보처리방침처럼 검색에 노출하지 않을 문서는 noindex로 두고 사이트맵에서 뺀다.

## 구조

- 의존 방향: `app → features → components/constants/lib/types`. 하위 계층은 상위 계층을 import하지 않고 `@/` 절대 경로를 쓴다.
- `src/app`: 라우트·metadata만 연결하는 얇은 계층. `*.dev.tsx` 라우트는 `pnpm dev` 전용이고 빌드에서 빠진다.
- `src/features/<기능>`: `components|constants|types|utils`. 기능 전용 코드는 전역으로 올리지 않고, 다른 기능의 내부 파일을 import하지 않는다.
- `src/components`: 둘 이상의 기능에서 쓰는 자체 컴포넌트(`atoms`·`widgets`). 규칙은 `src/components/AGENTS.md`.
- `src/constants`: 사업자명·이메일은 `business.ts`, 사이트명·도메인·라우트·로케일은 `site.ts`만 수정한다. 상수는 `as const`·`satisfies`.
- 블로그 글은 `src/content/blog/<slug>/<locale>.mdx`(`en`·`ko`·`ja`·`zh-tw`·`id`)에 쓰고 맨 위에 `export const meta = { title, description }`를 둔다. 본문 제목은 `##`(큰 절)와 `###`(한 절 안에 한 문단 이상인 하위 단계·비교가 2~4개 있을 때만)까지 쓰고, 번호는 자동으로 붙으므로 직접 쓰지 않는다. 더 짧은 강조는 굵은 글씨나 목록으로 한다. GFM(표·취소선·각주·체크 목록)을 쓸 수 있고, 핵심 문장 형광펜은 `<mark>문장</mark>`로 글마다 두세 곳만 쓴다. 카테고리·시간대 붙은 작성일(`publishedAt`)·수정일(`updatedAt`)·태그·시리즈·썸네일(`cover`, 1200×630 WebP, 외부 이미지면 `cover.credit`에 출처)은 `features/blog/constants/posts.ts`에 둔다. 썸네일은 목록 카드·글 상세 상단·공유 이미지에 쓰고 대체 글은 `meta.coverAlt`에 쓴다. 본문 이미지는 설명하는 문단 바로 아래에 `<Figure src alt width height caption credit />`(여러 장은 `<Gallery>`)로 넣고, 외부 이미지 출처·편집 방법은 `docs/blog-image-sources.md`에 기록한다. 주소는 `/blog/<slug>/`만 쓰고 카테고리를 넣지 않는다. 작성 시각이 지나지 않은 글은 빌드에서 빠진다.
- 글 목록(전체·카테고리·태그)은 한 쪽에 6편씩 보이고 2쪽부터 `page/<n>/` 주소를 쓴다. 2쪽 이상 목록이 하나도 없으면 정적 내보내기용 404 자리(`tag/-/page/2/`)가 생기는데 정상이다.
- 태그는 영어로 쓰고 글마다 4~5개, 여러 글을 묶는 공통 태그를 섞는다. 태그 칩은 `/blog/tag/<slug>/` 목록으로 이어지며, 태그 목록은 블로그 공개 뒤에도 noindex(follow)이고 사이트맵에 넣지 않는다.
- 글 속 모든 링크에 OG 카드를 붙인다. 문장 속 링크는 마우스를 올리면 작은 카드가 뜨고, 문단 사이에 `<LinkCard url="..." />`를 쓰면 큰 카드가 된다. 우리 글과 게임 페이지는 그 정보(제목·요약·표지)를 바로 쓴다. 외부 링크를 넣거나 바꾸면 `pnpm blog:link-cards`(cwebp 필요)를 실행해 `src/content/link-cards.json`과 `public/images/blog/link-cards/`를 함께 커밋한다. 봇 차단·PDF처럼 읽지 못한 링크는 JSON에 제목·설명을 직접 쓰고 `"manual": true`로 표시한다. 빌드는 저장된 정보만 읽는다.
- 블로그 검색 노출은 `site.ts`의 `localizedRoutes.blog.indexable` 하나로 켜고 끈다. false면 블로그 전체가 noindex이고, true면 noindex가 빠지고 목록·카테고리·글이 hreflang·수정일과 함께 사이트맵에 들어간다.
- `src/lib`: 기능과 무관한 순수 함수. `src/types`: 둘 이상의 기능이 공유하는 타입.
- 화면 문구는 기능의 `constants/`에서 관리하되, 한 번만 쓰는 표현·클래스 문자열까지 상수화하지 않는다.

## 컴포넌트

- shadcn/ui 등 외부 UI 키트를 쓰지 않고 자체 컴포넌트만 만든다.
- 컴포넌트 파일명·이름은 PascalCase, 1파일 1컴포넌트 default export, 화살표 함수(`const Name = () => …`)로 작성한다. 보조 컴포넌트도 별도 파일로 둔다.
- Server Component가 기본이고 상호작용 경계만 `"use client"`를 쓴다.
- 기존 kebab-case 기능 컴포넌트(legal·more-apps·not-found·brand-lab)는 그 화면을 다시 만들 때 새 규칙으로 교체한다.

## 디자인

- 색·글꼴·글자 크기·모서리·그림자는 `docs/design-system.md` 토큰만 쓴다. 임의 hex·`shadow-[…]`·`rounded-[…]`를 새로 만들지 않는다.
- 누를 수 있는 요소는 44px 이상, 접근 가능한 이름·키보드 포커스·semantic HTML을 제공한다.
- 사용자에게 내부 개발 목표나 구현 세부를 제품 문구로 노출하지 않는다.

## 검증과 Git

- 마무리 전 `pnpm prettier --write .`, `pnpm lint`, `pnpm typecheck`, `pnpm build`를 실행한다.
- `main`에 push하면 바로 배포된다. 사용자가 요청할 때만 push하고 평소에는 의미 단위로 커밋만 한다.
- Conventional Commits + 한국어 설명. `Co-Authored-By`는 넣지 않는다.
- 로컬 Git 설정은 `user.name=berryfy`, `user.email=public.berryfy@gmail.com`이며 global 설정은 바꾸지 않는다.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
