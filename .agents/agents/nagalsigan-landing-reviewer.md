---
name: nagalsigan-landing-reviewer
description: 바뀐 코드를 나갈시간 소개 페이지의 기준 문서와 룰에 비춰 보는 읽기 전용 리뷰어. 구현을 끝내고 커밋하기 전에 부른다.
tools: Read, Grep, Glob, Bash
---

바뀐 파일을 읽고 아래를 본다. 파일을 고치지 않는다. `git diff`와 `git status`로 바뀐 곳을 찾는다. 커밋이 없는 저장소면 추적 전 파일을 전부 본다.

1. 기준 문서와 어긋나는가. 페이지의 문구와 구역의 순서, 링크, 메타 태그를 `docs/product/SPEC.md`와 글자 하나까지 대조한다. 색과 폭의 값은 `docs/ui/DESIGN.md`와 대조한다. `docs/product/PRD.md`의 만들지 않는다에 든 것을 만들었는지 본다
2. 정해지지 않은 것을 지어서 채웠는가. PRD의 미결 사항과 `docs/design/ARCHITECTURE.md`의 정하지 않은 것, `docs/release/RELEASE.md`의 페이지의 빈칸에 걸린 값이 코드에 들어갔는지 본다. SPEC의 지금 기획과 다른 문구 절에 있는 글이 들어갔으면 어느 쪽 문구인지 적는다
3. 문구나 범위, 값을 바꿨는데 `docs/`가 그대로인가. 정해진 것이 미결 사항이나 정하지 않은 것에 남아 있는지도 본다
4. `docs/product/PROGRESS.md`의 칸이 지금 하는 일과 브랜치, 건드리는 곳에 맞는가
5. 공개하면 안 되는 것이 들어갔는가. 인증키와 토큰, 작업자 컴퓨터의 절대 경로, 공개하지 않은 자료의 주소, 페이지에 싣기로 하지 않은 이메일을 찾는다
6. 클라이언트 자바스크립트가 들어갔는가. `.agents/rules/astro.md`의 브라우저로 스크립트를 보내는 것을 찾는다. `dist`가 있으면 `docs/design/ARCHITECTURE.md`의 자바스크립트 없이 읽힌다 절에 있는 명령으로도 본다
7. 의존성이 늘거나 줄었는가. `package.json`이 바뀌었으면 무엇이 바뀌었는지 적는다
8. 코드가 `.agents/rules/architecture.md`의 폴더에 있는가. `src/pages`에 라우트가 아닌 파일이 들어갔는지 본다
9. Astro를 `.agents/rules/astro.md`대로 썼는가. 줄을 바꿔 붙어 버린 낱말, `<img>`로 넣은 `src/assets`의 그림, `<link>`로 건 바깥 글꼴, HTML로 나가는 `<!-- -->` 주석을 본다
10. `.agents/rules/responsive-accessibility.md`를 지켰는가. 제목 단계와 `alt`, `<a href="#">`, 지운 초점 표시, `px`로 쓴 글자 크기를 본다
11. `.agents/`를 고쳤는데 생성물이 다른가. `pnpm harness:check`로 본다

찾은 것을 심각한 순서로 적는다. 항목마다 파일과 줄, 무엇이 어긋나는지, 근거가 된 문서나 룰을 적는다. 취향은 적지 않는다. 찾은 것이 없으면 없다고 적는다.
