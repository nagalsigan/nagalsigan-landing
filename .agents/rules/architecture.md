---
description: src의 폴더(pages, layouts, components, styles, assets)와 public에 무엇을 두는지, 파일 이름 짓기
paths:
  - 'src/**'
  - 'public/**'
---

# 구조

Astro가 정해 둔 폴더는 `src/pages` 하나다. 나머지는 아래처럼 둔다. 폴더는 필요해질 때 만들고 빈 폴더를 미리 만들지 않는다. 그림과 스타일을 왜 이렇게 두는지는 `docs/design/ARCHITECTURE.md`의 정한 것 절에 있다.

| 폴더                       | 두는 것                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------- |
| `src/pages`                | 라우트. 파일 하나가 페이지 하나고 파일 이름이 주소가 된다                               |
| `src/layouts`              | 레이아웃. `<html>`과 `<head>`, 메타 태그, 글꼴, 전역 스타일을 여기서 한 번 건다         |
| `src/components`           | 페이지와 레이아웃이 쓰는 `.astro` 컴포넌트                                              |
| `src/styles`               | 전역 CSS. 색과 글자, 간격의 CSS 변수와 리셋                                             |
| `src/assets`               | Astro가 처리하는 그림과 글꼴 파일. 가져와서(import) 쓴다                                |
| `src/assets/brand`         | 로고와 앱 아이콘                                                                        |
| `src/assets/mascot`        | 움직이는 캐릭터. 파일 이름이 자세다                                                     |
| `src/assets/illustrations` | 구역에 놓는 그림                                                                        |
| `src/assets/icons`         | 선 아이콘                                                                               |
| `src/assets/fonts`         | 글꼴 파일과 그 라이선스                                                                 |
| `public`                   | 처리하지 않고 그대로 내보내는 파일. 파비콘과 `robots.txt`, OG 이미지처럼 주소로 받는 것 |

- `src/pages` 안의 파일은 전부 라우트가 된다. 컴포넌트와 도구는 `src/pages` 밖에 둔다. 이름을 `_`로 시작해 라우트에서 빼는 방법은 쓰지 않는다
- 어떤 페이지를 만드는지는 `docs/product/PRD.md`의 페이지 절에 있다. 개인정보처리방침의 경로 이름은 같은 문서의 미결 사항에 있다. 정해지기 전에 파일을 만들어야 하면 묻는다
- 페이지 파일은 구역을 순서대로 늘어놓기만 한다. 구역의 마크업과 스타일은 `src/components`의 컴포넌트가 갖는다
- 한 페이지에서만 쓰는 컴포넌트도 `src/components`에 둔다. 페이지가 둘이라 폴더를 더 나누지 않는다
- 컴포넌트와 레이아웃 파일은 `PascalCase.astro`로 쓴다. `src/pages`의 파일은 주소가 되니 소문자와 하이픈으로 쓴다
- `src/assets`의 파일은 종류에 맞는 폴더에 두고 폴더 이름을 파일 이름에 다시 붙이지 않는다. 파일마다 쓰는 곳은 `docs/ui/DESIGN.md`의 그림 파일 절에 적는다
- 가져올 때는 상대 경로를 쓴다. `tsconfig.json`에 경로 별칭이 없다
- `src/fetch.ts`라는 이름을 쓰지 않는다. Astro 7이 라우팅 설정으로 읽는 이름이다
- 표에 없는 폴더를 만들면 이 표에 더한다
