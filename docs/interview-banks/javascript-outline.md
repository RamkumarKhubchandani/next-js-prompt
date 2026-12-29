# JavaScript Interview Question Bank Outline (100 Questions)

**Phase:** 1 of 2 (Planning Outline Only — No Posts Created Yet)  
**Target Audience:** Mid-to-Senior JavaScript, Frontend, and Full-Stack Engineers  
**Source of Truth:** ECMAScript Language Specification (ECMA-262), MDN Web Docs, WHATWG Fetch/HTML Event Loop Specs, and Node.js Documentation.

---

## Proposed Hub & Series SEO Metadata

| Role | Proposed Slug | SEO Title (`<= 60` chars) | Title Len | SEO Meta Description (`<= 155` chars) | Desc Len |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Series Hub / Pillar** | `javascript-interview-questions` | `100 JavaScript Interview Questions & Answers (2026 Guide)` | 57 | `Master 100 vetted JavaScript interview questions across fundamentals, async internals, performance, and debugging with real code examples.` | 138 |
| **Part 1 (30 Qs)** | `javascript-interview-questions-fundamentals` | `30 JavaScript Fundamentals Interview Questions (Part 1)` | 55 | `30 essential JavaScript fundamentals questions on scope, closures, this binding, coercion, arrays, and prototypes with code examples.` | 133 |
| **Part 2 (35 Qs)** | `javascript-interview-questions-intermediate` | `35 Intermediate JavaScript Interview Questions (Part 2)` | 55 | `35 intermediate JavaScript interview questions covering the event loop, promises, modules, generators, fetch, Intl, and testing.` | 128 |
| **Part 3 (35 Qs)** | `javascript-interview-questions-advanced` | `35 Advanced JavaScript Interview Questions (Part 3)` | 51 | `35 senior JavaScript questions on Proxy, WeakMap, memory leaks, currying, debounce, prototype pollution, and debugging scenarios.` | 129 |

*Note:* The hub (`/blogs/javascript-interview-questions`) can either serve as the curated Top-20 + roadmap hub linking directly to the 3 parts and existing interactive hub `/interview/javascript`, while each part holds full answers, runnable code blocks, and "common mistake" callouts.

---

## Existing Overlapping Posts & Hubs (Link Instead of Duplicating)

Verified in `app/lib/tutorials/index.js` and `app/interview/javascript`:

| URL | Current Title | Overlap / How to Handle in Phase 2 |
| :--- | :--- | :--- |
| `/interview/javascript` | Interactive JavaScript Interview Page | Link as the interactive practice companion from the hub and every part. |
| `/blogs/var-vs-let-vs-const-javascript` | `var vs let vs const: Scopes, Hoisting, and the Global Window Relationship` | Keep `JS-001` focused on interview edge-cases (TDZ + closures in loops) and link here for full basics. |
| `/blogs/js-const-is-king` | `The Death of var and the Retirement of let` | Cross-link on `const` binding vs object immutability (`JS-021`). |
| `/blogs/javascript-array-crud-operations-methods-push-pop-slice-splice` | `JavaScript Array CRUD Operations and Methods: A Practical Guide to Push, Pop, Shift, Unshift, Slice, and Splice` | Link for CRUD basics; ask immutable alternatives (`toSpliced`, `toSorted`, `with`, `flatMap`) in interviews (`JS-022`–`JS-025`). |
| `/blogs/js-async-iterators` | `Beyond Promises: Async Iterators & Generators` | Link from the Iterators/Generators & Async Streams questions (`JS-056`–`JS-060`). |
| `/blogs/js-top-level-await` | `Top-Level Await: Removing the Wrapper` | Link from ESM modules & startup blocking question (`JS-049`). |
| `/blogs/js-explicit-resource-management` | `Explicit Resource Management: The 'using' Keyword` | Reference briefly as modern cleanup pattern alongside `try/finally` resource cleanup. |
| `/blogs/js-records-tuples` | `JavaScript Records & Tuples: Immutable Data is Finally Native` | Avoid treating Stage 2/spec proposals as standard today; link only as context next to `Object.freeze` and `structuredClone`. |
| `/blogs/js-shared-memory` | `Typed Arrays & Shared Memory: Ultra-Fast JavaScript` | Link from Web Workers / transferable memory / performance section (`JS-086`). |
| `/blogs/node-native-fetch-streams` | `Node.js Native Fetch & Web Streams: Goodbye Axios` | Link from `fetch` & `AbortController` questions (`JS-061`–`JS-063`). |
| `/blogs/node-security-first` | `Zero-Trust Node.js: Securing the Runtime` | Link from prototype pollution & security questions (`JS-089`–`JS-091`). |
| `/blogs/node-worker-threads` | `Node.js Worker Threads: Multithreading is Easy Now` | Link from CPU offloading & main-thread performance questions (`JS-086`). |
| `/blogs/ai-coding-assistants-secure-frontend-code-csrf-xss` | `How to Use AI Coding Assistants Without Writing Insecure Frontend Code (CSRF, XSS, and Data-Fetching Pitfalls)` | Link from XSS / DOM sanitization questions (`JS-088`). |
| `/blogs/frontend-interview-prep-2026-ai-copilot-era` | `Frontend Interview Prep in 2026: What Companies Actually Ask Now That Candidates Use AI Copilots` | Link in the Hub intro for interview strategy context. |
| `/blogs/webpack-interview-questions`, `/blogs/vite-interview-questions` | Webpack / Vite Interview Questions | Cross-link from ES Modules & bundle tree-shaking questions (`JS-047`, `JS-048`). |

---

## Bank Totals & Distribution Summary

- **Total Questions:** 100 (`JS-001` – `JS-100`)
- **Part 1 — Fundamentals:** 30 (`JS-001` – `JS-030`)
- **Part 2 — Intermediate:** 35 (`JS-031` – `JS-065`)
- **Part 3 — Advanced & Real-World:** 35 (`JS-066` – `JS-100`)
- **Top 20 Most Asked (`[MOST ASKED]`):** 20 (`JS-001`, `JS-003`, `JS-004`, `JS-005`, `JS-009`, `JS-010`, `JS-014`, `JS-018`, `JS-021`, `JS-023`, `JS-031`, `JS-033`, `JS-037`, `JS-040`, `JS-047`, `JS-061`, `JS-069`, `JS-075`, `JS-088`, `JS-090`)
- **Coding Example Required (`yes`):** 86 / 100 (86%, above the 60% floor; corrected baseline 84/100 plus `JS-036` and `JS-087`)

---

## Part 1: Fundamentals (30 Questions — `JS-001` to `JS-030`)

### Scope, Hoisting & Closures (`JS-001` – `JS-007`)

1. **`JS-001`** `[MOST ASKED]`
   - **Question:** Explain the Temporal Dead Zone (TDZ) for `let` and `const`, and how it differs from `var` hoisting when accessed before declaration.
   - **Difficulty:** easy
   - **Topic Tag:** scope-hoisting
   - **What the interviewer is checking:** Whether you know `let`/`const` bindings are hoisted to block scope uninitialized until evaluation, throwing `ReferenceError` instead of returning `undefined`.
   - **A common wrong answer:** Claiming "`let` and `const` are not hoisted at all."
   - **Coding example:** yes

2. **`JS-002`**
   - **Question:** Compare function declarations, function expressions, and arrow functions with respect to hoisting and assignment before execution.
   - **Difficulty:** easy
   - **Topic Tag:** scope-hoisting
   - **What the interviewer is checking:** Distinction between hoisting the initialized function binding vs hoisting only a `var` variable initialized to `undefined` or leaving `const` in TDZ.
   - **A common wrong answer:** Saying `var fn = function() {}` throws the same `ReferenceError` as `const fn = () => {}` when called early.
   - **Coding example:** yes

3. **`JS-003`** `[MOST ASKED]`
   - **Question:** What is a closure in JavaScript, and why does an inner function retain access to outer variables after the outer function returns?
   - **Difficulty:** easy
   - **Topic Tag:** closures
   - **What the interviewer is checking:** Understanding of lexical environments (`[[Environment]]` internal slot) remaining live on the heap as long as an inner function holds a reference.
   - **A common wrong answer:** Saying "closures copy the outer variable's value at creation time" (missing that closures capture the live binding, not a snapshot).
   - **Coding example:** yes

4. **`JS-004`** `[MOST ASKED]`
   - **Question:** Why does a `for (var i = 0; i < 3; i++)` loop with `setTimeout` print `3, 3, 3`, and why does switching `var` to `let` fix it?
   - **Difficulty:** easy
   - **Topic Tag:** closures
   - **What the interviewer is checking:** Understanding single function-scoped binding vs fresh per-iteration lexical environment binding per loop iteration in ECMAScript.
   - **A common wrong answer:** Claiming `let` disables closures or executes `setTimeout` synchronously.
   - **Coding example:** yes

5. **`JS-005`** `[MOST ASKED]`
   - **Question:** Write a counter module or factory using closures that exposes `increment`, `decrement`, and `value` while preventing external mutation of the count.
   - **Difficulty:** easy
   - **Topic Tag:** closures
   - **What the interviewer is checking:** Practical encapsulation via lexical scope, returning an API object rather than exposing mutable state directly.
   - **A common wrong answer:** Attaching `count` as a property on the returned object and reading `this.count`, which allows callers to overwrite `counter.count = 999`.
   - **Coding example:** yes

6. **`JS-006`**
   - **Question:** What is lexical (static) scope vs dynamic scope, and how does variable shadowing work across nested blocks?
   - **Difficulty:** easy
   - **Topic Tag:** scope-hoisting
   - **What the interviewer is checking:** Knowing identifier lookup follows source-code nesting (`OuterEnv` chain), not runtime call stack, and inner declarations temporarily shadow outer names.
   - **A common wrong answer:** Tracing identifier resolution from the caller's scope when a helper function is invoked inside another function.
   - **Coding example:** yes

