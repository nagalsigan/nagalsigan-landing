# .codex

Codex가 읽는 폴더다. 이 저장소의 서브에이전트와 MCP 설정을 둔다.

Codex가 룰과 스킬, 서브에이전트를 어디서 읽는지는 `.agents/README.md`의 도구마다 읽는 것 절에 있다. `agents/` 안의 파일은 생성물이라 손으로 고치지 않는다. `.agents/`의 원본을 고치고 `pnpm harness:sync`를 돌린다.

## MCP 확인

프로젝트에서 `codex mcp list`로 astro-docs, context7, serena를 확인한다. astro-docs는 로그인 없이 쓴다. context7이 한도에 걸리면 `codex mcp login context7`으로 인증한다. 설정을 바꾼 뒤에는 새 세션에서 도구를 확인한다.

Claude Code의 `.mcp.json`과 같은 서버를 등록한다. Serena는 클라이언트에 맞춰 Codex에서 `--context=codex`, Claude Code에서 `--context=claude-code`를 쓴다. 서버를 바꾸면 두 설정을 함께 고친다. 인증 정보는 저장소에 넣지 않는다.

astro-docs의 주소는 Astro 문서 https://docs.astro.build/en/guides/build-with-ai/ 에 있다.
