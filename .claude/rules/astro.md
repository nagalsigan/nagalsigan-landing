---
description: Astro 7로 정적 페이지를 만들 때 틀리기 쉬운 것. Astro 문서를 읽는 곳과 브라우저로 스크립트를 보내는 것, 컴포넌트와 레이아웃, 스타일, 이미지와 글꼴, 메타 태그의 절대 주소, 통합과 패키지를 더할 때 확인할 것, 개발 서버
paths:
  - 'src/**'
  - 'public/**'
  - 'astro.config.mjs'
---

# Astro

Astro는 메이저마다 API와 기본값이 바뀐다. 기억으로 쓰지 않는다. `package.json`의 `astro` 버전을 보고 https://docs.astro.build 를 읽는다. MCP 서버 `astro-docs`가 같은 문서를 찾아 준다. 아래에서 7에 바뀐 것(컴파일러와 `compressHTML`, 벤더 접두사)은 https://docs.astro.build/en/guides/upgrade-to/v7/ 에서 옮겼다.

무엇으로 왜 그렇게 짓는지는 `docs/design/ARCHITECTURE.md`의 정한 것 절에 있다.

## 브라우저로 스크립트를 보내는 것

클라이언트 자바스크립트를 넣지 않는다. 까닭과 스크립트 대신 쓰는 것, 빌드한 `dist`를 확인하는 명령은 `docs/design/ARCHITECTURE.md`의 자바스크립트 없이 읽힌다 절에 있다.

브라우저로 스크립트를 보내는 것은 템플릿의 `<script>`와 `client:` 지시어가 붙은 UI 프레임워크 컴포넌트, `<ClientRouter />`, `astro.config.mjs`의 `prefetch`다.

## 컴포넌트와 레이아웃

- 닫지 않은 태그는 빌드 오류다. `<p>` 안의 `<div>`처럼 잘못 겹친 HTML은 컴파일러가 고쳐 주지 않고 그대로 내보낸다
- 템플릿에서 줄을 바꾼 자리의 공백은 빌드에서 사라진다(`compressHTML`의 기본값 `'jsx'`). `<strong>`이나 `<a>` 뒤에서 줄을 바꾸면 앞뒤 낱말이 붙는다. 띄어 써야 하면 한 줄에 쓰거나 `{' '}`를 넣는다. prettier가 긴 줄을 나눌 때는 `{' '}`를 넣어 준다
- props는 프런트매터에 `interface Props`로 적고 `Astro.props`에서 꺼낸다
- 레이아웃이 `<html lang="ko">`와 `<head>`, `<body>`를 갖고 `<slot />`에 페이지 내용을 받는다. 페이지는 `<html>`을 직접 쓰지 않고 레이아웃으로 감싼다
- `class`는 자식 컴포넌트로 저절로 넘어가지 않는다. 받는 쪽이 `const { class: className, ...rest } = Astro.props`로 꺼내 루트 요소에 `class={className} {...rest}`로 건다. `rest`를 빼면 부모의 `<style>`이 걸리지 않는다

## 스타일

- 컴포넌트의 `<style>`은 자식 컴포넌트 안의 요소에는 걸리지 않는다
- 컴포넌트에 색과 크기의 값을 직접 적지 않고 `src/styles`의 CSS 변수를 쓴다. 값은 `docs/ui/DESIGN.md`에 있다. CSS 변수를 만들면 값의 정본이 코드로 바뀐다. 같은 작업에서 DESIGN을 그 문서의 정본 관계에 적힌 대로 고친다
- 전역 CSS는 레이아웃의 프런트매터에서 `import`한다. `public`에 두고 `<link>`로 걸면 Astro가 묶거나 줄이지 않는다
- 빌드는 CSS를 줄이면서 `-webkit-` 같은 벤더 접두사를 지울 수 있다. 개발 서버는 CSS를 줄이지 않아 빌드한 페이지에서만 보인다. 접두사가 필요한 속성을 쓰면 `vite.build.cssTarget`을 정하고 `pnpm preview`로 확인한다

## 이미지

- `src/assets`의 그림은 가져와서 `astro:assets`의 `<Image />`나 `<Picture />`로 넣는다. `<img>`로 넣은 그림과 `public`의 그림은 Astro가 처리하지 않는다
- `<Image />`는 `alt`가 없으면 오류다. 꾸미는 그림은 `alt=""`로 둔다
- `<Image />`의 기본은 `loading="lazy"`다. 첫 화면에 보이는 그림에는 `priority`를 준다
- 폭에 따라 크기가 바뀌는 그림에는 `layout`을 준다. Astro가 `srcset`과 `sizes`를 만든다. 크기를 맞추는 스타일은 `image.responsiveStyles`를 켜야 들어간다
- `.svg`를 가져오면 컴포넌트가 되고 HTML에 그대로 들어간다. 아이콘과 로고에 쓴다