7. **`JS-007`**
   - **Question:** Explain how strict mode (`"use strict"`) changes variable creation, duplicate parameter names, `eval` scope, and silent assignment failures.
   - **Difficulty:** easy
   - **Topic Tag:** scope-hoisting
   - **What the interviewer is checking:** Knowing strict mode turns accidental globals and writes to non-writable/frozen properties into `ReferenceError`/`TypeError` instead of silent no-ops, and ESM is automatically strict.
   - **A common wrong answer:** Thinking you still have to add `"use strict"` inside ES modules or `class` bodies to get strict behavior.
   - **Coding example:** yes

### `this` & Binding (`JS-008` – `JS-012`)

8. **`JS-008`**
   - **Question:** How is `this` determined at call time for regular functions in JavaScript, and what are the four core binding rules?
   - **Difficulty:** easy
   - **Topic Tag:** this-binding
   - **What the interviewer is checking:** Ability to rank default/global (`undefined` in strict mode), implicit object method, explicit (`call`/`apply`/`bind`), and `new` binding cleanly.
   - **A common wrong answer:** Believing `this` refers to the function object itself or its lexical enclosing object literal.
   - **Coding example:** yes

9. **`JS-009`** `[MOST ASKED]`
   - **Question:** Why do arrow functions behave differently with `this`, `arguments`, and `new`, and when should you avoid using them as object methods or prototypes?
   - **Difficulty:** easy
   - **Topic Tag:** this-binding
   - **What the interviewer is checking:** Understanding lexical `this`/`arguments` capture from the enclosing scope and that arrow functions lack `[[Construct]]`.
   - **A common wrong answer:** Saying arrow functions always bind `this` to the object literal they are written inside.
   - **Coding example:** yes

10. **`JS-010`** `[MOST ASKED]`
    - **Question:** Compare `call`, `apply`, and `bind`, including partial application with `bind` and what happens if you chain `.bind(obj1).bind(obj2)`.
    - **Difficulty:** easy
    - **Topic Tag:** this-binding
    - **What the interviewer is checking:** Knowing `call`/`apply` invoke immediately whereas `bind` returns a bound function whose `this` cannot be overridden by a subsequent `bind` or `call` (only `new` overrides `bind`).
    - **A common wrong answer:** Expecting the second `.bind(obj2)` call to rebind `this` to `obj2`.
    - **Coding example:** yes

11. **`JS-011`**
    - **Question:** Why does passing `user.greet` as a callback (`setTimeout(user.greet, 0)` or `const fn = user.greet; fn()`) lose its `this` context, and what are the idiomatic ways to fix it?
    - **Difficulty:** easy
    - **Topic Tag:** this-binding
    - **What the interviewer is checking:** Recognizing implicit-binding loss when detaching a method reference, and fixing via arrow wrapper, `.bind()`, or class arrow field tradeoffs.
    - **A common wrong answer:** Claiming JavaScript passes the receiver along with the function reference automatically.
    - **Coding example:** yes

12. **`JS-012`**
    - **Question:** In strict mode vs sloppy mode, what does `this` evaluate to in a standalone function call and inside a browser event listener callback?
    - **Difficulty:** easy
    - **Topic Tag:** this-binding
    - **What the interviewer is checking:** Knowing standalone strict calls set `this` to `undefined` (not `window`/`globalThis`), while DOM `addEventListener` binds `this` to `currentTarget` on non-arrow handlers.
    - **A common wrong answer:** Stating `this` is always `window` in any top-level or standalone function call.
    - **Coding example:** yes
    - **Compatibility:** DOM `addEventListener` behavior applies to Web Browsers; Node.js standalone strict behavior reflects Node ES modules / `"use strict"` scripts (verified 2026-12-28).

### Prototypes & Classes (`JS-013` – `JS-017`)

13. **`JS-013`**
    - **Question:** Explain the prototype chain (`[[Prototype]]`, `Object.getPrototypeOf`, and `.prototype` on constructors) and how property lookup walks it.
    - **Difficulty:** medium
    - **Topic Tag:** prototypes-classes
    - **What the interviewer is checking:** Clear separation between a constructor's `.prototype` property and an instance's internal `[[Prototype]]` link ending at `null`.
    - **A common wrong answer:** Confusing `fn.prototype` with `Object.getPrototypeOf(fn)` (`Function.prototype`).
    - **Coding example:** yes

14. **`JS-014`** `[MOST ASKED]`
    - **Question:** How does ES2015 `class` syntax work under the hood with JavaScript prototypes, and what rules differ from plain constructor functions (TDZ, `new` requirement, enumerability)?
    - **Difficulty:** medium
    - **Topic Tag:** prototypes-classes
    - **What the interviewer is checking:** Knowing `class` is not mere "identical sugar": class declarations stay in TDZ, methods are non-enumerable, bodies run in strict mode, and calling without `new` throws `TypeError`.
    - **A common wrong answer:** Saying "`class` creates true classical inheritance or is 100% identical to `function Foo() {}`."
    - **Coding example:** yes

15. **`JS-015`**
    - **Question:** What exact four steps occur when calling a constructor function with `new`, and what happens if the constructor explicitly returns a primitive vs an object?
    - **Difficulty:** medium
    - **Topic Tag:** prototypes-classes
    - **What the interviewer is checking:** Spec behavior: create object linked to `Ctor.prototype`, bind `this`, run constructor, return the explicit object if non-null object/function else return `this`.
    - **A common wrong answer:** Claiming `return 42` inside a constructor makes `new Foo()` evaluate to `42`.
    - **Coding example:** yes

16. **`JS-016`**
    - **Question:** How do `#private` fields and methods in ES2022 classes differ from TypeScript `private` or underscore conventions (`_count`) at runtime?
    - **Difficulty:** easy
    - **Topic Tag:** prototypes-classes
    - **What the interviewer is checking:** Knowing `#field` enforces hard runtime privacy (syntax/TypeError outside class, invisible to `Object.keys` and `Proxy` forwarding caveats), whereas TS `private` disappears after compilation.
    - **A common wrong answer:** Thinking `#private` is just a naming convention or compiles into a `WeakMap` automatically in native engines.
    - **Coding example:** yes
    - **Compatibility:** ES2022 (`#` private elements) — Node >= 14.6.0; Chrome 84+, Edge 84+, Firefox 90+, Safari 14.1+ (verified 2026-12-28 via MDN).

17. **`JS-017`**
    - **Question:** Why is `Object.hasOwn(obj, key)` preferred over `key in obj` and `obj.hasOwnProperty(key)`?
    - **Difficulty:** easy
    - **Topic Tag:** prototypes-classes
    - **What the interviewer is checking:** Awareness of prototype-chain false positives with `in`, and crashes on `Object.create(null)` or shadowed `hasOwnProperty` keys fixed by `Object.hasOwn`.
    - **A common wrong answer:** Assuming `obj.hasOwnProperty(key)` works safely on every object including parsed JSON payloads or null-prototype maps.
    - **Coding example:** yes
    - **Compatibility:** ES2022 (`Object.hasOwn`) — Node >= 16.9.0; Chrome 93+, Edge 93+, Firefox 92+, Safari 15.4+ (verified 2026-12-28 via MDN / CanIUse).

### Equality, Coercion & Data Types (`JS-018` – `JS-022`)

18. **`JS-018`** `[MOST ASKED]`
    - **Question:** Compare `==`, `===`, and `Object.is()`, specifically calling out `NaN`, `+0` vs `-0`, and object reference equality.
    - **Difficulty:** easy
    - **Topic Tag:** equality-coercion
    - **What the interviewer is checking:** Knowing `===` rejects cross-type coercion but treats `NaN !== NaN` and `+0 === -0`, while `Object.is` handles `NaN` equality and `-0` distinction.
    - **A common wrong answer:** Saying `Object.is` does deep structural comparison on objects or works identically to `===`.
    - **Coding example:** yes

19. **`JS-019`**
    - **Question:** Explain JavaScript's primitive vs reference types, `typeof` quirks (`null`, arrays, functions, `NaN`), and why `Array.isArray` is used.
    - **Difficulty:** easy
    - **Topic Tag:** equality-coercion
    - **What the interviewer is checking:** All 7 primitives (`string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`), `typeof null === "object"`, and `Array.isArray` across realms vs `instanceof Array`.
    - **A common wrong answer:** Claiming `typeof [] === "array"` or relying solely on `arr instanceof Array` across iframes/realms.
    - **Coding example:** yes

20. **`JS-020`**
    - **Question:** How does JavaScript coerce objects to primitives (`Symbol.toPrimitive`, `valueOf`, `toString`) during `+` concatenation, numeric comparison, and template strings?
    - **Difficulty:** medium
    - **Topic Tag:** equality-coercion
    - **What the interviewer is checking:** Understanding ECMAScript `ToPrimitive` hints (`"default"`, `"number"`, `"string"`) rather than memorizing obscure WAT trivia.
    - **A common wrong answer:** Believing JS always calls `toString()` first in every coercion context.
    - **Coding example:** yes

21. **`JS-021`** `[MOST ASKED]`
    - **Question:** Explain shallow immutability with `const` and `Object.freeze()` vs deep immutability, and why mutating nested properties still succeeds.
    - **Difficulty:** easy
    - **Topic Tag:** immutability
    - **What the interviewer is checking:** Understanding `const` locks the binding (not the heap object) and `Object.freeze` only makes own direct properties non-writable/non-configurable.
    - **A common wrong answer:** Thinking `Object.freeze(state)` recursively freezes nested arrays and sub-objects.
    - **Coding example:** yes

