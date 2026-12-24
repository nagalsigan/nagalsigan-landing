---
description: TypeScript 컨벤션. 타입 검사와 lint가 막는 것, lint가 보지 않아 쓰는 사람이 지키는 것(.ts 밖의 Promise와 throw, 추론되는 반환 타입, 이름 짓기)
paths:
  - '**/*.{ts,mts,mjs,astro}'
---

# TypeScript

## 검사가 막는 것

걸리면 `pnpm lint:fix`가 고칠 수 있는 것부터 고친다.

타입 검사(`pnpm type:check`)가 `.astro`와 `.ts`에서 막는다.

- 배열과 객체에서 인덱스로 꺼낸 값은 `undefined`일 수 있다(`noUncheckedIndexedAccess`). 구조 분해로 꺼내 좁혀서 쓴다
- 쓰지 않는 변수와 매개변수는 지운다. 자리만 채우는 매개변수는 이름을 `_`로 시작한다
- 타입만 가져올 때는 `import type`을 쓴다(`verbatimModuleSyntax`)
- 값을 돌려주는 함수는 어느 분기에서나 값을 돌려준다

lint가 `.ts`와 `.mts`, `.mjs`, `.astro`의 프런트매터에서 막는다.

- `!`로 null을 지우지 않는다. 좁혀서 쓴다
- `if`와 반복문에는 중괄호를 쓴다
- 블록이 닫힌 뒤 다음 문장 앞에 빈 줄을 둔다. `else`와 `catch`처럼 같은 문장이 이어지면 두지 않는다
- import 순서와 포맷은 도구가 맞춘다. 손으로 맞추지 않는다

lint가 `.ts`에서만 막는다. 타입을 읽는 규칙이라 `.astro`와 `.mts`, `.mjs`에는 걸려 있지 않다.

- 만든 Promise는 `await`하거나 `.catch`로 받는다
- `Error`가 아닌 값을 `throw`하지 않는다

## lint가 보지 않는 것

쓰는 사람이 지킨다.

### .ts 밖의 Promise와 throw

`.astro`의 프런트매터와 `.mts`, `.mjs`에서는 기다리지 않은 Promise와 `Error`가 아닌 값의 `throw`가 lint를 통과한다. `.ts`와 같게 손으로 지킨다.

### 반환 타입

추론되는 반환 타입은 적지 않는다.

```ts
// 틀림
function formatDate(date: Date): string {

// 올바름
function formatDate(date: Date) {
```

적는 경우는 지우면 타입 검사가 실패할 때뿐이다. `kind: 'store'`처럼 글자 값으로 경우를 가르는 합집합을 돌려주는 함수가 그렇다. 반환 타입이 없으면 `kind`가 `string`으로 추론돼 합집합에 맞지 않는다. 타입 가드(`x is T`)도 적는다. `eslint.config.mts`의 `Linter.Config[]`처럼 설정 객체에 타입을 적는 것도 같은 까닭이다.

### return 앞 빈 줄

줄 수로 정한다. `return`을 담은 블록이 빈 줄을 빼고 3줄 이하면 빈 줄을 두지 않고 넘으면 둔다. `return`이 블록의 첫 문장이면 두지 않는다.

### 함수

- 최상위 함수는 `function` 선언으로 쓴다
- 클래스를 만들지 않는다. 계산은 함수로, 값은 상수로 내보낸다
- 프런트매터가 길어지면 계산을 `src/` 아래의 `.ts` 파일로 뽑는다. Promise와 `throw`를 보는 규칙은 `.ts`에서만 돈다

### 이름

- 함수 이름은 동사로 시작한다. 만드는 함수는 `create`와 `build`, 모양을 바꾸는 함수는 `to`와 `format`, 찾는 함수는 `find`로 시작한다. `buildPageTitle`, `formatDate`처럼 쓴다
- boolean 값의 이름은 `is`, `has`, `can`, `should`로 시작한다. `isCurrentPage`, `hasStoreLink`처럼 쓴다
- 배열은 복수형으로, 무엇의 배열인지 드러나게 짓는다. `items`보다 `featureCards`가 낫다
- 값의 단위가 타입에 없으면 이름 끝에 적는다. `maxWidthPx`처럼 쓴다
- 모듈 최상위의 바뀌지 않는 값은 `UPPER_SNAKE_CASE`로 쓴다. 주석이 필요한 상수는 이름을 먼저 고친다
- 타입과 인터페이스, 컴포넌트는 `PascalCase`로 쓴다. 인터페이스에 `I`를 붙이지 않는다
- 동사는 흔한 말로 고른다. `retrieve`와 `obtain` 대신 `get`을, `execute`와 `perform` 대신 `run`을, `utilize` 대신 `use`를 쓴다
- 동사만 있고 목적어가 없는 이름을 쓰지 않는다. `build`가 아니라 `buildPageTitle`이다
- 약어는 보통 낱말처럼 적는다. `Id`, `Url`, `Og`로 쓴다
- enum 대신 `as const` 객체와 합집합 타입을 쓴다

이름 규칙은 [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)를 참고했다.
