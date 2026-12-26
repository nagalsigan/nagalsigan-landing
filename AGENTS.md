# AGENTS.md

나갈시간 소개 페이지. 나갈시간은 버스와 지하철을 이어서 언제 나가고 어디서 내릴지 알려주는 앱이다. 가는 길 내내 지금 할 일을 한 문장으로 알려준다. 이 저장소는 그 앱의 소개 페이지와 개인정보처리방침을 Astro로 만든다. 빌드하면 정적 HTML이 나온다.

## 규칙

- 문서와 주석, 커밋 메시지, 응답은 한국어. 코드 식별자는 영어
- 주석을 쓰지 않는다. JSDoc과 정말 필요한 1%의 주석만 예외다. 코드만 읽어서는 알 수 없는 까닭을 적을 때가 그 1%다
- 고친 뒤 `pnpm check`가 통과해야 끝난 것이다
- 커밋과 푸시는 사용자가 요청할 때만 한다. 커밋 메시지는 `<타입>: <제목>`이고 틀은 `scripts/commit-template.txt`에 있다. 브랜치를 따고 병합하는 법은 `docs/release/BRANCHING.md`에, 일하는 순서는 `CONTRIBUTING.md`에 있다
- 공개 저장소다. 인증키와 토큰, 비밀번호, 작업자 컴퓨터의 경로, 공개하지 않은 자료의 주소를 저장소에 넣지 않는다. 작업자마다 다른 것은 `CLAUDE.local.md`에 둔다
- 클라이언트 자바스크립트를 넣지 않는다. 자바스크립트가 꺼져 있어도 페이지의 글과 링크가 전부 읽혀야 한다
- 의존성을 더하거나 빼기 전에 묻는다
- `docs/product/PRD.md`의 미결 사항과 `docs/design/ARCHITECTURE.md`의 정하지 않은 것, `docs/release/RELEASE.md`의 페이지의 빈칸에 걸린 값을 코드에 채워야 하면 멈추고 묻는다

## 구조

| 자리               | 무엇                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| `src/`             | 페이지의 코드. `src/pages`의 파일 하나가 페이지 하나다. 폴더를 더할 때는 룰 `architecture.md`를 따른다 |
| `public/`          | 처리하지 않고 그대로 내보내는 파일. 파비콘과 OG 이미지                                                 |
| `docs/`            | 기준 문서. 어느 문서가 무엇을 답하는지는 `docs/README.md`                                              |
| `astro.config.mjs` | Astro 설정                                                                                             |
| `scripts/`         | git 훅이 부르는 스크립트와 커밋 메시지 틀                                                              |
| `.github/`         | GitHub Actions 워크플로와 PR, 이슈 템플릿                                                              |
| `.agents/`         | 룰과 스킬, 서브에이전트의 원본. 고치는 법은 `.agents/README.md`                                        |

## 룰

`.agents/rules/`가 본문이다. 룰마다 `paths`가 있고 그 패턴의 파일을 만질 때 읽는다. 룰을 스스로 읽지 않는 도구는 작업 전에 고칠 파일에 맞는 룰을 직접 연다.

<!-- agents-sync:rules:begin -->

<!-- 이 표식 사이는 .agents/scripts/agents-sync.mjs가 .agents/rules의 description에서 만든다. 손으로 고치지 않는다 -->

- `architecture.md`. src의 폴더(pages, layouts, components, styles, assets)와 public에 무엇을 두는지, 파일 이름 짓기
- `astro.md`. Astro 7로 정적 페이지를 만들 때 틀리기 쉬운 것. Astro 문서를 읽는 곳과 브라우저로 스크립트를 보내는 것, 컴포넌트와 레이아웃, 스타일, 이미지와 글꼴, 메타 태그의 절대 주소, 통합과 패키지를 더할 때 확인할 것, 개발 서버
- `comments.md`. 주석을 쓰는 네 경우(바깥에서 정해진 것, 순서, 돌아간 까닭, 지우면 돌아오는 문제)와 쓰지 않는 주석, 쓸 때 지킬 것. 템플릿 주석이 HTML에 나가지 않게 쓰는 법
- `documentation.md`. 문서를 어디에 쓰는지와 정해지지 않은 것을 다루는 법, 쓰는 법이 적힌 곳. docs 밖의 문서가 갖는 것과 작업자마다 다른 것을 두는 곳
- `responsive-accessibility.md`. 페이지가 PC 폭과 모바일 폭에서 읽히고 화면 읽기 프로그램과 키보드로 쓸 수 있게 만들 때 지킬 것. 두 폭 사이와 좁은 폭, 글자 크기와 한글 줄바꿈, 제목 단계, 대체 글, 대비, 초점 표시
- `typescript-conventions.md`. TypeScript 컨벤션. 타입 검사와 lint가 막는 것, lint가 보지 않아 쓰는 사람이 지키는 것(.ts 밖의 Promise와 throw, 추론되는 반환 타입, 이름 짓기)

<!-- agents-sync:rules:end -->

## 하네스

`.claude/`의 룰과 스킬, 서브에이전트와 `.codex/agents/`는 `.agents/`의 원본에서 만든 생성물이다. 생성물을 고치지 않고 원본을 고친 뒤 `pnpm harness:sync`를 돌린다.

- 스킬 `nagalsigan-landing-dev`. 페이지를 만들거나 고치기 전에 읽는다
- 스킬 `nagalsigan-landing-design-check`. 구현한 페이지를 피그마 보드와 `docs/product/SPEC.md`에 대조해 다른 곳을 알린다. 사용자가 요청할 때만 쓴다
- 서브에이전트 `nagalsigan-landing-reviewer`. 구현을 끝내고 커밋하기 전에 부르는 읽기 전용 리뷰어다
- MCP 서버 `astro-docs`와 `context7`. Astro와 라이브러리의 지금 문서를 찾는다. `serena`는 코드의 심볼을 찾는다. 설정은 `.mcp.json`과 `.codex/config.toml`에 있다

## 명령

```bash
pnpm dev             # 개발 서버
pnpm build           # dist에 정적 페이지를 만든다
pnpm preview         # 빌드한 페이지를 띄운다
pnpm check           # 타입 검사, lint, 포맷 검사, 빌드, 하네스 대조
pnpm lint:fix        # lint가 고칠 수 있는 것을 고친다
pnpm format          # prettier로 고쳐 쓴다
pnpm harness:sync    # .agents를 고친 뒤 생성물을 맞춘다
```

태스크 이름은 `type:check`다. `typecheck`가 아니다.

## 기준 문서

무엇을 만드는지는 `docs/product/PRD.md`, 구역의 순서와 문구는 `docs/product/SPEC.md`, 왜 그렇게 짓는지는 `docs/design/ARCHITECTURE.md`, 색과 글자의 값은 `docs/ui/DESIGN.md`, 내보내기 전에 채우고 확인할 것은 `docs/release/RELEASE.md`가 답한다. 문서와 코드가 어긋나면 고치기 전에 어긋난 곳을 보여주고 묻는다.

누가 지금 무엇을 하는지는 `docs/product/PROGRESS.md`에 있다. 일을 시작하기 전에 열고 일을 시킨 사람의 칸을 고친다. 언제 무엇을 적는지는 그 문서의 쓰는 법 절에 있다.

페이지의 그림은 피그마 파일 "나갈시간"의 보드가 기준이다. 보드의 이름은 `docs/README.md`의 docs 밖에 있는 정본 절에 있다. 보드를 볼 수 없으면 짐작하지 않고 사용자에게 묻는다. 보드와 문서가 어긋나도 고치기 전에 묻는다.