22. **`JS-022`**
    - **Question:** What are the falsy values in JavaScript, and when should you use nullish coalescing (`??`) instead of logical OR (`||`)?
    - **Difficulty:** easy
    - **Topic Tag:** equality-coercion
    - **What the interviewer is checking:** Knowing `0`, `""`, and `false` are valid config values accidentally overwritten by `||`, whereas `??` only falls back on `null` or `undefined`.
    - **A common wrong answer:** Treating `"0"` or `[]` or `{}` as falsy, or forgetting `??` cannot mix unparenthesized with `&&`/`||`.
    - **Coding example:** no

### Arrays, Objects & Iteration Basics (`JS-023` – `JS-027`)

23. **`JS-023`** `[MOST ASKED]`
    - **Question:** Compare mutating array methods (`sort`, `splice`, `reverse`, `push`) with their ES2023 immutable counterparts (`toSorted`, `toSpliced`, `toReversed`, `with`) and `slice`.
    - **Difficulty:** easy
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** Avoiding shared-state mutation bugs in React/Redux/module caches and knowing `Array.prototype.sort()` defaults to UTF-16 code-unit lexicographic sorting without a comparator.
    - **A common wrong answer:** Calling `[10, 2, 1].sort()` expecting `[1, 2, 10]`, or spreading state after calling `.sort()` which still mutated the original array.
    - **Coding example:** yes
    - **Compatibility:** ES2023 (Change Array by Copy: `toSorted`, `toSpliced`, `toReversed`, `with`) — Node >= 20.0.0; Chrome 110+, Edge 110+, Firefox 115+, Safari 16.0+ (verified 2026-12-28 via MDN / CanIUse).

24. **`JS-024`**
    - **Question:** Compare `map`, `filter`, `flatMap`, and `reduce`: when does `flatMap` simplify a `map + filter` chain, and what happens to `reduce` on an empty array without an initial value?
    - **Difficulty:** easy
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** Knowing `reduce([])` without an `initialValue` throws `TypeError`, and `flatMap` maps + flattens one level cleanly without extra allocations.
    - **A common wrong answer:** Expecting `[].reduce((a, b) => a + b)` to return `undefined` or `0` instead of throwing.
    - **Coding example:** yes

25. **`JS-025`**
    - **Question:** How does `Object.groupBy()` compare to reducing an array into a plain object `{}`—including its `null`-prototype return value and property collision safety?
    - **Difficulty:** medium
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** Knowledge of modern ES2024 `Object.groupBy` (vs `Map.groupBy`), avoiding `__proto__` / `constructor` key collisions.
    - **A common wrong answer:** Assuming `Object.groupBy` returns an object inheriting from `Object.prototype` with `.hasOwnProperty`, or silently fails on keys like `"toString"`.
    - **Coding example:** yes
    - **Compatibility:** ES2024 (`Object.groupBy`, `Map.groupBy`) — Node >= 21.0.0 (not present in Node 20.0.x); Chrome 117+, Edge 117+, Firefox 119+, Safari 17.4+ (verified 2026-12-28 via MDN / CanIUse).

26. **`JS-026`**
    - **Question:** Compare `Map` vs plain `Object` (`{}`) and `Set` vs deduplicating an array: when does each data structure win in real code?
    - **Difficulty:** easy
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** `Map` preserves non-string keys, `O(1)` `.size`, no prototype-key collision, and frequent add/delete ergonomics; `Set` gives `O(1)` average lookup (`SameValueZero` equality) vs `O(n)` `includes`.
    - **A common wrong answer:** Claiming `Object` preserves all key types or is always faster for dynamic caches with frequent deletions.
    - **Coding example:** yes

27. **`JS-027`**
    - **Question:** Compare `for...in`, `for...of`, and `Object.keys()` / `Object.entries()`, including how prototype properties and Symbol keys behave in each.
    - **Difficulty:** easy
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** `for...in` walks enumerable string keys up the prototype chain (unsafe for arrays), `for...of` consumes `[Symbol.iterator]`, and `Object.keys` inspects own enumerable string keys only.
    - **A common wrong answer:** Using `for...of` directly on a plain `{ a: 1 }` object or expecting `for...in` to visit `Symbol` keys.
    - **Coding example:** no

### Core Error Handling & Basics (`JS-028` – `JS-030`)

28. **`JS-028`**
    - **Question:** How do `try / catch / finally` interact with `return` statements inside `try` or `catch`, and when should `Error.cause` be used when wrapping errors?
    - **Difficulty:** medium
    - **Topic Tag:** error-handling
    - **What the interviewer is checking:** Knowing `finally` executes even after `return` (and a `return`/`throw` in `finally` overrides earlier completions), plus preserving stack traces with `new Error('...', { cause: err })`.
    - **A common wrong answer:** Thinking `return` inside `try` skips the `finally` block, or overwriting original errors without preserving `.cause`.
    - **Coding example:** yes
    - **Compatibility:** ES2022 (`Error.cause`) — Node >= 16.9.0; Chrome 93+, Edge 93+, Firefox 91+, Safari 15.0+ (verified 2026-12-28 via MDN).

29. **`JS-029`**
    - **Question:** Compare object cloning approaches (`{ ...obj }`, `Object.assign`, `JSON.parse(JSON.stringify(x))`, and `structuredClone`) and name data types each fails on.
    - **Difficulty:** easy
    - **Topic Tag:** structuredClone
    - **What the interviewer is checking:** Recognizing shallow spread pitfalls, `JSON` loss of `Date`/`Map`/`Set`/`undefined`/cycles, and `structuredClone` throwing `DataCloneError` on functions, DOM nodes, and Symbols.
    - **A common wrong answer:** Claiming `structuredClone` can clone class methods, closures, or functions, or that `{ ...obj }` deep-clones nested objects.
    - **Coding example:** yes
    - **Compatibility:** HTML `structuredClone` — Node >= 17.0.0; Chrome 98+, Edge 98+, Firefox 94+, Safari 15.4+ (missing in legacy Node < 17 or older Jest `jsdom` environments unless polyfilled; verified 2026-12-28 via MDN / CanIUse).

30. **`JS-030`**
    - **Question:** What happens with optional chaining (`?.`) on function calls, bracket access, and short-circuiting—and what does `obj?.foo()` throw if `obj.foo` exists but is not callable?
    - **Difficulty:** easy
    - **Topic Tag:** equality-coercion
    - **What the interviewer is checking:** Short-circuit only catches `null`/`undefined` on the left of `?.`; `obj?.foo?.()` guards both `obj` and `foo` whereas `obj?.foo()` throws `TypeError` when `foo` is e.g. a number.
    - **A common wrong answer:** Thinking `obj?.foo()` safely returns `undefined` even if `obj.foo` is non-function truthy or string.
    - **Coding example:** no

---

## Part 2: Intermediate (35 Questions — `JS-031` to `JS-065`)

### Event Loop, Tasks & Microtasks (`JS-031` – `JS-035`)

31. **`JS-031`** `[MOST ASKED]`
    - **Question:** Explain how the call stack, Web/Node APIs, task (macrotask) queue, and microtask queue schedule code, and predict the exact output order of `sync`, `setTimeout(..., 0)`, `Promise.resolve().then(...)`, and `queueMicrotask(...)`.
    - **Difficulty:** medium
    - **Topic Tag:** event-loop
    - **What the interviewer is checking:** Knowing the runtime drains the entire microtask queue after the call stack empties before taking the next single macrotask or painting a frame.
    - **A common wrong answer:** Thinking `setTimeout(fn, 0)` runs immediately after synchronous code or alternates one-for-one with `.then()` callbacks.
    - **Coding example:** yes

32. **`JS-032`**
    - **Question:** What is microtask starvation, how can recursive `Promise.then()` / `queueMicrotask` freeze browser rendering or Node I/O, and how do you break up heavy loops safely?
    - **Difficulty:** medium
    - **Topic Tag:** event-loop
    - **What the interviewer is checking:** Understanding that microtasks queued by microtasks execute in the same checkpoint before any macrotask/UI paint, requiring yielding via macrotasks (`setTimeout` / `MessageChannel` / `scheduler.yield()`).
    - **A common wrong answer:** Trying to yield to the browser renderer by calling `await Promise.resolve()` inside a tight loop.
    - **Coding example:** yes
    - **Compatibility:** `queueMicrotask` is universal (Node >= 11.0.0; Chrome 71+, Firefox 69+, Safari 12.1+). `scheduler.yield()` is non-universal Web API (Chromium 129+, Firefox 142+, not supported in Safari or Node.js; use feature detection with `setTimeout(resolve, 0)` fallback; verified 2026-12-28 via MDN / CanIUse).

33. **`JS-033`** `[MOST ASKED]`
    - **Question:** Trace the exact execution order across an `async` function: what runs synchronously before the first `await`, what happens at `await expr`, and why do two `await` lines interleave across concurrent calls?
    - **Difficulty:** medium
    - **Topic Tag:** event-loop
    - **What the interviewer is checking:** Knowing code before the first `await` executes synchronously, `await` suspends the `async` function and schedules the continuation as a microtask.
    - **A common wrong answer:** Assuming calling an `async` function immediately defers its very first line to the microtask queue.
    - **Coding example:** yes

34. **`JS-034`**
    - **Question:** In Node.js, how do `process.nextTick`, `queueMicrotask` / `Promise.then`, `setTimeout(..., 0)`, and `setImmediate` compare in scheduling order?
    - **Difficulty:** hard
    - **Topic Tag:** event-loop
    - **What the interviewer is checking:** Knowing `nextTick` runs before the Promise microtask queue in Node.js (and `setImmediate` vs `setTimeout(0)` is deterministic inside I/O callbacks, non-deterministic at top-level main module).
    - **A common wrong answer:** Treating `setImmediate` as faster than `queueMicrotask` or claiming `setTimeout(0)` always beats `setImmediate`.
    - **Coding example:** yes
    - **Compatibility:** Node.js-specific APIs (`process.nextTick` and `setImmediate` do not exist in standard browsers; verified 2026-12-28 via Node.js docs).

