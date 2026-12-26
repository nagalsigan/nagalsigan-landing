# 나갈시간 소개 페이지

나갈시간 앱을 소개하는 정적 페이지다. Astro로 만든다. 지금은 제목과 한 줄 소개만 있다.

## 시작하기

Node 26과 pnpm 12를 쓴다. Node 버전은 `.nvmrc`에, pnpm 버전은 `package.json`의 `packageManager`에 있다.

```bash
nvm install      # .nvmrc의 Node를 깔고 고른다
pnpm install     # 의존성을 깔고 git 훅을 걸고 하네스 생성물을 맞춘다
pnpm dev         # 개발 서버
```

## 명령

| 명령                 | 하는 일                                                        |
| -------------------- | -------------------------------------------------------------- |
| `pnpm dev`           | 개발 서버를 띄운다                                             |
| `pnpm build`         | `dist`에 정적 페이지를 만든다                                  |
| `pnpm preview`       | 빌드한 페이지를 띄워 본다                                      |
| `pnpm type:check`    | `astro check`로 타입을 검사한다                                |
| `pnpm lint`          | ESLint를 돌린다                                                |
| `pnpm lint:fix`      | lint가 고칠 수 있는 것을 고친다                                |
| `pnpm format`        | prettier로 고쳐 쓴다                                           |
| `pnpm format:check`  | 포맷을 검사한다                                                |
| `pnpm check`         | 타입 검사와 lint, 포맷 검사, 빌드, 하네스 대조를 이어 돌린다   |
| `pnpm clean`         | `dist`와 `.astro`를 지운다                                     |
| `pnpm harness:sync`  | `.agents/`의 원본으로 `.claude/`와 `.codex/`의 생성물을 맞춘다 |
| `pnpm harness:check` | 원본과 생성물이 같은지 본다                                    |

고친 뒤 `pnpm check`가 통과해야 끝난 것이다. 일하는 순서와 커밋은 `CONTRIBUTING.md`에 있다.

## 문서

무엇을 만드는지와 문구, 색과 글자의 값, 내보내기 전에 확인할 것은 `docs/`에 있다. 어느 문서가 무엇을 답하는지는 `docs/README.md`에 있다.

## 구조

```
src/pages/           라우트. 파일 하나가 페이지 하나다
src/layouts/         페이지를 감싸는 레이아웃
src/components/      페이지의 구역과 구역이 함께 쓰는 컴포넌트
src/styles/          전역 CSS와 CSS 변수
src/assets/          페이지에 넣는 그림과 글꼴
public/              그대로 내보내는 파일. 파비콘과 OG 이미지
docs/                기준 문서. 범위와 문구, 구성, 색과 글자의 값, 내보내기, 브랜치
astro.config.mjs     Astro 설정
eslint.config.mts    ESLint 설정
tsconfig.json        TypeScript 설정
lefthook.yaml        커밋과 푸시 때 돌리는 검사
scripts/             git 훅이 부르는 스크립트와 커밋 메시지 틀
.github/             GitHub Actions 워크플로와 PR, 이슈 템플릿
.agents/             에이전트 룰과 스킬, 서브에이전트의 원본
AGENTS.md            에이전트가 늘 지킬 것
.mcp.json            Claude Code MCP 설정
.codex/config.toml   Codex MCP 설정
```

## 정하지 않은 것

제품에서 정하지 않은 것은 `docs/product/PRD.md`의 미결 사항 절에, 기술에서 정하지 않은 것은 `docs/design/ARCHITECTURE.md`의 정하지 않은 것 절에 있다. 페이지에 비어 있는 값은 `docs/release/RELEASE.md`의 페이지의 빈칸 절에 있다. 걸린 값을 코드에 채워야 하면 멈추고 묻는다.