## 글꼴

- `astro.config.mjs`의 `fonts`에 이름과 `cssVariable`, 공급자를 적고 레이아웃의 `<head>`에 `astro:assets`의 `<Font cssVariable="..." />`를 둔다. CSS에서는 그 변수를 `font-family`에 쓴다
- 바깥 CDN의 글꼴 스타일시트를 `<link>`로 걸지 않는다. 글꼴 파일은 Fonts API가 빌드할 때 받아 `dist`에 넣는다
- 기본값은 굵기 400 하나와 `latin` 서브셋, `normal`과 `italic`이다. `weights`에 `docs/ui/DESIGN.md`의 글자 절에 있는 굵기를 적고 `styles`는 `['normal']`로 줄인다
- 공급자는 `docs/design/ARCHITECTURE.md`의 정하지 않은 것 절에 있다. 정해지기 전에 넣어야 하면 묻는다. `fontProviders`에 `local()`과 `fontsource()`, `npm()` 같은 것이 있다. 고른 뒤에는 빌드한 페이지에서 한글이 그 글꼴로 그려지는지 확인한다

## 메타 태그

- 태그마다 넣는 글과 OG 이미지의 크기, 그림 안의 글은 `docs/product/SPEC.md`의 메타 태그와 OG 이미지 절에 있다
- `<head>`는 레이아웃 한 곳에서 쓴다. 페이지마다 다른 `title`과 `description`은 레이아웃이 props로 받는다
- `og:image`와 `og:url`, `canonical`의 절대 주소는 `Astro.site`로 만든다. 주소를 코드에 직접 적지 않는다
- `astro.config.mjs`의 `site`는 `docs/design/ARCHITECTURE.md`의 정하지 않은 것 절에 있다. 정해지기 전에는 이 태그들을 넣지 않는다

## 통합과 패키지

의존성을 더하기 전에 묻는다. 물을 때 아래를 확인해서 함께 알린다.

- 브라우저로 자바스크립트를 보내는가. UI 프레임워크 통합과 분석 도구가 그렇다. 분석 도구를 쓸지는 `docs/product/PRD.md`의 미결 사항에 있다
- Astro 7과 Vite 8을 받는가. 패키지의 `peerDependencies`를 본다
- Astro가 이미 하는 일인가. 이미지와 글꼴, 스코프 스타일은 통합 없이 된다
- `site`가 있어야 하는가. `@astrojs/sitemap`이 그렇다
- 공식 통합은 `pnpm astro add <이름>`으로 넣는다. 설정 파일까지 고쳐 준다. 넣은 뒤 `dist`에 무엇이 늘었는지 본다

## 개발 서버

에이전트가 `pnpm dev`나 `pnpm preview`를 돌리면 Astro가 서버를 백그라운드로 띄우고 명령이 바로 끝난다. 주소와 포트는 `.astro/dev.json`이나 `.astro/preview.json`에 있다. 개발 서버는 `/_astro/status`가 `{"ok":true}`를 돌려주면 준비된 것이다. 다 쓰면 `pnpm astro dev stop`이나 `pnpm astro preview stop`으로 끈다.

## 읽은 문서

- https://docs.astro.build/en/basics/layouts/ 와 https://docs.astro.build/en/guides/typescript/ 레이아웃과 `interface Props`
- https://docs.astro.build/en/guides/styling/ 와 https://docs.astro.build/en/reference/astro-syntax/ 스코프 스타일과 `class` 넘기기, 템플릿 주석
- https://docs.astro.build/en/guides/images/ 와 https://docs.astro.build/en/reference/modules/astro-assets/ 이미지 컴포넌트와 `priority`, `layout`
- https://docs.astro.build/en/guides/fonts/ 와 https://docs.astro.build/en/reference/configuration-reference/ Fonts API와 기본값, `site`, `output`, `prefetch`
- https://docs.astro.build/en/guides/client-side-scripts/ 와 https://docs.astro.build/en/guides/framework-components/ 스크립트와 `client:` 지시어
- https://docs.astro.build/en/guides/integrations-guide/ 와 https://docs.astro.build/en/guides/routing/ `astro add`와 라우트에서 빠지는 파일 이름
- https://docs.astro.build/en/guides/build-with-ai/ 와 https://docs.astro.build/en/reference/cli-reference/ MCP 서버와 백그라운드 서버