35. **`JS-035`**
    - **Question:** Compare `requestAnimationFrame` scheduling against `setTimeout` and microtasks in browsers—when does `rAF` run relative to style/layout/paint?
    - **Difficulty:** medium
    - **Topic Tag:** event-loop
    - **What the interviewer is checking:** Understanding `rAF` runs before the browser paint phase once per vsync (~60/120Hz), avoiding dropped frames or wasted intermediate DOM writes.
    - **A common wrong answer:** Thinking `requestAnimationFrame` runs on a background thread or fires fixed every 16ms even in background tabs.
    - **Coding example:** no
    - **Compatibility:** Browser-only Web API (HTML Living Standard rendering loop; not available in Node.js; verified 2026-12-28 via MDN).

### Promises & `async`/`await` Error Handling (`JS-037` – `JS-045`)

37. **`JS-037`** `[MOST ASKED]`
    - **Question:** Compare `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`, including short-circuit rejection behavior and `AggregateError`.
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Choosing the right combinator in production: fail-fast (`all`), keep all outcomes (`allSettled`), first settlement (`race`, including rejections), first fulfillment (`any`, `AggregateError` if all reject).
    - **A common wrong answer:** Confusing `Promise.race` with `Promise.any`, or expecting `Promise.all` to cancel the remaining in-flight fetches when one rejects.
    - **Coding example:** yes

38. **`JS-038`**
    - **Question:** Why does `try { return asyncFn(); } catch (e) {}` miss rejections from `asyncFn`, whereas `return await asyncFn()` catches them—and how does V8 handle async stack traces?
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Understanding that returning an un-awaited Promise hands the rejection directly to the caller, bypassing the local `try/catch` (and modern V8 retains zero-cost async stack frames with `return await`).
    - **A common wrong answer:** Claiming "`return await` inside `try/catch` is always redundant."
    - **Coding example:** yes
    - **Compatibility:** `return await` catching behavior is universal ECMAScript; zero-cost async stack frame retention is **V8-specific** (Chrome / Node.js V8 engine implementation detail).

39. **`JS-039`**
    - **Question:** Why is sequential `await` inside a `for...of` loop slow for independent requests, why does `array.forEach(async ...)` hide errors/finish too early, and how do you handle concurrency limits cleanly?
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Knowing `forEach` ignores returned Promises, sequential `await` serializes network latency, and batching/worker-pool queues bound concurrency (`Promise.all` on N workers).
    - **A common wrong answer:** Writing `await items.forEach(async (item) => save(item))` expecting all items to finish before the next line.
    - **Coding example:** yes

40. **`JS-040`** `[MOST ASKED]`
    - **Question:** Implement a `withConcurrencyLimit(tasks, limit)` helper or simple async pool that runs at most `limit` async tasks at once and preserves result order.
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Clean worker-loop async control flow without external libraries, preserving index order and propagating/isolating errors properly.
    - **A common wrong answer:** Processing sequential chunks (`Promise.all` per batch of `limit`), which waits for the slowest task in a chunk before starting the next chunk.
    - **Coding example:** yes

41. **`JS-041`**
    - **Question:** How does `Promise.withResolvers()` work, and why should you still be cautious about turning callbacks into manual deferred Promises?
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Knowledge of ES2024 `Promise.withResolvers()` ergonomics, and avoiding memory/hang leaks when neither `resolve` nor `reject` is guaranteed to run.
    - **A common wrong answer:** Wrapping an existing Promise-returning function inside `new Promise(...)` unnecessarily (the Promise constructor antipattern).
    - **Coding example:** yes
    - **Compatibility:** ES2024 (`Promise.withResolvers`) — Node >= 22.0.0 (backported to late Node 20.x); Chrome 119+, Edge 119+, Firefox 121+, Safari 17.4+ (verified 2026-12-28 via MDN).

42. **`JS-042`**
    - **Question:** Compare `.then(onSuccess, onError)` vs `.then(onSuccess).catch(onError)` when `onSuccess` itself throws an error.
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Recognizing the second argument of `.then(ok, err)` only catches upstream rejections—errors thrown inside `ok` skip `err` and require downstream `.catch()`.
    - **A common wrong answer:** Thinking `.then(ok, err)` is completely identical to `.then(ok).catch(err)`.
    - **Coding example:** yes

43. **`JS-043`**
    - **Question:** What happens to an unhandled Promise rejection in browsers (`unhandledrejection`) vs modern Node.js, and why does attaching `.catch()` inside a `setTimeout` still trigger unhandled rejection warnings?
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Knowing rejection handlers must be attached within the current turn/microtask checkpoint before host tracking triggers (Node crashes by default on unhandled rejections).
    - **A common wrong answer:** Thinking Node.js silently ignores unhandled Promise rejections or that catching it 100ms later prevents the crash/warning.
    - **Coding example:** no
    - **Compatibility:** Runtime-specific: Node.js >= 15.0.0 exits on unhandled rejections by default (`--unhandled-rejections=throw`), whereas browsers dispatch `unhandledrejection` without terminating the page script (verified 2026-12-28 via Node.js docs / MDN).

44. **`JS-044`**
    - **Question:** Write a `retryWithBackoff(fn, { retries, baseDelayMs, signal })` utility that retries transient failures, honors `AbortSignal`, and skips retrying non-retryable errors.
    - **Difficulty:** medium
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Clean error classification (e.g. 4xx vs 5xx/network), exponential delay + jitter, and cancelling pending sleep timers immediately if `signal` aborts.
    - **A common wrong answer:** Retrying blindly in a `while` loop without checking abort status or distinguishing 400 validation errors from network timeouts.
    - **Coding example:** yes

45. **`JS-045`**
    - **Question:** What happens when a `Promise` executor runs (`new Promise((resolve, reject) => ...)`)—is the executor synchronous or asynchronous, and what happens if you call `resolve()` twice?
    - **Difficulty:** easy
    - **Topic Tag:** promises-async
    - **What the interviewer is checking:** Knowing executors run synchronously upon construction, state transitions are one-way/immutable once settled, and extra `resolve`/`reject` calls are no-ops.
    - **A common wrong answer:** Expecting `new Promise(...)` to defer its executor body until `.then()` is attached.
    - **Coding example:** no

### Modules: ESM vs CommonJS (`JS-046` – `JS-051`)

46. **`JS-046`**
    - **Question:** Compare ES Modules (`import`/`export`) and CommonJS (`require`/`module.exports`) across static analysis, synchronous vs async loading, and tree-shaking.
    - **Difficulty:** medium
    - **Topic Tag:** modules
    - **What the interviewer is checking:** Understanding static ESM module graphs enabling bundler tree-shaking vs dynamic runtime `require()`, plus strict mode by default in ESM.
    - **A common wrong answer:** Saying ESM and CJS are purely syntax differences compiled down identically at runtime.
    - **Coding example:** no

47. **`JS-047`** `[MOST ASKED]`
    - **Question:** Explain live bindings in ES Modules vs copied values in CommonJS, and demonstrate what happens when an exported `let count` is incremented inside its source module.
    - **Difficulty:** medium
    - **Topic Tag:** modules
    - **What the interviewer is checking:** Understanding ESM imports hold read-only live views of the exporter's binding (`count` updates are seen by importers), whereas `const { count } = require(...)` copies a primitive snapshot.
    - **A common wrong answer:** Assuming `import { count } from './counter.js'` freezes `count` at its initial exported value of `0`.
    - **Coding example:** yes

48. **`JS-048`**
    - **Question:** How do circular dependencies behave in ES Modules vs CommonJS, and what causes a `ReferenceError` (TDZ) vs seeing a partially populated `exports` object?
    - **Difficulty:** hard
    - **Topic Tag:** modules
    - **What the interviewer is checking:** Tracing module graph evaluation order: CJS returns the incomplete `exports` object mid-execution; ESM creates uninitialized bindings that throw TDZ `ReferenceError` if accessed synchronously at top level before evaluation completes.
    - **A common wrong answer:** Thinking JavaScript automatically forbids circular imports with a syntax/parse error.
    - **Coding example:** yes

49. **`JS-049`**
    - **Question:** When should you use dynamic `import()` vs static `import`, and how does top-level `await` affect downstream importers in a module graph?
    - **Difficulty:** medium
    - **Topic Tag:** modules
    - **What the interviewer is checking:** Knowing `import(specifier)` returns a Promise for code-splitting/conditional loading, and top-level `await` delays execution of dependent parent modules (and can risk circular deadlocks).
    - **A common wrong answer:** Treating top-level `await` as isolated to the file without delaying sibling/parent graph initialization.
    - **Coding example:** yes

50. **`JS-050`**
    - **Question:** Why is `import * as ns` (namespace import) combined with `export default` vs named exports tricky for tree-shaking and interop between ESM and CJS in Node.js?
    - **Difficulty:** medium
    - **Topic Tag:** modules
    - **What the interviewer is checking:** Practical awareness of named exports aiding static dead-code elimination, CJS `module.exports` mapping to `default` import in Node, and `package.json` `"exports"`/`"type": "module"`.
    - **A common wrong answer:** Expecting `import { foo } from 'cjs-pkg'` to always work regardless of how `'cjs-pkg'` defines `module.exports`.
    - **Coding example:** no

51. **`JS-051`**
    - **Question:** Explain `package.json` `"exports"` conditional exports (`import`, `require`, `default`, `types`) and why deep-importing unexported internal files fails under Node ESM.
    - **Difficulty:** medium
    - **Topic Tag:** modules
    - **What the interviewer is checking:** Understanding package encapsulation via `"exports"`, avoiding brittle internal path imports, and dual-package hazards (two module instances in memory).
    - **A common wrong answer:** Confusing `"main"`/`"module"` with `"exports"` or believing `"exports"` only affects TypeScript types.
    - **Coding example:** no

### Prototypes & Classes (Part 2 — Descriptors & Binding: `JS-036`, `JS-052`)

36. **`JS-036`**
    - **Question:** Implement `Function.prototype.bind` (polyfill), including partial application and behaviour with `new`.
    - **Difficulty:** hard
    - **Topic Tag:** prototypes-classes
    - **What the interviewer is checking:** Merging preset arguments with call-time arguments, detecting constructor invocation (`this instanceof boundFn`), inheriting `fn.prototype` safely (`Object.create(fn.prototype)`), and handling non-function receivers.
    - **A common wrong answer:** Writing `fn.apply(context, [...presetArgs, ...callArgs])` blindly, which breaks `new BoundCtor()` by forcing `this` back to `context` instead of the constructed instance.
    - **Coding example:** yes

52. **`JS-052`**
    - **Question:** Explain `Object.defineProperty` descriptors (`writable`, `enumerable`, `configurable`) vs `Object.seal` and `Object.freeze`, and what errors occur on invalid writes in strict mode.
    - **Difficulty:** medium
    - **Topic Tag:** prototypes-classes
    - **What the interviewer is checking:** Knowing `seal` prevents adding/deleting (`configurable: false`) while allowing value updates if `writable: true`; `freeze` locks values too; strict mode throws `TypeError` on violations.
    - **A common wrong answer:** Thinking `Object.seal()` prevents updating existing property values.
    - **Coding example:** yes

### Arrays, Functional Patterns & Utilities (`JS-053` – `JS-055`)

53. **`JS-053`**
    - **Question:** How do Symbols (`Symbol()`, `Symbol.for()`, well-known symbols like `Symbol.iterator` and `Symbol.toStringTag`) differ from string keys when serializing or iterating objects?
    - **Difficulty:** medium
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** Knowing Symbols are skipped by `for...in`, `Object.keys`, and `JSON.stringify`, `Symbol()` creates globally unique keys, whereas `Symbol.for()` shares a global registry.
    - **A common wrong answer:** Claiming `Symbol('id') === Symbol('id')` or expecting `JSON.stringify` to include Symbol-keyed fields.
    - **Coding example:** yes

54. **`JS-054`**
    - **Question:** How do rest (`...args`) and spread (`...arr`, `...obj`) operators behave differently from the legacy `arguments` object inside functions?
    - **Difficulty:** easy
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** Knowing `...args` produces a real `Array` (including inside arrow functions), whereas `arguments` is an array-like object absent in arrow functions.
    - **A common wrong answer:** Trying to call `.map()` directly on `arguments` or reading `arguments` inside an arrow function.
    - **Coding example:** no

55. **`JS-055`**
    - **Question:** Explain JavaScript numeric precision (`Number.MAX_SAFE_INTEGER`, `0.1 + 0.2 !== 0.3`) and when to use integer minor units or `BigInt` instead of `Number`.
    - **Difficulty:** easy
    - **Topic Tag:** equality-coercion
    - **What the interviewer is checking:** Understanding IEEE-754 double-precision representation (`2^53 - 1` safe int ceiling), `BigInt` for 64-bit IDs/crypto (and not mixing `BigInt` with `Number` or `JSON.stringify`), and integer cents for money.
    - **A common wrong answer:** Fixing currency rounding by calling `.toFixed(2)` everywhere and parsing back to floats, or passing `BigInt` straight to `JSON.stringify`.
    - **Coding example:** yes

### Iterators, Generators & Async Iteration (`JS-056` – `JS-060`)

56. **`JS-056`**
    - **Question:** Explain the Iterator and Iterable protocols (`[Symbol.iterator]()`, `.next()` returning `{ value, done }`) and make a custom paginated range iterable with `for...of` and spread.
    - **Difficulty:** medium
    - **Topic Tag:** iterators-generators
    - **What the interviewer is checking:** Ability to implement lazy iteration cleanly without materializing large arrays up front, and knowing iterators are exhausted on one pass unless `[Symbol.iterator]` creates a fresh cursor.
    - **A common wrong answer:** Returning an array directly from `[Symbol.iterator]()` instead of an object with `.next()`.
    - **Coding example:** yes

57. **`JS-057`**
    - **Question:** Compare iterator methods / generator laziness (`function*`, `yield`, `yield*`) with `.map().filter()` chaining on large sequences—when do ES2025 Iterator Helpers (`Iterator.from`) help?
    - **Difficulty:** medium
    - **Topic Tag:** iterators-generators
    - **What the interviewer is checking:** Knowing arrays allocate intermediate arrays at each `.map`/`.filter` step, whereas generators and `Iterator.prototype.take/map/filter` pull lazily one item at a time.
    - **A common wrong answer:** Assuming `arr.map(...).filter(...)` automatically short-circuits after `.slice(0, 5)`.
    - **Coding example:** yes
    - **Compatibility:** ES2025 Iterator Helpers (`Iterator.from`, `.take`, `.map`, `.filter`) — Node >= 22.0.0; Chrome 122+, Edge 122+, Firefox 131+, Safari 18.4+ (verified 2026-12-28 via MDN / CanIUse).

58. **`JS-058`**
    - **Question:** What does passing an argument into `gen.next(val)` or calling `gen.return()` / `gen.throw()` do inside a generator function, and why is the first `.next(arg)` value ignored?
    - **Difficulty:** hard
    - **Topic Tag:** iterators-generators
    - **What the interviewer is checking:** Understanding two-way generator communication: the first `.next()` advances to the first `yield`; subsequent `.next(val)` becomes the result of the suspended `yield` expression; `.return()` triggers `finally` cleanup.
    - **A common wrong answer:** Expecting the argument to the very first `gen.next(x)` call to be received inside the generator body.
    - **Coding example:** yes

59. **`JS-059`**
    - **Question:** Write an async generator (`async function*`) using `[Symbol.asyncIterator]` and `for await...of` to paginate cursor-based API results lazily until `nextCursor` is `null`.
    - **Difficulty:** medium
    - **Topic Tag:** iterators-generators
    - **What the interviewer is checking:** Practical use of async generators for bounded memory streaming/pagination and handling early `break` (which invokes `finally` cleanup in the generator).
    - **A common wrong answer:** Fetching every page into an array before returning an iterator, losing backpressure and early-exit cancellation benefits.
    - **Coding example:** yes

60. **`JS-060`**
    - **Question:** What happens when you `break` or `throw` early inside `for...of` or `for await...of` over a generator holding a file handle or timer, and how should cleanup be structured?
    - **Difficulty:** medium
    - **Topic Tag:** iterators-generators
    - **What the interviewer is checking:** Knowing `for...of` calls `.return()` on abnormal/early exit so a `try { while (...) yield ... } finally { cleanup() }` block inside the generator guarantees resource release.
    - **A common wrong answer:** Putting cleanup code *after* the `while` loop without `try/finally`, which never runs if the consumer `break`s early.
    - **Coding example:** yes

### Fetch, `AbortController`, `Intl` & Testing Basics (`JS-061` – `JS-065`)

61. **`JS-061`** `[MOST ASKED]`
    - **Question:** Why doesn't `fetch()` reject on HTTP `404` or `500` responses, how do you safely read error bodies and guard `res.ok`, and how do you cancel or time out a request with `AbortController` / `AbortSignal.timeout()`?
    - **Difficulty:** medium
    - **Topic Tag:** fetch-abort
    - **What the interviewer is checking:** Handling `response.ok` explicitly, knowing `fetch` only rejects on network/CORS/abort failures, passing `signal` into `fetch`, and avoiding `AbortError` leaks in UI effects.
    - **A common wrong answer:** Assuming `.catch()` automatically handles HTTP `400`/`500` server errors from `fetch()`.
    - **Coding example:** yes
    - **Compatibility:** `globalThis.fetch` unflagged in Node >= 18.0.0 (Chrome 42+, Firefox 39+, Safari 10.1+); `AbortSignal.timeout()` requires Node >= 17.3.0 / 16.14.0; Chrome 103+, Edge 103+, Firefox 100+, Safari 16.0+ (verified 2026-12-28 via MDN / Node.js docs).

62. **`JS-062`**
    - **Question:** How do you race two cancellation sources (user navigation abort AND a 5-second timeout) with `AbortSignal.any([controller.signal, AbortSignal.timeout(5000)])`?
    - **Difficulty:** medium
    - **Topic Tag:** fetch-abort
    - **What the interviewer is checking:** Composing multiple abort signals cleanly, inspecting `signal.reason`, and avoiding manual `setTimeout` cleanup bugs.
    - **A common wrong answer:** Passing two separate `signal` properties or forgetting to clean up a manual `setTimeout` when the request completes first.
    - **Coding example:** yes
    - **Compatibility:** `AbortSignal.any()` — Node >= 20.0.0; Chrome 116+, Edge 116+, Firefox 124+, Safari 17.4+ (verified 2026-12-28 via MDN / CanIUse).

63. **`JS-063`**
    - **Question:** How do you stream and incrementally parse or read a large `fetch` response body (`response.body.getReader()` / `TextDecoderStream`) without buffering the whole payload in memory?
    - **Difficulty:** medium
    - **Topic Tag:** fetch-abort
    - **What the interviewer is checking:** Working with WHATWG `ReadableStream` (`getReader()` or `for await...of` on streams), decoding UTF-8 chunks safely with `{ stream: true }` to avoid splitting multi-byte characters.
    - **A common wrong answer:** Decoding each `Uint8Array` chunk with `new TextDecoder().decode(chunk)` without `{ stream: true }`, which corrupts split multi-byte characters across chunk boundaries.
    - **Coding example:** yes
    - **Compatibility:** `TextDecoderStream` — Node >= 16.0.0; Chrome 71+, Edge 79+, Firefox 105+, Safari 14.5+ (verified 2026-12-28 via MDN).

64. **`JS-064`**
    - **Question:** How do `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.Collator`, and `Intl.RelativeTimeFormat` prevent locale bugs compared to manual `.toFixed()`, string `.sort()`, and regex formatting?
    - **Difficulty:** easy
    - **Topic Tag:** intl
    - **What the interviewer is checking:** Awareness of built-in zero-bundle-cost `Intl` APIs for currencies, IANA timezone conversions, natural numeric sorting (`numeric: true` in `Collator`), and reusing formatter instances for performance.
    - **A common wrong answer:** Constructing a `new Intl.DateTimeFormat(...)` inside every table cell render or sorting filenames with plain `.localeCompare()` inside a hot loop without reusing `Intl.Collator`.
    - **Coding example:** yes

65. **`JS-065`**
    - **Question:** How do you unit-test time-dependent, network-dependent, or module-stateful JavaScript functions cleanly (fake timers, dependency injection / `fetch` stubs, restoring spies)?
    - **Difficulty:** medium
    - **Topic Tag:** testing-basics
    - **What the interviewer is checking:** Practical testing discipline: injecting clocks/`fetch` or using fake timers (`advanceTimersByTime`), asserting no leaked timers/globals between tests (`afterEach` restore), and avoiding brittle sleep-based tests.
    - **A common wrong answer:** Writing `await new Promise(r => setTimeout(r, 500))` real wall-clock waits inside unit tests for debounce/throttle verification.
    - **Coding example:** yes

---

## Part 3: Advanced & Real-World (35 Questions — `JS-066` to `JS-100`)

### `Proxy` & `Reflect` (`JS-066` – `JS-068`)

66. **`JS-066`**
    - **Question:** How do `Proxy` and `Reflect` work together (`get`, `set`, `has`), and why should handlers forward through `Reflect.get(target, prop, receiver)` instead of `target[prop]`?
    - **Difficulty:** hard
    - **Topic Tag:** proxy-reflect
    - **What the interviewer is checking:** Understanding `receiver` forwarding for getters that read `this.otherProp` (preserving proxy tracking on nested `this` reads) and returning boolean success from `Reflect.set`.
    - **A common wrong answer:** Writing `return target[prop]` inside a `get` trap, which silently bypasses the proxy when a getter on `target` reads `this.x`.
    - **Coding example:** yes

67. **`JS-067`**
    - **Question:** Why does wrapping an instance of `Map`, `Set`, `Date`, or a class with `#private` fields in a naive `Proxy` throw a `TypeError` (`Method Map.prototype.get called on incompatible receiver`)?
    - **Difficulty:** hard
    - **Topic Tag:** proxy-reflect
    - **What the interviewer is checking:** Knowing built-in internal slots (`[[MapData]]`, `[[DateValue]]`) and private fields check the exact identity of `this` (`receiver`), failing when `this` is the Proxy rather than the target unless methods are bound to `target`.
    - **A common wrong answer:** Assuming a `Proxy` transparently forwards internal slots and `#private` fields without extra handling.
    - **Coding example:** yes

68. **`JS-068`**
    - **Question:** Design a lightweight validation or negative-index/reactive wrapper using `Proxy`, and explain Proxy invariants that JavaScript enforces for non-configurable/non-writable properties.
    - **Difficulty:** hard
    - **Topic Tag:** proxy-reflect
    - **What the interviewer is checking:** Knowing Proxy traps cannot lie about invariants on frozen/non-configurable properties (`get`/`getOwnPropertyDescriptor`/`ownKeys`), preventing broken assumptions in strict callers.
    - **A common wrong answer:** Believing a `Proxy` can intercept a frozen object property and return an arbitrary value different from the frozen descriptor.
    - **Coding example:** yes

### `WeakMap`, `WeakSet`, `WeakRef` & Memory Leaks (`JS-069` – `JS-074`)

69. **`JS-069`** `[MOST ASKED]`
    - **Question:** How do `WeakMap` and `WeakSet` differ from `Map` and `Set` regarding garbage collection, key constraints, and non-iterability?
    - **Difficulty:** medium
    - **Topic Tag:** weakmap-weakref
    - **What the interviewer is checking:** Knowing weak keys must be objects (or unregistered Symbols), do not prevent GC when the only reference disappears, and have no `.size` or `.keys()` to keep GC non-observable.
    - **A common wrong answer:** Saying `WeakMap` allows string keys or clears entries immediately via `.clear()` / `.forEach()`.
    - **Coding example:** yes

70. **`JS-070`**
    - **Question:** Explain `WeakRef` and `FinalizationRegistry`, why engines advise against relying on them for critical cleanup (unlike `try/finally` or `using`), and a valid caching use case.
    - **Difficulty:** hard
    - **Topic Tag:** weakmap-weakref
    - **What the interviewer is checking:** Knowing GC timing is non-deterministic, `deref()` remains alive for the rest of the current synchronous turn, and `FinalizationRegistry` callbacks may run late or never on process exit.
    - **A common wrong answer:** Using `FinalizationRegistry` to close DB connections or flush file buffers deterministically.
    - **Coding example:** yes
    - **Compatibility:** ES2021 (`WeakRef`, `FinalizationRegistry`) — Node >= 14.6.0; Chrome 84+, Edge 84+, Firefox 79+, Safari 14.1+ (verified 2026-12-28 via MDN).

71. **`JS-071`**
    - **Question:** List the four most common causes of JavaScript memory leaks in SPAs and Node.js services, and explain how to confirm each in DevTools Heap Snapshots.
    - **Difficulty:** medium
    - **Topic Tag:** memory-leaks
    - **What the interviewer is checking:** Identifying uncleaned `addEventListener`/`setInterval` callbacks, detached DOM nodes referenced by JS arrays/caches, unbounded module-level `Map` caches, and closures retaining large unused variables.
    - **A common wrong answer:** Saying "closures always leak memory" or guessing without knowing Retainers / Allocation Timeline / three-snapshot comparison.
    - **Coding example:** no
    - **Compatibility:** Diagnostic workflow uses **Chromium-only / Chrome DevTools** Memory Panel (Allocation Sampling & Retainers view; Node `--inspect` connects to Chrome DevTools).

72. **`JS-072`**
    - **Question:** Why can two sibling closures inside the same outer function unexpectedly retain a huge buffer even when only one closure references it?
    - **Difficulty:** hard
    - **Topic Tag:** memory-leaks
    - **What the interviewer is checking:** Knowing engines like V8 often share a single lexical Context object across sibling closures defined in the same function scope: while one closure stays alive, anything captured by *any* sibling in that scope remains retained unless nulled out or isolated.
    - **A common wrong answer:** Assuming each closure gets an isolated copy only of the variables appearing inside its own braces in every case.
    - **Coding example:** yes
    - **Compatibility:** Engine-specific (**V8** Context allocation behavior in Chromium and Node.js; other engines such as SpiderMonkey/JavaScriptCore may allocate closure environments differently).

73. **`JS-073`**
    - **Question:** Fix a buggy DOM widget or EventEmitter class that leaks listeners and detached elements across repeated mount/unmount cycles, using `AbortController` (`signal`) or `WeakMap`.
    - **Difficulty:** medium
    - **Topic Tag:** memory-leaks
    - **What the interviewer is checking:** Practical cleanup mastery: passing one `AbortController.signal` to multiple `addEventListener` calls and calling `controller.abort()` on teardown, or storing element metadata in a `WeakMap`.
    - **A common wrong answer:** Calling `removeEventListener('click', fn.bind(this))` with a new bound function reference that doesn't match the registered listener.
    - **Coding example:** yes
    - **Compatibility:** `addEventListener(..., { signal })` — Chrome 90+, Edge 90+, Firefox 86+, Safari 16.0+; Node.js `EventTarget` >= 15.0.0 (verified 2026-12-28 via MDN).

74. **`JS-074`**
    - **Question:** How would you implement an `O(1)` bounded LRU cache in JavaScript using a `Map` (leveraging insertion order) so long-running Node servers don't leak memory?
    - **Difficulty:** medium
    - **Topic Tag:** memory-leaks
    - **What the interviewer is checking:** Knowing JS `Map` iterates in insertion order, allowing `delete` + `set` to promote on read/write and `map.keys().next().value` to evict the oldest key when exceeding `capacity`.
    - **A common wrong answer:** Maintaining a separate array and calling `.indexOf()` + `.splice()` on every cache hit (`O(n)`).
    - **Coding example:** yes

### Coding Implementations: Currying, Memoization, Debounce & Throttle (`JS-075` – `JS-083`)

75. **`JS-075`** `[MOST ASKED]`
    - **Question:** Implement `debounce(fn, delay, { leading, trailing })` cleanly, preserving `this` and arguments, plus `.cancel()` so unmount or route changes don't fire stale callbacks.
    - **Difficulty:** medium
    - **Topic Tag:** implementation-patterns
    - **What the interviewer is checking:** Correct `clearTimeout` resetting, `apply(this, args)` preservation, handling optional leading edge without double-firing, and providing explicit `.cancel()`.
    - **A common wrong answer:** Writing `debounce` with an arrow wrapper that loses `this`, or calling `fn(...args)` synchronously inside `setTimeout` without clearing previous timers properly.
    - **Coding example:** yes

76. **`JS-076`**
    - **Question:** Implement `throttle(fn, wait)` with a trailing call guarantee for the latest arguments after burst activity (contrast leading-only vs trailing-aware throttle vs debounce).
    - **Difficulty:** medium
    - **Topic Tag:** implementation-patterns
    - **What the interviewer is checking:** Knowing when throttle beats debounce (scroll/resize progress vs search input), ensuring the final scroll position is never silently dropped at the end of a burst.
    - **A common wrong answer:** Implementing a simple timestamp-check `if (now - last >= wait)` and ignoring that the final event within the cooldown window is lost.
    - **Coding example:** yes

77. **`JS-077`**
    - **Question:** Implement `curry(fn)` that accepts partial arguments in any grouping (`curried(1)(2, 3)` and `curried(1)(2)(3)`) until `fn.length` is satisfied, and explain where arity checks break (rest params / default values).
    - **Difficulty:** medium
    - **Topic Tag:** implementation-patterns
    - **What the interviewer is checking:** Recursive argument accumulation vs `fn.length`, plus knowing default parameters (`(a, b = 1)`) and `...rest` make `fn.length` smaller than total accepted parameters.
    - **A common wrong answer:** Assuming `fn.length` always counts every parameter including rest args and parameters after a default value.
    - **Coding example:** yes

78. **`JS-078`**
    - **Question:** Implement `memoize(fn)` for multi-argument functions (including object arguments or primitive+object combinations) without falling into `JSON.stringify` collision bugs.
    - **Difficulty:** medium
    - **Topic Tag:** implementation-patterns
    - **What the interviewer is checking:** Understanding cache key pitfalls (`[1, '2']` vs `['1', 2]` or functions/cycles failing `JSON.stringify`), nested `Map` / `WeakMap` trie keying, and cache eviction/bounds.
    - **A common wrong answer:** Joining `args.join(',')` (`[1, 2]` collides with `["1,2"]`) or caching errors/unbounded inputs forever.
    - **Coding example:** yes

79. **`JS-079`**
    - **Question:** Implement `compose(...fns)` / `pipe(...fns)` synchronously, and show how `asyncPipe(...fns)` works when steps may return either values or Promises.
    - **Difficulty:** medium
    - **Topic Tag:** implementation-patterns
    - **What the interviewer is checking:** Left-to-right (`reduce`) vs right-to-left (`reduceRight`) composition, handling empty fn lists, and reducing through `Promise.resolve(acc).then(fn)`.
    - **A common wrong answer:** Mixing up `compose` vs `pipe` direction or crashing on zero functions passed.
    - **Coding example:** yes

80. **`JS-080`**
    - **Question:** Implement a `deepClone(value, seen = new WeakMap())` function handling nested objects, arrays, `Date`, `RegExp`, and circular references.
    - **Difficulty:** hard
    - **Topic Tag:** structuredClone
    - **What the interviewer is checking:** Handling cycles with a `WeakMap` lookup before recursing, preserving special built-ins, and knowing when native `structuredClone` replaces custom code.
    - **A common wrong answer:** Writing a recursive object clone without cycle tracking (causes `Maximum call stack size exceeded` on circular objects).
    - **Coding example:** yes

81. **`JS-081`**
    - **Question:** Implement `once(fn)` that executes `fn` at most once (preserving `this` and caching/returning the first return value), and explain how to handle exceptions on the first call.
    - **Difficulty:** easy
    - **Topic Tag:** implementation-patterns
    - **What the interviewer is checking:** Distinguishing intentional one-shot failure vs retryable failure if `fn` throws, plus preserving `this` and arguments cleanly.
    - **A common wrong answer:** Returning `undefined` on subsequent calls instead of the memoized first result, or flipping `called = true` after `fn()` without thinking through thrown errors.
    - **Coding example:** yes

82. **`JS-082`**
    - **Question:** Implement a typed `EventEmitter` (`on`, `once`, `off`, `emit`) avoiding a common mutation bug when a `.once` listener removes itself during `emit()`.
    - **Difficulty:** medium
    - **Topic Tag:** implementation-patterns
    - **What the interviewer is checking:** Iterating over a shallow snapshot (`[...listeners]`) during `emit` so `.once` or `.off` inside a handler never skips the adjacent listener in the loop.
    - **A common wrong answer:** Looping `for (let i = 0; i < list.length; i++)` over the live array while `.once` splices itself out, skipping the next handler.
    - **Coding example:** yes

83. **`JS-083`**
    - **Question:** Implement `flatten(arr, depth = 1)` iteratively or recursively without mutating input arrays, and compare with `Array.prototype.flat(depth)`.
    - **Difficulty:** easy
    - **Topic Tag:** arrays-objects
    - **What the interviewer is checking:** Clean depth decrementing, stack-based vs recursive tradeoffs (stack overflow on huge arrays), and handling sparse holes (`flat` drops empty slots).
    - **A common wrong answer:** Using `arr.join().split(',')` which turns every element into a string.
    - **Coding example:** yes

### Performance, Concurrency & Browser Networking (`JS-084` – `JS-087`)

84. **`JS-084`**
    - **Question:** What causes main-thread Long Tasks (>50ms) and layout thrashing in browsers, and how do batching DOM reads/writes and chunked yielding (`scheduler.yield` / task splitting) fix UI jank?
    - **Difficulty:** medium
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Identifying interleaved DOM style writes followed by forced synchronous layout reads (`offsetHeight`, `getBoundingClientRect`), plus INP responsiveness impact.
    - **A common wrong answer:** Blaming network latency for main-thread jank during animations/typing, or forcing layout inside every loop iteration.
    - **Coding example:** yes
    - **Compatibility:** `scheduler.yield()` is **Chromium-only / non-universal** (`Chrome/Edge 129+`, Firefox 142+ recent, absent in Safari and Node.js); Long Tasks API (`PerformanceObserver` `'longtask'`) & INP tooling target **Chromium-based** browsers — always guard `'yield' in (globalThis.scheduler || {})` and fall back to `setTimeout` / `MessageChannel` (verified 2026-12-28 via MDN / CanIUse).

85. **`JS-085`**
    - **Question:** Why do consistent object shapes (initializing all properties in constructors/factories in the same order rather than adding/deleting fields dynamically) improve JS engine optimization?
    - **Difficulty:** hard
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Practical understanding of monomorphic vs polymorphic property access (inline caches) without inventing V8 bytecode trivia, and knowing `delete obj.prop` degrades shape transitions vs setting `null` or using `Map`.
    - **A common wrong answer:** Claiming JavaScript objects are statically laid out at parse time or using `delete` inside hot loops on plain data objects thinking it saves memory.
    - **Coding example:** yes
    - **Compatibility:** Engine-specific JIT optimization ("Hidden Classes" / Map transitions & monomorphic Inline Caches describe **V8** in Chromium / Node.js; SpiderMonkey uses "Shapes" and JavaScriptCore uses "Structures").

86. **`JS-086`**
    - **Question:** When should you offload work to a browser Web Worker (or Node `worker_threads`), and compare structured cloning vs Transferable objects (`ArrayBuffer`) vs `SharedArrayBuffer`?
    - **Difficulty:** medium
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Knowing workers have zero DOM access, `postMessage` clones by default (`O(n)` copy cost on huge payloads), whereas transferring an `ArrayBuffer` detaches it in `O(1)`.
    - **A common wrong answer:** Trying to pass a DOM node or callback function to `worker.postMessage()`, or thinking Web Workers make small network requests faster.
    - **Coding example:** yes
    - **Compatibility:** `node:worker_threads` Node >= 12.0.0; `SharedArrayBuffer` in browsers requires cross-origin isolation (`Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: require-corp` in Chrome 92+, Firefox 79+, Safari 15.2+; verified 2026-12-28 via MDN).

87. **`JS-087`**
    - **Question:** Why does `fetch` fail with a CORS error although the server returned `200`? Explain simple vs preflighted requests, credentials, and what the server must send.
    - **Difficulty:** medium
    - **Topic Tag:** fetch-cors
    - **What the interviewer is checking:** Understanding browsers block JS response access without matching `Access-Control-Allow-Origin` even when the server returns HTTP `200`, knowing custom headers (`Authorization`, `Content-Type: application/json`) trigger an `OPTIONS` preflight, and knowing `credentials: 'include'` forbids wildcard `Access-Control-Allow-Origin: *` (requiring exact origin + `Access-Control-Allow-Credentials: true`).
    - **A common wrong answer:** Thinking CORS stops the server from executing a simple request or returning `200` in curl/Postman, or setting `mode: 'no-cors'` expecting to read JSON from `response.json()`.
    - **Coding example:** yes
    - **Compatibility:** Browser-only same-origin security enforcement (WHATWG Fetch standard); server-side runtimes like Node.js `fetch` do not enforce CORS (verified 2026-12-28 via MDN).

### Security Basics (`JS-088` – `JS-092`)

88. **`JS-088`** `[MOST ASKED]`
    - **Question:** Explain DOM-based & Stored XSS in JavaScript, why `innerHTML` / `eval` / `javascript:` URLs are dangerous, and compare `textContent`, DOM sanitization, and escaping.
    - **Difficulty:** medium
    - **Topic Tag:** security
    - **What the interviewer is checking:** Knowing `textContent` avoids HTML parsing safely, validating URL protocols (`http:`/`https:` allow-list against `javascript:`/`data:`), and never relying on naive regex stripping for HTML.
    - **A common wrong answer:** Claiming `element.innerHTML = str.replace('<script>', '')` prevents XSS (ignores `onerror`, case variants, SVG/iframe payloads).
    - **Coding example:** yes

89. **`JS-089`**
    - **Question:** What is prototype pollution in JavaScript (`__proto__`, `constructor.prototype`), write a vulnerable deep-merge snippet, and show three ways to prevent it.
    - **Difficulty:** hard
    - **Topic Tag:** security
    - **What the interviewer is checking:** Blocking `__proto__`, `constructor`, and `prototype` keys during recursive merge, checking `Object.hasOwn`, using `Map` / `Object.create(null)`, and schema validation on untrusted JSON.
    - **A common wrong answer:** Assuming `JSON.parse('{"__proto__":{"isAdmin":true}}')` mutates `Object.prototype` on its own (it creates an own `"__proto__"` data property that only pollutes when merged naively).
    - **Coding example:** yes

90. **`JS-090`** `[MOST ASKED]`
    - **Question:** Compare storing auth tokens in `localStorage` vs `HttpOnly; Secure; SameSite` cookies in browser JavaScript applications—what threats does each protect against or expose?
    - **Difficulty:** medium
    - **Topic Tag:** security
    - **What the interviewer is checking:** Knowing any JS executing via XSS can read `localStorage`/`sessionStorage`, whereas `HttpOnly` cookies hide tokens from JS (requiring CSRF defenses like `SameSite` / anti-CSRF tokens).
    - **A common wrong answer:** Saying `localStorage` is "safe from XSS because it stays per-origin."
    - **Coding example:** no

91. **`JS-091`**
    - **Question:** Why is `RegExp` denial of service (ReDoS) a real risk in JavaScript (both browser and Node.js), and how do you avoid catastrophic backtracking?
    - **Difficulty:** medium
    - **Topic Tag:** security
    - **What the interviewer is checking:** Recognizing nested quantifiers like `(a+)+` stall the single-threaded backtracking matcher on crafted inputs, locking the entire Node server or browser tab.
    - **A common wrong answer:** Thinking regexes run in constant linear time regardless of pattern nesting.
    - **Coding example:** yes

92. **`JS-092`**
    - **Question:** What security bugs arise from open/unsafe redirect validation (`//evil.com`, `javascript:`, control characters) or using `Math.random()` for security tokens, and how do you fix both with `crypto.getRandomValues` / `crypto.randomUUID()`?
    - **Difficulty:** medium
    - **Topic Tag:** security
    - **What the interviewer is checking:** Rejecting protocol-relative `//evil.com`, `javascript:` URIs, backslashes, and ASCII control/whitespace chars on relative redirect paths, and generating tokens via Web Crypto CSPRNG (`crypto.getRandomValues()` / `crypto.randomUUID()`) instead of `Math.random()`.
    - **A common wrong answer:** Generating session IDs or CSRF tokens with `Math.random().toString(36)` or validating redirects with only `url.startsWith('/')` (allows `//evil.com` and `/\tevil.com`).
    - **Coding example:** yes
    - **Compatibility:** `crypto.randomUUID()` requires Secure Context (HTTPS) in browsers (Chrome 92+, Firefox 95+, Safari 15.4+) and Node >= 14.17.0 via `node:crypto` (global `crypto` unflagged in Node >= 19.0.0); `crypto.getRandomValues()` is universal in browsers & Node >= 17.4/19.0 global (verified 2026-12-28 via MDN / Node.js docs).

### Real-World Debugging Scenarios (`JS-093` – `JS-100`)

93. **`JS-093`**
    - **Question:** Scenario: An autocomplete search box occasionally renders results for an older query (`"re"`) *after* results for the newer query (`"react"`) resolve. How do you diagnose and fix the race condition?
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Understanding out-of-order network resolution cannot be fixed by debounce alone—requires aborting previous requests via `AbortController` or ignoring stale responses with a monotonic request ID.
    - **A common wrong answer:** Claiming adding a 300ms `debounce` completely eliminates out-of-order response races.
    - **Coding example:** yes

94. **`JS-094`**
    - **Question:** Scenario: Clicking "Save" inside a periodic interval timer or DOM subscription callback logs state from 30 seconds ago instead of the latest value. Diagnose the stale closure and describe two fixes.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Recognizing a long-lived timer/listener closed over an outdated primitive or older state snapshot instead of reading from a mutable box (`stateRef.current`), getter closure, or re-registering/updating the subscription on state changes.
    - **A common wrong answer:** Blaming garbage collection or asynchronous batching instead of lexical closure capture.
    - **Coding example:** yes

95. **`JS-095`**
    - **Question:** Scenario: A user reports editing item #2 in a settings draft accidentally overwrites the shared default template across all users/tabs in memory. Find the mutation bug (`defaultConfig` default parameter / shallow spread).
    - **Difficulty:** easy
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Spotting shared nested object references across shallow copies (`{ ...DEFAULT_CONFIG }`), fixing via `structuredClone(DEFAULT_CONFIG)` or immutable update paths.
    - **A common wrong answer:** Adding another top-level `{ ...config }` spread and missing that nested arrays/objects still point to `DEFAULT_CONFIG`.
    - **Coding example:** yes

96. **`JS-096`**
    - **Question:** Scenario: A Node.js worker script hits an unhandled `TypeError` inside a Promise `.then()` without `.catch()`, or inside `setTimeout`—why does `try/catch` around `setTimeout(...)` fail to catch it, and how do you structure error boundaries?
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Understanding `try/catch` only guards the current synchronous call stack (not future macrotask/microtask callbacks unless awaited inside an `async` function).
    - **A common wrong answer:** Wrapping `setTimeout(() => { ... })` in a synchronous `try/catch` expecting callback exceptions to be caught cleanly.
    - **Coding example:** yes

97. **`JS-097`**
    - **Question:** Scenario: `Object.keys(config)` returns `[]` or misses fields when inspecting an error object (`new Error('fail')`), a class method, or a frozen config wrapper. Why, and how do you serialize errors cleanly?
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Knowing `Error.message` and `Error.stack` and class methods are *non-enumerable* (`enumerable: false`), so `JSON.stringify(err)` outputs `"{}"` unless explicitly serialized (`Object.getOwnPropertyNames` or structured logger fields).
    - **A common wrong answer:** Passing raw `Error` instances directly to `JSON.stringify({ err })` and wondering why logs show `{"err":{}}`.
    - **Coding example:** yes

98. **`JS-098`**
    - **Question:** Scenario: A `Promise.all` over 500 API calls crashes with `EMFILE` / rate-limit 429s, while switching to `for...of` takes 45 seconds. How do you diagnose and pick the right pattern?
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Balancing unbounded parallelism vs serial latency using bounded worker pools (`concurrency = 5..10`), retry with jitter on 429/503, and `Promise.allSettled` when partial failures shouldn't drop completed work.
    - **A common wrong answer:** Leaving unbounded `Promise.all(items.map(...))` or dropping concurrency down to 1 (`for...of await`).
    - **Coding example:** no

99. **`JS-099`**
    - **Question:** Scenario: a list of 5,000 items each has its own click listener; explain event delegation, bubbling vs capturing, `stopPropagation` pitfalls, and how to fix it.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Attaching a single listener to the shared parent container via bubbling, resolving the clicked item cleanly with `event.target.closest('[data-item-id]')`, understanding capture (`{ capture: true }`) vs target vs bubble phases, and knowing why `event.stopPropagation()` on nested buttons can break unrelated delegated listeners or analytics hooks.
    - **A common wrong answer:** Using `event.target.dataset.id` directly (breaks when the user clicks an inner `<span>` or `<svg>` icon inside the row) or attaching listeners recursively after scrolling.
    - **Coding example:** yes
    - **Compatibility:** Browser DOM Web API (`addEventListener` capture/bubbling phases and `Element.prototype.closest()`; universal in modern browsers, DOM-only).

100. **`JS-100`**
     - **Question:** Scenario: A production Node service slows to a crawl whenever parsing uploaded CSV/JSON files over 50MB and triggers health-check timeouts. Diagnose the root cause on the single-threaded event loop and propose a zero-stall fix.
     - **Difficulty:** hard
     - **Topic Tag:** debugging-scenario
     - **What the interviewer is checking:** Identifying CPU-bound synchronous parsing starving incoming HTTP health-check callbacks on the main event loop, and solving via streaming parsers (`Readable`/chunked streams) or `worker_threads` with bounded queues.
     - **A common wrong answer:** Adding `async` in front of the synchronous parser function thinking `async` moves execution onto another CPU thread.
     - **Coding example:** no

---

## Quick Verification Checklist (Phase 1 + Step 0 Amendments)

- **Parts:** Part 1 = 30 (`JS-001`–`JS-030`), Part 2 = 35 (`JS-031`–`JS-065`), Part 3 = 35 (`JS-066`–`JS-100`) -> **100 questions total**.
- **Top 20 Most Asked:** Exactly **20** tagged `[MOST ASKED]` (`JS-001`, `JS-003`, `JS-004`, `JS-005`, `JS-009`, `JS-010`, `JS-014`, `JS-018`, `JS-021`, `JS-023`, `JS-031`, `JS-033`, `JS-037`, `JS-040`, `JS-047`, `JS-061`, `JS-069`, `JS-075`, `JS-088`, `JS-090`).
- **Coding examples (`yes`):** Corrected baseline **84/100**; after Step 0 amendments (`JS-036` bind polyfill + `JS-087` CORS fetch) -> **86 out of 100** (`86% >= 60%`).
- **All required domains covered:** scope/hoisting/closures, `this`/binding, prototypes & classes (`JS-052` under Part 2 Prototypes & Classes), event loop & microtasks, promises/`async`-`await` error handling, modules, iterators/generators, `Proxy`/`Reflect`, `WeakMap`/`WeakRef`, memory leaks, currying/memoization/debounce/throttle implementations, array & object methods, equality & coercion, immutability, `structuredClone`, `Intl`, `fetch`/`AbortController`/CORS, performance, security basics (XSS, prototype pollution, tokens, ReDoS, URL redirects), testing basics, and pure-JS real-world debugging scenarios (`JS-094` React-free).
- **Compatibility verified (`2026-12-28`):** ES2022–ES2025 APIs, Web APIs (`scheduler.yield`, `AbortSignal.any`, `TextDecoderStream`, `structuredClone`, CORS, `crypto.randomUUID`), Node-only APIs (`process.nextTick`, `setImmediate`, `worker_threads`), and engine-specific behaviors (**V8** async stack frames / Context scope sharing / Hidden Classes, **Chromium-only** Chrome DevTools Heap Snapshots & INP) are explicitly annotated with MDN / Node.js / CanIUse version support.
