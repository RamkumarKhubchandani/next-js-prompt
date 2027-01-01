# React Interview Question Bank Outline (90 Questions)

**Phase:** 1 of 2 (Planning Outline Only — No Posts, Routes, Sitemaps, or Tests Created Yet)  
**Target Audience:** Mid-to-Senior Frontend, React, and Full-Stack Engineers  
**Source of Truth:** Official React Documentation (`react.dev`), React 19.x Changelogs, React DOM (`react-dom`) Specification, React Compiler (`1.0`) Docs, WAI-ARIA Practices, and `@testing-library/react`.

---

## Verified Current Stable Versions (Checked `2027-01-01`)

| Package / Platform | Verified Stable Version | Lifecycle / Official Verification (`2027-01-01`) |
| :--- | :--- | :--- |
| **`react` & `react-dom`** | **`19.3.1`** (`19.3` `2026-09-09`, `19.3.1` `2026-10-14`) | Latest stable on npm; verified `2027-01-01` via `https://www.npmjs.com/package/react`, `https://www.npmjs.com/package/react-dom`, and `https://react.dev/blog/2026/09/09/react-19-3`. Repo `package.json` pins `^19.2.3`. React `19.2` (`2025-10-01`, `https://react.dev/blog/2025/10/01/react-19-2`) shipped `<Activity />`, `useEffectEvent`, `cacheSignal`, and Performance Tracks; React Compiler `1.0` (`2025-10-07`, `https://react.dev/blog/2025/10/07/react-compiler-1`) is stable; React `19.0` (`2024-12-05`, `https://react.dev/blog/2024/12/05/react-19`) shipped Actions, `useActionState`, `useFormStatus`, `useOptimistic`, `use()`, `ref` as prop, and `<Context>` provider syntax. |
| **Next.js (when referenced)** | **`16.5.3`** latest stable (Next.js `16` LTS through late 2028) | Verified `2027-01-01` via `https://www.npmjs.com/package/next` and `https://nextjs.org/blog`. Repo `package.json` uses Next.js `15.1.9` (`15` Maintenance LTS). App Router / Server Actions / framework features are labeled `[FRAMEWORK-SPECIFIC]`. |
| **Node.js (Test Runner)** | **Active LTS `26` (`26.15.1`)** / Maint. LTS `24` (`24.24.0`) & `22` | Verified `2027-01-01` via `https://nodejs.org/en/about/previous-releases`. Local repo runs `Node v22.13.1`. |
| **Recent Features (`< 1 year old` as of `2027-01-01`)** | **React `19.3` (`2026-09-09`)** | Explicitly labeled `[NEW <1yr]`: Fragment `ref`s, Trusted Types support in React DOM, and direct `<Context>` rendering in RSC without wrapper Providers (verified `2027-01-01` via `https://react.dev/blog/2026/09/09/react-19-3`). |

---

## Proposed Hub & Series SEO Metadata

| Role | Proposed Slug | SEO Title (`<= 60` chars) | Title Len | SEO Meta Description (`<= 155` chars) | Desc Len |
| :--- | :--- | :--- | :---: | :--- | :---: |
| **Series Hub / Pillar** | `react-interview-questions` | `90 React Interview Questions & Answers (2027 Guide)` | 51 | `90 vetted React interview questions across hooks, Fiber reconciliation, React 19, state design, Server Components, testing, and debugging.` | 138 |
| **Part 1 (30 Qs)** | `react-interview-questions-fundamentals` | `30 React Fundamentals Interview Questions (Part 1)` | 50 | `30 essential React fundamentals questions on JSX, keys, batching, state vs props, useEffect cleanup, refs, forms, and error boundaries.` | 135 |
| **Part 2 (30 Qs)** | `react-interview-questions-intermediate` | `30 Intermediate React Interview Questions (Part 2)` | 50 | `30 intermediate React questions on stale closures, useEffectEvent, Suspense, transitions, useOptimistic, state management, and React 19 APIs.` | 141 |
| **Part 3 (30 Qs)** | `react-interview-questions-advanced` | `30 Advanced React Interview Questions (Part 3)` | 46 | `30 senior React questions on Fiber lanes, React Compiler, RSC boundaries, hydration mismatches, profiling, RTL testing, and real debugging.` | 139 |

---

## Existing Overlapping Posts, Hubs & Training Pages (Link Instead of Duplicating)

Verified in `app/lib/tutorials/index.js`, `app/interview/react`, `app/lib/training-data.js`, and `app/lib/seo-content.js`:

| Existing URL / File | Current Title / Scope | Overlap / How to Handle in Phase 2 |
| :--- | :--- | :--- |
| `/interview/react` | Interactive React Interview Page (`100` interactive browser sandbox items across 18 categories) | Link as interactive sandbox practice companion from Hub & Parts; keep blog bank focused on spec-accurate prose, server/`jsdom`-verified RTL code, React 19.2–19.3 behavior, and debugging scenarios. |
| `/training/react-training` | `React Training \| 1:1 Mentoring and Group Classes` (hooks, `AbortController`, Context vs `useReducer`, TanStack Query, Zustand/Redux Toolkit, Profiler, RTL + MSW) | Link in Hub and Part end-of-page CTAs; use aligned terminology across state management and testing answers. |
| `app/lib/seo-content.js` (`react`, `nextjs`) | Covers hooks, Fiber/keys, `useMemo` vs `useCallback`, Context/Zustand/Redux Toolkit, RSC vs Client Components, Server Actions | Cross-verify answers on `useMemo` vs `useCallback` (`RE-033`), Fiber keys (`RE-004`, `RE-061`), and RSC (`RE-068`) for full consistency. |
| `/blogs/mastering-useeffect` | `React useEffect: The Definitive Guide for 2026` | Link for comprehensive lifecycle walkthroughs; keep `RE-019`–`RE-023` focused on exact interview mechanics (race cleanup, deps, when not to use). |
| `/blogs/beyond-useeffect` | `Beyond useEffect: Solving the 'Dependency Hell' with useEffectEvent` | Link from `RE-032` (`useEffectEvent`) and stale-closure questions (`RE-031`, `RE-088`). |
| `/blogs/death-of-usememo`, `/blogs/react-compiler-vs-usememo-usecallback-2026` | React Compiler vs manual `useMemo`/`useCallback` | Link from `RE-033` and `RE-064`/`RE-065` (Compiler `1.0` rules & bailout cases). |
| `/blogs/mastering-use-hook` | `Mastering the use() Hook: One API to Rule Them All` | Link from `RE-044` (`use()` with promises & conditional Context reading). |
| `/blogs/mastering-useoptimistic` | `Mastering useOptimistic: Creating 'Lag-Free' UX for Global Applications` | Link from `RE-047` (`useOptimistic` rollback semantics). |
| `/blogs/activity-component` | `The <Activity /> Component: How to Build OS-Level Multitasking in React` | Link from `RE-037` (`<Activity mode="hidden" />` state preservation). |
| `/blogs/react-server-components` | `React Server Components: The Definitive Guide for 2026` | Link from `RE-068`–`RE-070` (RSC serialization boundary, donut pattern, Server Actions security). |
| `/blogs/react-performance`, `/blogs/virtual-dom-dead` | React performance optimization & Virtual DOM/Fiber architecture | Link from Fiber & profiling sections (`RE-061`, `RE-071`, `RE-072`). |
| `/blogs/react-query-masterclass`, `/blogs/zustand-state-management` | Server-state caching (TanStack Query) & Zustand stores | Link from `RE-052`, `RE-053` (client vs server state, selector subscriptions). |
| `/blogs/nextjs-15-app-router`, `/blogs/partial-prerendering` | Next.js App Router, SSR, streaming & PPR | Reference briefly on `[FRAMEWORK-SPECIFIC]` Next.js boundary questions (`RE-069`, `RE-070`) and link out instead of duplicating Next.js config guides. |
| `/blogs/frontend-interview-prep-2026-ai-copilot-era` | Frontend Interview Prep Strategy | Link in Hub intro for interview framing. |
| `/mentors/react-mentors-in-online` (and indexable city pages) | Indexable React mentor pages (`!isFallback`) | Link 2–3 verified indexable React mentor pages in the end-of-page CTA block alongside `/training/react-training`. |

---

## Code Verification Method (Phase 2)

- **Runner:** Automated Node verification script (`scripts/verify-react-snippets.mjs` or extended verifier) running React `19.x` snippets using **`react-dom/server`** (`renderToStaticMarkup` / `renderToString`) and **`@testing-library/react`** + **`jsdom`** inside Node (`>=22`).
- **Deterministic Assertions:** Each runnable block compiles JSX cleanly via a lightweight Node loader (or `React.createElement` / ESM transform with zero app dependency bloat), dispatches deterministic user interactions or transition/state updates (`act`, `fireEvent` / `userEvent`), and prints exact lines matching `// Expected output:`.
- **Marked `no-run` (with explicit reasons):**
  - Browser DOM layout / paint timing: **`useLayoutEffect` pixel measurement** (`getBoundingClientRect` returns zeroes in `jsdom` — `RE-022`).
  - Browser layout / paint timing: **`useLayoutEffect` pixel measurement** (`getBoundingClientRect` returns zeroes in `jsdom` — `RE-022`), **`React Router` route loader/action framework setup** (`RE-040`).
  - Profiler / DevTools flamegraphs & timing benchmarks: **DevTools Profiler** flamegraph inspection & wasted-render FPS traces (`RE-071`).
  - Full-stack framework runtime & streaming network servers: **Next.js App Router / RSC wire protocol / Server Action HTTP middleware** (`RE-066`, `RE-069`, `RE-070`, `RE-090`) and **browser HTML/extension hydration mismatch** (`RE-067`, `RE-084`).
  - Multi-package bundler symlink duplication: **Duplicate React module resolution check** (`RE-078`, `RE-085`, depends on workspace bundler state).

---

## Bank Totals & Distribution Summary

*(All counts verified programmatically — see computed checklist at the bottom.)*

- **Total Questions:** 90 (`RE-001` – `RE-090`)
- **Part 1 — Fundamentals:** 30 (`RE-001` – `RE-030`)
- **Part 2 — Intermediate:** 30 (`RE-031` – `RE-060`)
- **Part 3 — Advanced & Real-World:** 30 (`RE-061` – `RE-090`)
- **Top 20 Most Asked (`[MOST ASKED]`):** 20 (`RE-001`, `RE-004`, `RE-009`, `RE-010`, `RE-014`, `RE-019`, `RE-021`, `RE-022`, `RE-027`, `RE-031`, `RE-033`, `RE-041`, `RE-051`, `RE-052`, `RE-061`, `RE-064`, `RE-067`, `RE-068`, `RE-079`, `RE-081`)
- **Coding Example Required (`yes`):** 70 / 90 (`77.8%`, above the `60%` floor)

---

## Part 1: Fundamentals (30 Questions — `RE-001` to `RE-030`)

### Components, JSX, Keys & Props (`RE-001` – `RE-008`)

1. **`RE-001`** `[MOST ASKED]`
   - **Question:** How does JSX compile to JavaScript (`jsx` / `jsxs` runtime), and why must component render functions stay pure and idempotent?
   - **Difficulty:** easy
   - **Topic Tag:** components-jsx
   - **What the interviewer is checking:** Knowing JSX produces React element descriptor objects (`{ type, key, props }`, no DOM nodes yet) and React assumes rendering with the same props/state yields the same output without mutating external variables.
   - **A common wrong answer:** Thinking JSX executes directly as HTML strings or writes directly to the browser DOM on every render call.
   - **Coding example:** yes

2. **`RE-002`**
   - **Question:** Why are props read-only in React, and how does passing JSX via `children` prevent unnecessary child re-renders when a parent's local state updates?
   - **Difficulty:** easy
   - **Topic Tag:** components-jsx
   - **What the interviewer is checking:** Understanding unidirectional data flow and the composition optimization: `<Wrapper>{expensiveChild}</Wrapper>` reuses the same element object reference created by the caller above `Wrapper`.
   - **A common wrong answer:** Thinking every `<Child />` passed as `props.children` automatically re-renders whenever `Wrapper` calls `setState`, requiring `React.memo`.
   - **Coding example:** yes

3. **`RE-003`**
   - **Question:** Why does React render `{items.length && <List />}` as `"0"` in the UI, and what conditional rendering patterns avoid leaking falsy numbers?
   - **Difficulty:** easy
   - **Topic Tag:** components-jsx
   - **What the interviewer is checking:** Knowing JS short-circuit `0 && <List />` evaluates to `0`, and React renders numeric `0` (unlike `false`, `null`, or `undefined`), fixed via `items.length > 0 && <List />` or ternary.
   - **A common wrong answer:** Assuming React skips rendering `0` just like it skips `false` and `undefined`.
   - **Coding example:** yes

4. **`RE-004`** `[MOST ASKED]`
   - **Question:** How does React use the `key` prop during list reconciliation, and what concrete state bugs appear when using array `index` as `key` on filtered or prepended lists?
   - **Difficulty:** easy
   - **Topic Tag:** reconciliation-keys
   - **What the interviewer is checking:** Knowing `key` ties DOM/Fiber identity across renders; array index keys reuse previous position instances when items shift, binding input values/checkboxes to the wrong item.
   - **A common wrong answer:** Saying `key` is only for silencing console warnings or that React reads `props.key` inside the child component.
   - **Coding example:** yes

5. **`RE-005`**
   - **Question:** How can deliberately changing a component's `key` prop reset all its internal state and restart its lifecycle without writing a `useEffect` reset?
   - **Difficulty:** easy
   - **Topic Tag:** reconciliation-keys
   - **What the interviewer is checking:** Using `key={userId}` on a profile editor form to cleanly unmount and remount fresh state when switching records instead of manually resetting 6 fields inside an effect.
   - **A common wrong answer:** Writing a `useEffect(() => { setDraft(user); ... }, [user.id])` cascade that causes an extra stale intermediate render.
   - **Coding example:** yes

6. **`RE-006`**
   - **Question:** Compare `<React.Fragment>` (`<>...</>`) against wrapper `<div>` elements—when must you write `<Fragment key={...}>` explicitly, and what changed for Fragment `ref`s in React 19.3?
   - **Difficulty:** easy
   - **Topic Tag:** components-jsx
   - **What the interviewer is checking:** Knowing shorthand `<>...</>` cannot accept `key` attributes inside `.map()` loops, and React 19.3 added stable Fragment `ref` support to observe/measure sibling DOM nodes without wrapper `<div>`s.
   - **A common wrong answer:** Wrapping table `<tr>`/`<td>` cells in a `<div>` (breaking HTML validity) because short `<>` syntax didn't accept `key`.
   - **Coding example:** yes
   - **Compatibility:** Fragment `ref`s stabilized in React `19.3` (`[NEW <1yr]`, verified `2027-01-01` via `https://react.dev/blog/2026/09/09/react-19-3`).

7. **`RE-007`**
   - **Question:** Compare controlled and uncontrolled form inputs (`value` + `onChange` vs `defaultValue` + `ref` / `FormData`), and why switching from `undefined` to a string triggers React's warning.
   - **Difficulty:** easy
   - **Topic Tag:** forms
   - **What the interviewer is checking:** Understanding React treats `value={undefined}` as uncontrolled and switching to a defined string later mutates ownership; choosing uncontrolled `FormData` cleanly when instant per-keystroke validation isn't needed.
   - **A common wrong answer:** Initializing `const [name, setName] = useState()` (without `''`) and wiring `value={name}` directly on an `<input>`.
   - **Coding example:** yes

8. **`RE-008`**
   - **Question:** Contrast **`state` vs `props`** in React (ownership, mutability, data flow), and explain when to lift state up to a common ancestor versus keeping it colocated in a leaf component.
   - **Difficulty:** easy
   - **Topic Tag:** state-props
   - **What the interviewer is checking:** Knowing `props` are read-only inputs owned by the parent while `state` is private mutable memory owned by the component; lifting only when siblings must synchronize shared truth, and pushing UI-only state down into leaves to narrow re-renders.
   - **A common wrong answer:** Copying incoming `props` directly into local `useState` blindly or storing every leaf flag inside top-level `App` state.
   - **Coding example:** yes

### State, Batching & Core Hooks (`RE-009` – `RE-018`)

9. **`RE-009`** `[MOST ASKED]`
   - **Question:** Why does calling `setCount(count + 1)` three times in one click handler only increment `count` by `1`, whereas passing an updater function `c => c + 1` increments by `3`?
   - **Difficulty:** easy
   - **Topic Tag:** state-updates
   - **What the interviewer is checking:** Explaining state behaves like a fixed snapshot for the current render closure, while functional updaters enqueue transformations evaluated sequentially against the latest queued state.
   - **A common wrong answer:** Saying `setState` updates `count` asynchronously after 100ms, or thinking React drops duplicate `setCount` calls blindly.
   - **Coding example:** yes

10. **`RE-010`** `[MOST ASKED]`
    - **Question:** Explain automatic state batching in React (18+): what happens inside event handlers, `Promise.then`, and `setTimeout`, and when would you intentionally opt out with `flushSync`?
    - **Difficulty:** medium
    - **Topic Tag:** state-updates
    - **What the interviewer is checking:** Knowing React batches multiple state updates across ALL async boundaries (`setTimeout`, `fetch`, promises, native listeners) into a single re-render by default, and `ReactDOM.flushSync` forces synchronous DOM commit only for rare DOM measurement/scroll needs.
    - **A common wrong answer:** Claiming React only batches updates inside synchronous synthetic click handlers and re-renders per `setState` inside `setTimeout` or `await`.
    - **Coding example:** yes

11. **`RE-011`**
    - **Question:** Why should you pass a lazy initializer `useState(() => parseExpensiveConfig())` instead of `useState(parseExpensiveConfig())`?
    - **Difficulty:** easy
    - **Topic Tag:** hooks-core
    - **What the interviewer is checking:** Knowing `useState(fn())` calls `fn()` on **every** re-render even though React ignores the returned value after mount, whereas `useState(fn)` executes `fn` only on initial render.
    - **A common wrong answer:** Believing React skips evaluating expressions inside `useState(...)` after the first render.
    - **Coding example:** yes

12. **`RE-012`**
    - **Question:** Why does mutating an array/object in place (`items.push(x); setItems(items)`) fail to trigger a React re-render?
    - **Difficulty:** easy
    - **Topic Tag:** state-updates
    - **What the interviewer is checking:** Understanding React compares previous and next state by **`Object.is` reference equality**—mutating the same reference fails to schedule a render—so immutable updates (`[...items, x]`, `.map`, `.filter`) are required.
    - **A common wrong answer:** Saying `setItems` silently merges object properties like old `this.setState`.
    - **Coding example:** yes

13. **`RE-013`**
    - **Question:** When is `useReducer` a better architectural fit than multiple `useState` calls, and how does React keep `dispatch` identity stable across renders?
    - **Difficulty:** medium
    - **Topic Tag:** hooks-core
    - **What the interviewer is checking:** Modeling correlated state transitions/state machines atomically (preventing impossible combinations like `loading: true` + `error: '...'`) and passing stable `dispatch` down without `useCallback`.
    - **A common wrong answer:** Saying `useReducer` is only useful when you want Redux dev tools or global app state.
    - **Coding example:** yes

14. **`RE-014`** `[MOST ASKED]`
    - **Question:** Compare `useRef` vs `useState`—why doesn't updating `ref.current` trigger a re-render, why shouldn't you read/write `ref.current` during render, and how do React 19 ref cleanup functions work?
    - **Difficulty:** easy
    - **Topic Tag:** hooks-core
    - **What the interviewer is checking:** Knowing `useRef` provides a persistent mutable box (`{ current }`) outside React's render-triggering cycle, avoiding render-phase side effects/tearing, and React 19 callback refs can return a cleanup function instead of receiving `null`.
    - **A common wrong answer:** Reading/mutating `renderCountRef.current++` unconditionally inside the render body or thinking `ref` resets on every re-render.
    - **Coding example:** yes
    - **Compatibility:** Callback ref cleanup functions added in React `19.0` (verified `2027-01-01` via `https://react.dev/blog/2024/12/05/react-19`).

15. **`RE-015`**
    - **Question:** Why should you generate DOM IDs for `<label htmlFor>` and `aria-describedby` with `useId()` rather than `Math.random()` or an incrementing module counter?
    - **Difficulty:** easy
    - **Topic Tag:** accessibility
    - **What the interviewer is checking:** Knowing `useId()` produces deterministic, tree-position-derived IDs that match identically between server SSR and client hydration across multiple component instances.
    - **A common wrong answer:** Using `useId()` to generate React list `key` props (keys must come from data IDs, not render tree positions).
    - **Coding example:** yes

16. **`RE-016`**
    - **Question:** Why does `<React.StrictMode>` invoke component render functions, state initializers, and `useEffect` setup+cleanup twice in development—and how do you fix bugs it exposes?
    - **Difficulty:** medium
    - **Topic Tag:** hooks-core
    - **What the interviewer is checking:** Understanding StrictMode stress-tests render purity and missing effect cleanups (especially important for React `<Activity>`/Fast Refresh/reusable state) rather than causing production bugs; never silence it by removing StrictMode.
    - **A common wrong answer:** Deleting `<StrictMode>` from `main.tsx` because `fetch()` or WebSocket setup ran twice in dev.
    - **Coding example:** yes

17. **`RE-017`**
    - **Question:** Explain React's Rules of Hooks at the implementation level—why can't hooks be called inside `if` conditions or loops?
    - **Difficulty:** medium
    - **Topic Tag:** hooks-core
    - **What the interviewer is checking:** Knowing React stores a component's hooks as a singly linked list on its **Fiber node** (`memoizedState`) matched purely by **call index order**, so conditional hooks shift slots and corrupt state across renders.
    - **A common wrong answer:** Thinking it is just an arbitrary ESLint style preference rather than how Fiber tracks hook slots.
    - **Coding example:** no

18. **`RE-018`**
    - **Question:** Compare React 18 vs React 19: what actually changed in day-to-day application development (`ref` as prop, Actions/`useActionState`, `use()`, `useOptimistic`, `<Context value>`, metadata hoisting, `forwardRef` deprecation)?
    - **Difficulty:** easy
    - **Topic Tag:** react-19
    - **What the interviewer is checking:** Separating practical React 19 ergonomics (`ref` prop without `forwardRef`, `<form action>` + `useActionState`, `use(promise)` / `use(Context)`, `<Context value=...>`, document `<title>`/`<meta>` hoisting) from server-only RSC directives.
    - **A common wrong answer:** Claiming React 19 requires using Next.js Server Components everywhere or deprecated `useState`/`useEffect`.
    - **Coding example:** yes
    - **Compatibility:** React `19.0` features (`2024-12-05`, verified `2027-01-01` via `https://react.dev/blog/2024/12/05/react-19`), plus `19.2`/`19.3` additions (`useEffectEvent`, `<Activity>`, Fragment `ref`s) via `https://react.dev/blog/2026/09/09/react-19-3`.

### Effects, Lifecycle & Basics (`RE-019` – `RE-025`)

19. **`RE-019`** `[MOST ASKED]`
    - **Question:** How does React decide whether a `useEffect` re-runs (`Object.is` per dependency), and in what exact order do setup and cleanup run across updates and unmount?
    - **Difficulty:** easy
    - **Topic Tag:** effects
    - **What the interviewer is checking:** Knowing React runs **previous cleanup** first (with old closure values) *before* running the new effect setup after commit, and runs the final cleanup on unmount.
    - **A common wrong answer:** Thinking cleanup only runs once when the component unmounts from the page.
    - **Coding example:** yes

20. **`RE-020`**
    - **Question:** Give three common cases where developers wrongly reach for `useEffect` (e.g., deriving `fullName`, filtering a list, handling a button submit) and show the direct replacement.
    - **Difficulty:** easy
    - **Topic Tag:** effects
    - **What the interviewer is checking:** Deriving values during render (`const total = ...`) instead of storing redundant derived state + effect, and keeping event side effects inside event handlers.
    - **A common wrong answer:** Keeping `filteredItems` in `useState` and synchronizing it with `useEffect([items, query])`, causing unnecessary double renders.
    - **Coding example:** yes

21. **`RE-021`** `[MOST ASKED]`
    - **Question:** Implementation exercise: Write a custom `useFetch(url)` hook (or `useEffect` fetch wrapper) that returns `{ data, loading, error }` and uses `AbortController` + cleanup so rapid `url` changes never let an older slow response overwrite newer state.
    - **Difficulty:** medium
    - **Topic Tag:** effects
    - **What the interviewer is checking:** Cancelling superseded in-flight requests via `controller.abort()` inside `useEffect` cleanup, ignoring `AbortError`, guarding against stale completions, and resetting loading/error state cleanly.
    - **A common wrong answer:** Writing `fetch(url).then(setData)` inside `useEffect([url])` with no `AbortController` or cancellation flag.
    - **Coding example:** yes

22. **`RE-022`** `[MOST ASKED]`
    - **Question:** Compare `useEffect` vs `useLayoutEffect` with respect to browser paint timing—when is `useLayoutEffect` required, and why does it emit a warning during SSR?
    - **Difficulty:** medium
    - **Topic Tag:** effects
    - **What the interviewer is checking:** Knowing `useLayoutEffect` fires **synchronously after DOM mutation and before browser paint** (preventing tooltip/popover position flicker), blocks visual painting if slow, and cannot run on the server where no layout exists.
    - **A common wrong answer:** Claiming `useLayoutEffect` runs *before* React updates the DOM, or using it for API calls.
    - **Coding example:** no (`no-run`: real browser layout/paint timing & `getBoundingClientRect` behavior)

23. **`RE-023`**
    - **Question:** Why is omitting a dependency and suppressing `react-hooks/exhaustive-deps` dangerous—what is the proper fix when a dependency changes too often?
    - **Difficulty:** medium
    - **Topic Tag:** effects
    - **What the interviewer is checking:** Fixing the root cause—moving non-reactive values inside the effect, using functional state updaters (`c => c + 1`), extracting `useEffectEvent`, or stabilizing objects/memoizing deliberately—instead of lying to the linter.
    - **A common wrong answer:** Adding `// eslint-disable-next-line react-hooks/exhaustive-deps` with `[]` so the effect only reads mount-time values forever.
    - **Coding example:** yes

24. **`RE-024`**
    - **Question:** How does React's synthetic event delegation work (`root` attachment in React 17+), and why do native `document.addEventListener` listeners sometimes interact unexpectedly with `e.stopPropagation()`?
    - **Difficulty:** medium
    - **Topic Tag:** events
    - **What the interviewer is checking:** Knowing React 17+ attaches delegated listeners to the **React root container** (not `document`), so `e.stopPropagation()` stops React/ancestor-above-root bubbling differently than `document`-level third-party capture/bubble listeners.
    - **A common wrong answer:** Thinking React attaches event listeners directly to every individual `<button>` DOM node or still attaches to `document`.
    - **Coding example:** yes

25. **`RE-025`**
    - **Question:** Compare `useInsertionEffect`, `useLayoutEffect`, and `useEffect`—who actually needs `useInsertionEffect`?
    - **Difficulty:** medium
    - **Topic Tag:** effects
    - **What the interviewer is checking:** Knowing `useInsertionEffect` runs *before* DOM mutations specifically for CSS-in-JS libraries injecting `<style>` tags before `useLayoutEffect` reads layout—application code almost never needs it.
    - **A common wrong answer:** Using `useInsertionEffect` to read `ref.current` measurements (DOM refs are not updated yet during `useInsertionEffect`).
    - **Coding example:** no

### Accessibility, Error Boundaries, Types & Basic Testing (`RE-026` – `RE-030`)

26. **`RE-026`**
    - **Question:** What errors do React Error Boundaries (`getDerivedStateFromError` / `componentDidCatch`) catch vs miss, and how do you handle async/event-handler errors alongside them?
    - **Difficulty:** easy
    - **Topic Tag:** error-handling
    - **What the interviewer is checking:** Knowing Error Boundaries catch render, lifecycle, and constructor errors in descendants—NOT async callbacks, `setTimeout`, event handlers, or errors inside the boundary itself (handle event/async errors via state or `useActionState`/rethrow into render).
    - **A common wrong answer:** Wrapping `<form onSubmit={...}>` in an Error Boundary expecting async `fetch` errors inside `onSubmit` to trigger fallback UI automatically.
    - **Coding example:** yes

27. **`RE-027`** `[MOST ASKED]`
    - **Question:** Why does React Testing Library recommend `screen.getByRole()` and `userEvent` over Enzyme shallow rendering or `data-testid` / `fireEvent`?
    - **Difficulty:** easy
    - **Topic Tag:** testing
    - **What the interviewer is checking:** Testing real accessible DOM behavior from the user's perspective (`userEvent` simulates full focus/pointer/keyboard sequences rather than single synthetic `fireEvent` calls), avoiding fragile implementation coupling to component internal state.
    - **A common wrong answer:** Asserting on mocked hook return values or internal component state variables instead of visible accessible UI output.
    - **Coding example:** yes

28. **`RE-028`**
    - **Question:** In TypeScript with React, compare `React.ReactNode`, `React.ReactElement`, `JSX.Element`, and `React.ComponentPropsWithoutRef<'button'>` when typing reusable UI components.
    - **Difficulty:** easy
    - **Topic Tag:** typescript
    - **What the interviewer is checking:** Preferring `ReactNode` for flexible `children` props, `ComponentPropsWithoutRef<'button'>` for polymorphic/native prop forwarding without `React.FC` baggage.
    - **A common wrong answer:** Typing `children: JSX.Element` (which rejects strings, numbers, arrays, fragments, and `null`) or relying on `React.FC` defaults.
    - **Coding example:** no

29. **`RE-029`**
    - **Question:** When does `React.memo(Component)` actually skip a re-render, and how do `children` or unstable object/function props silently defeat it?
    - **Difficulty:** easy
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Understanding shallow `Object.is` comparison across every prop—passing `style={{ color: 'red' }}` or inline `() => ...` creates fresh references every parent render, making `React.memo` compare slower than not using it.
    - **A common wrong answer:** Believing `React.memo` performs a deep recursive comparison of nested prop objects or stops context-triggered renders inside the child.
    - **Coding example:** yes

30. **`RE-030`**
    - **Question:** How do you manage keyboard focus safely (e.g., returning focus on modal close or focusing an error summary) in React without breaking SSR or calling `focus()` during render?
    - **Difficulty:** easy
    - **Topic Tag:** accessibility
    - **What the interviewer is checking:** Storing trigger `document.activeElement` or ref and moving focus inside commit effects/event handlers, and using `aria-live="polite"` for dynamic status announcements.
    - **A common wrong answer:** Putting `autoFocus` blindly everywhere or calling `inputRef.current.focus()` unconditionally inside the render body.
    - **Coding example:** yes

---

## Part 2: Intermediate (30 Questions — `RE-031` to `RE-060`)

### Deep Hooks, Concurrent Primitives & Modern React 19 (`RE-031` – `RE-050`)

31. **`RE-031`** `[MOST ASKED]`
    - **Question:** What causes a stale closure inside a `setInterval` or WebSocket callback in a React component, and what are three distinct ways to fix it?
    - **Difficulty:** medium
    - **Topic Tag:** hooks-patterns
    - **What the interviewer is checking:** Identifying `[]` effect capturing initial state (`count = 0`), and comparing functional updaters (`c => c + 1`), re-subscribing cleanly on deps, mutable latest-value ref (`latestRef.current`), or `useEffectEvent`.
    - **A common wrong answer:** Thinking `setCount(count + 1)` inside `setInterval` reads the latest `count` variable directly because the component re-rendered.
    - **Coding example:** yes

32. **`RE-032`**
    - **Question:** How does `useEffectEvent` (React 19.2) solve the "non-reactive logic inside `useEffect`" problem, and what strict rules forbid calling an Effect Event outside Effects?
    - **Difficulty:** medium
    - **Topic Tag:** hooks-patterns
    - **What the interviewer is checking:** Knowing `useEffectEvent` reads latest props/state (`theme`, `user`) inside an Effect without re-triggering connection/subscription setup, and **must not** be passed to child components or placed in dependency arrays.
    - **A common wrong answer:** Using `useEffectEvent` as a drop-in replacement for `useCallback` on `<button onClick>` handlers.
    - **Coding example:** yes
    - **Compatibility:** Stabilized in React `19.2` (`2025-10-01`, verified `2027-01-01` via `https://react.dev/blog/2025/10/01/react-19-2`).

33. **`RE-033`** `[MOST ASKED]`
    - **Question:** Contrast `useMemo` and `useCallback`—when do they genuinely improve performance vs add memory/comparison overhead?
    - **Difficulty:** easy
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Explaining `useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`, and manual memoization is worthwhile mainly for genuinely expensive computations (`O(n log n)` filtering) or stabilizing props passed to `React.memo` / `useEffect` dependencies (or handled automatically when React Compiler is enabled).
    - **A common wrong answer:** Saying `useCallback` speeds up JS function execution itself or prevents a component from running the inline function creation statement.
    - **Coding example:** yes

34. **`RE-034`**
    - **Question:** Design a reusable custom hook (`useDebounce` or `useToggle` / `usePrevious`)—why does each component calling the same custom hook get completely independent state?
    - **Difficulty:** easy
    - **Topic Tag:** hooks-patterns
    - **What the interviewer is checking:** Knowing custom hooks reuse *stateful logic*, not state—calling `useState`/`useRef` inside the custom hook registers separate hook slots on each consumer's Fiber node.
    - **A common wrong answer:** Assuming two components calling `useForm()` share one shared state object across the app like a store.
    - **Coding example:** yes

35. **`RE-035`**
    - **Question:** How did React 19 simplify passing `ref` to custom function components (`forwardRef` deprecation) and callback ref cleanups?
    - **Difficulty:** easy
    - **Topic Tag:** react-19
    - **What the interviewer is checking:** Passing `ref` directly inside destructured props (`function MyInput({ ref, ...props })`) in React 19+, plus returning cleanup callbacks from `<div ref={(node) => { ...; return () => ... }} />`.
    - **A common wrong answer:** Thinking `forwardRef` is still required in React 19 to pass a `ref` down to a child DOM `<input>`.
    - **Coding example:** yes

36. **`RE-036`**
    - **Question:** When should you use `useImperativeHandle`, and why should exposed ref APIs stay minimal (e.g. `focus()`, `scrollToTop()`) instead of mirroring state?
    - **Difficulty:** medium
    - **Topic Tag:** hooks-patterns
    - **What the interviewer is checking:** Exposing narrowly scoped DOM actions rather than leaking the raw child DOM node or bypassing declarative props with imperative `.setData()` methods.
    - **A common wrong answer:** Exposing `setOpen` / `setValue` via `useImperativeHandle` for normal parent-child state control that belongs in props.
    - **Coding example:** yes

37. **`RE-037`**
    - **Question:** How does `<Activity mode="hidden">` (React 19.2) differ from CSS `display: none` and conditional unmounting `{show && <Panel />}`?
    - **Difficulty:** medium
    - **Topic Tag:** react-19
    - **What the interviewer is checking:** Understanding `mode="hidden"` preserves React state and DOM nodes (hiding via `display: none`) while **cleaning up active Effects** (pausing timers/subscriptions) and deprioritizing background renders—combining state retention with clean effect suspension.
    - **A common wrong answer:** Thinking `display: none` cleans up `useEffect` subscriptions inside hidden tabs automatically, or `<Activity>` destroys component state like `{show && <Panel />}`.
    - **Coding example:** yes
    - **Compatibility:** Stabilized in React `19.2` (`2025-10-01`, verified `2027-01-01` via `https://react.dev/blog/2025/10/01/react-19-2`).

38. **`RE-038`**
    - **Question:** Why was `useSyncExternalStore` introduced for concurrent React—what is "tearing," and why shouldn't it be used for routine async API state?
    - **Difficulty:** hard
    - **Topic Tag:** concurrent-react
    - **What the interviewer is checking:** Explaining tearing (two parts of the same UI frame reading different snapshots from an external mutable store during an interrupted concurrent render), how `useSyncExternalStore` guarantees consistent synchronous snapshots by forcing synchronous fallback if mutated mid-render, and why it opts out of non-blocking Transitions.
    - **A common wrong answer:** Using `useSyncExternalStore` inside `startTransition` expecting smooth low-priority background rendering on external store changes.
    - **Coding example:** yes

39. **`RE-039`**
    - **Question:** What simplified in React 19 when rendering Context (`<ThemeContext value={...}>` vs `<ThemeContext.Provider>`), and what changed for `<Context>` inside React Server Components in React `19.3`?
    - **Difficulty:** easy
    - **Topic Tag:** context-portals
    - **What the interviewer is checking:** Knowing React `19.0+` lets `<MyContext value={...}>` render directly without `.Provider`, and React `19.3` allows rendering a Client `<Context>` directly inside a Server Component without authoring an extra client Provider wrapper.
    - **A common wrong answer:** Thinking `<Context>` can pass non-serializable callback props directly across an RSC-to-Client boundary or still writing `<MyContext.Provider>` exclusively.
    - **Coding example:** yes
    - **Compatibility:** `<Context value>` in React `19.0` (verified `2027-01-01` via `https://react.dev/blog/2024/12/05/react-19`); direct `<Context>` in RSC in React `19.3` (`[NEW <1yr]`, verified `2027-01-01` via `https://react.dev/blog/2026/09/09/react-19-3`).

40. **`RE-040`**
    - **Question:** `[FRAMEWORK-SPECIFIC]` Compare React Router data `loader`/`action` routes against fetching inside `useEffect`—how do route loaders prevent request waterfalls and simplify stale-state/revalidation bugs?
    - **Difficulty:** medium
    - **Topic Tag:** architecture
    - **What the interviewer is checking:** Knowing router loaders start fetching in parallel *at navigation transition time* before nested child components mount (eliminating fetch-on-render waterfalls), handle pending/error boundaries cleanly, and trigger automatic revalidation after route `action` mutations.
    - **A common wrong answer:** Assuming fetching in `useEffect` inside nested route components runs in parallel with parent route mounts before data returns.
    - **Coding example:** no (`no-run`: `[FRAMEWORK-SPECIFIC]` React Router data router loader/action setup)

41. **`RE-041`** `[MOST ASKED]`
    - **Question:** Deep dive into `useTransition` and async `startTransition` Actions: how do concurrent renders interrupt, avoid tearing, rollback or track `isPending` on async errors, and why must controlled `<input>` values stay outside transitions?
    - **Difficulty:** hard
    - **Topic Tag:** concurrent-react
    - **What the interviewer is checking:** Explaining priority interruption (high-priority typing rebases urgent input state over discarded `workInProgress` transition trees), React 19 async `startTransition(async () => ...)` keeping `isPending: true` across awaited actions, error boundary surfacing on thrown async errors, and why wrapping controlled input state in `startTransition` causes lag/dropped characters.
    - **A common wrong answer:** Wrapping `setQuery(e.target.value)` itself inside `startTransition`, or assuming `startTransition` spawns background worker threads or catches async errors automatically without an Error Boundary.
    - **Coding example:** yes
    - **Compatibility:** Async `startTransition` Actions added in React `19.0` (verified `2027-01-01` via `https://react.dev/blog/2024/12/05/react-19`).

42. **`RE-042`**
    - **Question:** Compare `useDeferredValue(query)` against traditional `debounce(fn, 300)`—when do you combine them vs prefer `useDeferredValue`?
    - **Difficulty:** medium
    - **Topic Tag:** concurrent-react
    - **What the interviewer is checking:** Knowing `useDeferredValue` has **no fixed timer delay** (fast CPUs update immediately; slow rendering is interruptible without dropping keystrokes), whereas network calls still benefit from explicit debouncing/aborting to reduce server load.
    - **A common wrong answer:** Saying `useDeferredValue` debounces HTTP API calls on a fixed 300ms timer.
    - **Coding example:** yes

43. **`RE-043`**
    - **Question:** Deep dive into `<Suspense>` waterfalls, pre-warming, and boundary granularity: why does lazy child fetching create sequential network waterfalls, and how do "render-as-you-fetch" / sibling pre-warming fix it?
    - **Difficulty:** hard
    - **Topic Tag:** suspense-async
    - **What the interviewer is checking:** Tracing sequential waterfalls when suspended branches delay rendering child fetches, preloading data promises at event/route entry ("render-as-you-fetch") with `use()` + `<Suspense>`, pairing Error Boundaries for rejected promises, and knowing React 19 pre-warms suspended sibling elements vs blocking earlier versions.
    - **A common wrong answer:** Putting every nested child's fetch inside its own component assuming `<Suspense>` magically parallelizes unmounted child data calls.
    - **Coding example:** yes

44. **`RE-044`**
    - **Question:** How does the React 19 `use()` API differ from standard Hooks (`useState`/`useContext`) regarding conditional calls inside `if` blocks or loops?
    - **Difficulty:** medium
    - **Topic Tag:** react-19
    - **What the interviewer is checking:** Knowing `use(promise)` and `use(Context)` **can be called conditionally** inside `if`/loops (unlike `use*` hooks), and when given a Promise created during/before render it suspends to the nearest `<Suspense>` boundary—avoid creating an uncached new Promise directly inside the client component body on every render!
    - **A common wrong answer:** Creating `const p = fetch('/api/user')` directly inside the client render body and passing `p` to `use(p)` (infinite suspend loop!).
    - **Coding example:** yes

45. **`RE-045`**
    - **Question:** How does `useActionState` integrate with React 19 `<form action={fn}>` for pending state, validation errors, and progressive enhancement?
    - **Difficulty:** medium
    - **Topic Tag:** forms
    - **What the interviewer is checking:** Knowing `[state, formAction, isPending] = useActionState(actionFn, initialState)` automatically tracks async submission `isPending` cleanly without manual `try/catch/finally setLoading(false)` boilerplate, passing `(prevState, formData)` to the action.
    - **A common wrong answer:** Still manually adding `e.preventDefault()`, `setLoading(true)`, and forgetting `try/finally` around `formAction`.
    - **Coding example:** yes

46. **`RE-046`**
    - **Question:** Why does `useFormStatus()` return `{ pending: false }` if called in the *same* component that renders `<form action={...}>`?
    - **Difficulty:** easy
    - **Topic Tag:** forms
    - **What the interviewer is checking:** Knowing `useFormStatus` reads status of a **parent** `<form>` above it in the React tree, so the submit `<Button>` must be extracted into a child component inside `<form>`.
    - **A common wrong answer:** Calling `useFormStatus()` at the top of `SignupForm` right above `<form>` and wondering why `pending` stays `false`.
    - **Coding example:** yes

47. **`RE-047`**
    - **Question:** How does `useOptimistic` provide instant optimistic UI updates during an async action, and how does it revert automatically when the Transition finishes or fails?
    - **Difficulty:** medium
    - **Topic Tag:** react-19
    - **What the interviewer is checking:** Understanding `optimisticValue` mirrors base `state` whenever no Transition is active, temporarily overlays optimistic updates during an active `startTransition`/action, and automatically rolls back to canonical server state when the async action throws or settles.
    - **A common wrong answer:** Mutating base `useState` optimistically without rollback error handling and leaving ghost unsaved items on network failure.
    - **Coding example:** yes

48. **`RE-048`**
    - **Question:** How does `createPortal` render UI outside a parent's DOM hierarchy (escaping `overflow: hidden` / `z-index` stacking contexts), and what React behaviors still propagate across the portal boundary (synthetic events and Context)?
    - **Difficulty:** medium
    - **Topic Tag:** context-portals
    - **What the interviewer is checking:** Knowing `createPortal(children, domNode)` mounts real DOM nodes into e.g. `document.body` while keeping **React Fiber parenthood** intact—so Context values still resolve from React ancestors and React `onClick` synthetic events bubble up the React tree (even though DOM `event.target` lives outside the parent DOM container).
    - **A common wrong answer:** Assuming clicking inside a `document.body` portal modal never triggers `onClick` handlers on a React ancestor `<div>` above the portal call, or thinking portals lose access to `ThemeContext`.
    - **Coding example:** yes

49. **`RE-049`**
    - **Question:** Compare Higher-Order Components (HOCs), render props, and custom hooks—why did hooks replace most HOC/render-prop libraries, and when can HOCs or render props still appear cleanly?
    - **Difficulty:** medium
    - **Topic Tag:** patterns
    - **What the interviewer is checking:** Understanding why HOCs suffered wrapper hell, prop-name collisions, and static-typing/ref-forwarding friction, whereas custom hooks compose flatly without wrapper Fibers—while render props still shine for JSX slot delegation (virtualizers/menus) and legacy HOCs remain in class compatibility layers.
    - **A common wrong answer:** Saying custom hooks inject shared component JSX or completely replace render-prop UI slot inversion (`children={(row) => ...}`).
    - **Coding example:** yes

50. **`RE-050`**
    - **Question:** Deep dive into React DOM XSS & Trusted Types (`19.3`): why do `javascript:` URLs in `href`, unescaped HTML in `dangerouslySetInnerHTML`, and SVG/script injection bypass JSX escaping, and how do CSP + React Trusted Types enforce sink safety?
    - **Difficulty:** hard
    - **Topic Tag:** security
    - **What the interviewer is checking:** Explaining JSX text/attribute escaping doesn't validate URL schemes (`javascript:alert(1)` in `<a href>` executes on click; React emits warnings and plans blocks), SSR JSON script hydration escaping (`<` -> `\u003c`), and React `19.3` passing native `TrustedHTML`/`TrustedScript` policy objects into `dangerouslySetInnerHTML`/`<script>` under `require-trusted-types-for 'script'`.
    - **A common wrong answer:** Claiming React neutralizes `href={userUrl}` and serialized `window.__INITIAL_DATA__` automatically against XSS.
    - **Coding example:** yes
    - **Compatibility:** Native Trusted Types support added in React `19.3` (`[NEW <1yr]`, verified `2027-01-01` via `https://react.dev/blog/2026/09/09/react-19-3`).

### State Management, Data Fetching & Routing (`RE-051` – `RE-060`)

51. **`RE-051`** `[MOST ASKED]`
    - **Question:** Deep dive into Context fan-out: why does `useContext` bypass intermediate `React.memo` barriers, how do split `State`/`Dispatch` contexts + `children` composition minimize renders, and when do atomic external selectors beat Context?
    - **Difficulty:** hard
    - **Topic Tag:** state-management
    - **What the interviewer is checking:** Explaining Context updates notify consumers directly via Fiber dependency tracking regardless of `React.memo` ancestors (unlike props), why splitting volatile state from stable `dispatch` and memoizing `value` stops unrelated re-renders, and why high-frequency fine-grained slices (e.g., 500 table cells reading 1 key each) still need `useSyncExternalStore`/Zustand/Redux selectors.
    - **A common wrong answer:** Believing Context only re-renders consumers whose specific destructured field changed, or assuming `React.memo` on `<Layout>` stops `useContext` consumers beneath it from rendering.
    - **Coding example:** yes

52. **`RE-052`** `[MOST ASKED]`
    - **Question:** How do you separate **client UI state** (Zustand / Redux Toolkit / local state) from **server cache state** (TanStack Query), and why is storing fetched API arrays inside global Redux/Context often problematic?
    - **Difficulty:** medium
    - **Topic Tag:** state-management
    - **What the interviewer is checking:** Distinguishing asynchronous remote snapshots (caching, deduplication, stale-while-revalidate, background refetch, optimistic rollback) from synchronous client state (modals, multi-step wizard drafts, selections).
    - **A common wrong answer:** Re-building manual loading/error/caching flags and `useEffect` fetchers for every endpoint inside Redux or Context.
    - **Coding example:** no

53. **`RE-053`**
    - **Question:** Compare Zustand's atomic selector subscriptions against Redux Toolkit (`createSlice`) and React Context—when does each choice make sense in a team codebase?
    - **Difficulty:** medium
    - **Topic Tag:** state-management
    - **What the interviewer is checking:** Knowing Zustand offers tiny boilerplate and fine-grained `useStore(s => s.count)` selector re-renders via `useSyncExternalStore`; Redux Toolkit enforces explicit action/event traceability, middleware, and normalized entity adapters at larger scales; Context fits low-frequency DI (`theme`, `auth`, `locale`).
    - **A common wrong answer:** Calling Zustand without a selector (`const state = useStore()`) and accidentally subscribing the component to the entire store.
    - **Coding example:** no

54. **`RE-054`**
    - **Question:** When should filter/pagination/tab state live in **URL search parameters** (`useSearchParams`) rather than `useState` or Zustand?
    - **Difficulty:** easy
    - **Topic Tag:** state-management
    - **What the interviewer is checking:** Keeping shareable, bookmarkable, back/forward-navigable UI state (`?q=react&page=2&sort=price`) in the URL as single source of truth instead of duplicating it in React state and syncing with effects.
    - **A common wrong answer:** Storing `page` and `filter` in `useState` and manually pushing URL changes inside `useEffect` (causing loops/back-button bugs).
    - **Coding example:** no

55. **`RE-055`**
    - **Question:** How do `React.lazy()` and `<Suspense>` split heavy client widgets (charts, editors) into separate chunks, and what happens without an Error Boundary if chunk loading fails?
    - **Difficulty:** easy
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Using `React.lazy(() => import('./HeavyChart'))` inside `<ErrorBoundary><Suspense fallback={...}>` so offline network errors on chunk fetches show graceful retry UI instead of crashing the whole app.
    - **A common wrong answer:** Calling `React.lazy()` *inside* a component render function (re-creating a lazy wrapper and resetting state every render!).
    - **Coding example:** yes

56. **`RE-056`**
    - **Question:** Why should relational entities in complex state often be normalized by ID (`byId` + `ids`), and when should derived totals/filtered lists stay computed rather than stored in state?
    - **Difficulty:** medium
    - **Topic Tag:** state-management
    - **What the interviewer is checking:** Avoiding duplicated/stale synchronized copies (`selectedItem` object vs `selectedItemId` pointing into `items`) so updates in one place never drift out of sync.
    - **A common wrong answer:** Storing both `items` array AND `selectedItem` copy in state and forgetting to update `selectedItem` when `items` updates.
    - **Coding example:** yes

57. **`RE-057`**
    - **Question:** How do you structure schema validation (`Zod`) in React forms alongside field-level errors and server validation errors without duplicating validation rules?
    - **Difficulty:** medium
    - **Topic Tag:** forms
    - **What the interviewer is checking:** Sharing one `Zod` schema between client pre-checks and server actions/API handlers, mapping `safeParse` field errors cleanly onto `aria-invalid` + `aria-describedby` error messages.
    - **A common wrong answer:** Writing separate imperative `if (!email.includes('@'))` checks in client `useState` that drift from backend validation rules.
    - **Coding example:** yes

58. **`RE-058`**
    - **Question:** What happens if a module-level singleton store (`let store = ...` or `createStore()`) is imported directly in an SSR/RSC React application serving concurrent users?
    - **Difficulty:** hard
    - **Topic Tag:** state-management
    - **What the interviewer is checking:** Catching cross-request data leaks (User A's data leaking into User B's SSR HTML response) because Node server module scope is shared across requests; external stores in SSR must be instantiated **per request** inside Context.
    - **A common wrong answer:** Calling `create(...)` global stores in Next.js/SSR and hydrating user-specific server data into module globals.
    - **Coding example:** yes

59. **`RE-059`**
    - **Question:** Compare optimistic mutation UX via `useOptimistic` vs TanStack Query `onMutate` / `invalidateQueries`—when do you need cache invalidation beyond local transition state?
    - **Difficulty:** medium
    - **Topic Tag:** state-management
    - **What the interviewer is checking:** Knowing `useOptimistic` wraps Transitions/Actions locally cleanly, while a query cache handles cross-page shared server lists, background synchronization, and multi-query invalidations (`['todos']`, `['stats']`).
    - **A common wrong answer:** Expecting `useOptimistic` inside one card component to automatically update unrelated cached lists elsewhere in the app without shared state/cache invalidation.
    - **Coding example:** no

60. **`RE-060`**
    - **Question:** How do you safely compose a reusable `<Select>` or `<Tabs>` compound component API (via Context + `useId`) instead of passing 18 boolean configuration props?
    - **Difficulty:** medium
    - **Topic Tag:** patterns
    - **What the interviewer is checking:** Applying the Compound Component pattern (`<Tabs><Tabs.List><Tabs.Trigger /><Tabs.Content /></Tabs>`) with implicit Context coordination and accessible ARIA linkage (`role="tablist"`, `aria-controls`).
    - **A common wrong answer:** Adding prop bloat (`tabTitle1`, `tabIcon1`, `onTab1Click`, `hideHeaderBorder`) onto a monolithic `<Tabs>` wrapper.
    - **Coding example:** yes

---

## Part 3: Advanced & Real-World (30 Questions — `RE-061` to `RE-090`)

### Fiber Internals, React Compiler, SSR & RSC (`RE-061` – `RE-070`)

61. **`RE-061`** `[MOST ASKED]`
    - **Question:** Explain React Fiber's two-phase architecture (Render phase vs Commit phase): why can Render be paused or restarted, while Commit must always run synchronously?
    - **Difficulty:** hard
    - **Topic Tag:** internals-fiber
    - **What the interviewer is checking:** Understanding Fiber represents a linked tree (`child`, `sibling`, `return`) of units of work; Render computes diffs (`current` vs `workInProgress` double-buffer) and can yield/abort in Concurrent features, whereas Commit applies DOM mutations and effects atomically so the user never sees half-updated DOM.
    - **A common wrong answer:** Thinking Fiber is a browser multi-threading Web Worker or that React mutates real DOM nodes incrementally during the Render phase.
    - **Coding example:** no

62. **`RE-062`**
    - **Question:** How does React prioritize updates via Fiber **Lanes** (e.g., typing vs Transitions), and how does it prevent low-priority background work from starving indefinitely?
    - **Difficulty:** hard
    - **Topic Tag:** internals-fiber
    - **What the interviewer is checking:** Knowing Lanes use bitmasks for priority levels (`SyncLane`, `InputContinuousLane`, `DefaultLane`, `TransitionLane`, `IdleLane`), higher-priority updates interrupt lower-priority renders (`workInProgress` is discarded and rebased cleanly), and expiration timestamps guarantee eventual commit without starvation.
    - **A common wrong answer:** Assuming lower-priority updates run on background OS threads in parallel or drop state updates completely when interrupted.
    - **Coding example:** no

63. **`RE-063`**
    - **Question:** How does React's diffing heuristic achieve `O(n)` reconciliation instead of `O(n^3)` tree diffing, and what happens when an element changes its root `type` (`<div>` -> `<section>`) at the same tree position?
    - **Difficulty:** medium
    - **Topic Tag:** reconciliation-keys
    - **What the interviewer is checking:** Explaining React's two core heuristics (different types tear down and rebuild the entire subtree; stable sibling keys match elements across reorders) instead of running general `O(n^3)` tree edit distance.
    - **A common wrong answer:** Thinking React diffs two different container element types (`<div>` vs `<section>`) in place while preserving nested child input DOM state.
    - **Coding example:** yes

64. **`RE-064`** `[MOST ASKED]`
    - **Question:** What does the **React Compiler (`1.0`, Oct `2025`)** actually optimize automatically, and under what conditions does it bail out of memoizing a component or hook?
    - **Difficulty:** hard
    - **Topic Tag:** react-compiler
    - **What the interviewer is checking:** Explaining build-time AST analysis caching granular reactive expressions (`memoCache`) without manual `useMemo`/`useCallback`/`React.memo`, and bailing out safely whenever Rules of React are violated (mutating props/globals, reading refs in render, dynamic `try/catch` or `eval` hazards, conditional hooks).
    - **A common wrong answer:** Believing React Compiler replaces `useState`/`useEffect` with Signals or fixes code that mutates prop objects in place.
    - **Coding example:** no
    - **Compatibility:** React Compiler `v1.0` released `2025-10-07` (verified `2027-01-01` via `https://react.dev/blog/2025/10/07/react-compiler-1`); pairs with `eslint-plugin-react-hooks` lint rules.

65. **`RE-065`**
    - **Question:** When React Compiler is enabled in a project, do you ever still write manual `useMemo` or `useCallback`—and why can premature removal break legacy library hooks?
    - **Difficulty:** medium
    - **Topic Tag:** react-compiler
    - **What the interviewer is checking:** Knowing explicit `useMemo`/`useCallback` remain useful as explicit guarantees for effect dependency stability in edge cases or compiler-opted-out files, and upgrading gradually requires verifying Rules of React compliance first.
    - **A common wrong answer:** Deleting every `useMemo` across an unverified codebase before enabling/verifying the compiler plugin.
    - **Coding example:** yes

66. **`RE-066`**
    - **Question:** Walk through **Streaming SSR** (`renderToPipeableStream`) and **Selective Hydration**: how does `<Suspense>` unblock TTFB and prioritize hydrating whichever widget the user clicks first?
    - **Difficulty:** hard
    - **Topic Tag:** ssr-hydration
    - **What the interviewer is checking:** Knowing Streaming SSR flushes the static shell + `<Suspense>` fallbacks immediately, streams resolved HTML chunks + inline `<script>` swaps later, and Selective Hydration replays/prioritizes hydration on the clicked `<Suspense>` boundary before other idle sections.
    - **A common wrong answer:** Thinking SSR must block the entire HTML HTTP response until every slow database call finishes, and hydrate the whole page top-to-bottom in one blocking chunk.
    - **Coding example:** no (`no-run`: streaming pipeable stream + browser selective hydration prioritization)

67. **`RE-067`** `[MOST ASKED]`
    - **Question:** Why do **hydration mismatches** occur in SSR React apps (`Date.now()`, `typeof window`, invalid HTML like `<p><div>`, browser extensions), and what happens in React 19 when a mismatch occurs?
    - **Difficulty:** medium
    - **Topic Tag:** ssr-hydration
    - **What the interviewer is checking:** Explaining initial client render must produce the exact HTML emitted by the server; mismatches trigger dev error diffs (`owner stack` / consolidated diff in React 19) and force client subtree recovery (hurting CLS/perf)—fixed cleanly via consistent server/client inputs, `useSyncExternalStore` / `useEffect` / `browser()` (`19.3`).
    - **A common wrong answer:** Suppressing every mismatch blindly with `suppressHydrationWarning` on entire wrapper `<div>`s (it only applies 1 level deep to text/attributes like timestamps).
    - **Coding example:** yes

68. **`RE-068`** `[MOST ASKED]`
    - **Question:** Explain **React Server Components (RSC)** vs SSR Client Components (`'use client'`): why doesn't an RSC's JS bundle ship to the browser, and what props cannot cross the Server -> Client serialization boundary?
    - **Difficulty:** hard
    - **Topic Tag:** rsc-architecture
    - **What the interviewer is checking:** Understanding RSC executes only on the server/build and streams a serialized UI tree (not JS component code), whereas `'use client'` components STILL SSR to HTML *and* ship JS for hydration; functions, class instances, DOM nodes, and Symbols aren't serializable across `'use client'` boundaries (unlike Promises/React elements/plain data). Also note React `19.3` allows rendering a Client Context directly inside an RSC without a custom wrapper provider.
    - **A common wrong answer:** Confusing "Client Component (`'use client'`)" with "skipped during SSR" or thinking `'use client'` means "only runs in the browser."
    - **Coding example:** no

69. **`RE-069`**
    - **Question:** `[FRAMEWORK-SPECIFIC]` How does the **"donut pattern"** (`<ClientWrapper>{serverChild}</ClientWrapper>`) keep heavy Server Components free of client JS bundles even when wrapped in interactive Client state?
    - **Difficulty:** medium
    - **Topic Tag:** rsc-architecture
    - **What the interviewer is checking:** Passing already-rendered Server Component output via `children`/slot props into a `'use client'` wrapper avoids tainting the child with `'use client'` (unlike importing a Server Component directly inside a `'use client'` module, which converts it into a Client Component).
    - **A common wrong answer:** Importing a heavy DB/Markdown Server Component directly inside a `'use client'` accordion file and assuming it still runs on the server.
    - **Coding example:** no (`no-run`: `[FRAMEWORK-SPECIFIC]` Next.js / RSC bundler module-graph behavior)

70. **`RE-070`**
    - **Question:** `[FRAMEWORK-SPECIFIC]` What security assumptions fail when developers forget **Server Actions** are public HTTP POST endpoints (authorization, CSRF, input validation, over-posting)?
    - **Difficulty:** hard
    - **Topic Tag:** security
    - **What the interviewer is checking:** Knowing `'use server'` exports create callable POST endpoints reachable directly outside the UI; every Server Action must re-verify authentication, ownership/RBAC, and Zod input schemas inside the action itself, never trusting hidden form inputs or client props.
    - **A common wrong answer:** Assuming a Server Action only runs for admin users because the `<AdminButton>` calling it is conditionally rendered on the client.
    - **Coding example:** no (`no-run`: `[FRAMEWORK-SPECIFIC]` Next.js App Router Server Action endpoint security)

### Architecture, Performance, Testing & Accessibility (`RE-071` – `RE-078`)

71. **`RE-071`**
    - **Question:** Walk through how you diagnose a sluggish React dashboard using **React DevTools Profiler** (and React 19.2 Performance Tracks) rather than guessing with `useMemo`.
    - **Difficulty:** medium
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Recording real interaction flamegraphs, enabling "Highlight updates / why did this render?", separating render-phase JS cost from commit/paint DOM size (`> 5,000` nodes), and applying structural splits/virtualization before memo micro-tweaks.
    - **A common wrong answer:** Wrapping every component in `React.memo` blindly before measuring whether render time or DOM node count is the bottleneck.
    - **Coding example:** no (`no-run`: DevTools Profiler GUI flamegraph inspection)

72. **`RE-072`**
    - **Question:** How does list **virtualization (windowing)** keep scrolling 60 FPS on a 10,000-row table, and what breaks (`Ctrl+F`, variable heights, screen-reader counts) when you virtualize?
    - **Difficulty:** medium
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Mounting only the visible viewport slice + overscan buffer (`O(viewport)` DOM nodes instead of `O(N)`), while accounting for `aria-rowcount`/`aria-rowindex`, dynamic row measurements, and native browser find-in-page limitations.
    - **A common wrong answer:** Applying `React.memo` to 10,000 mounted `<tr>` rows expecting initial mount and browser CSS layout/paint to suddenly become fast.
    - **Coding example:** yes

73. **`RE-073`**
    - **Question:** Compare two strategies to prevent high-frequency updates (e.g., mouse coordinates, scroll position, live ticker) from re-rendering the entire page tree.
    - **Difficulty:** medium
    - **Topic Tag:** performance
    - **What the interviewer is checking:** Isolating high-frequency state in the lowest leaf (or subscribing via `useSyncExternalStore` / external CSS variables / `requestAnimationFrame` refs for pure visual transforms) instead of storing live cursor coordinates in a root Context.
    - **A common wrong answer:** Storing `mouseX` and `mouseY` in a top-level Context Provider wrapping the whole app.
    - **Coding example:** yes

74. **`RE-074`**
    - **Question:** How do you test custom hooks, debounced async searches, and loading/error transitions cleanly in `@testing-library/react` (`findBy*`, `waitFor`, `vi.useFakeTimers` / MSW)?
    - **Difficulty:** medium
    - **Topic Tag:** testing
    - **What the interviewer is checking:** Avoiding `act(...)` warnings by awaiting `findBy*` / `userEvent`, mocking network edges via MSW/injected fetcher rather than patching internal hooks, and using `renderHook` only for genuinely standalone headless hooks.
    - **A common wrong answer:** Wrapping manual `setTimeout` sleeps inside tests or mocking `useState` / `useEffect` directly.
    - **Coding example:** yes

75. **`RE-075`**
    - **Question:** How do you test an **Error Boundary** and failure recovery (reset/retry button) cleanly with React Testing Library without polluting test output or missing uncaught errors?
    - **Difficulty:** medium
    - **Topic Tag:** testing
    - **What the interviewer is checking:** Throwing inside a controlled test child component, verifying fallback UI renders, then fixing the mock/condition and clicking Retry (`resetErrorBoundary` / key reset) to confirm recovery back to normal UI.
    - **A common wrong answer:** Testing only the happy path or mocking the `ErrorBoundary` component out so fallback/reset transitions are never exercised.
    - **Coding example:** yes

76. **`RE-076`**
    - **Question:** Build an accessible modal/dialog or combobox pattern in React: what keyboard behaviors (`Escape`, focus trap/return, `Tab`, `aria-modal`, `aria-expanded`) are mandatory?
    - **Difficulty:** medium
    - **Topic Tag:** accessibility
    - **What the interviewer is checking:** Managing initial focus, `Escape` dismissal, preventing background tabbing/screen-reader reading (`inert` / focus trap), returning focus to the trigger button on close, and avoiding custom clickable `<div onClick>` controls without keyboard/role support.
    - **A common wrong answer:** Rendering `<div className="modal" onClick={close}>` with no `role="dialog"`, no `Escape` key handler, and no focus restoration.
    - **Coding example:** yes

77. **`RE-077`**
    - **Question:** What makes `React.cloneElement` / `Children.toArray` fragile in modern React, and how do Context + render props or `children` arrays replace them?
    - **Difficulty:** medium
    - **Topic Tag:** patterns
    - **What the interviewer is checking:** Knowing `cloneElement` breaks silently when a consumer wraps children in a helper component or Fragment (losing implicit prop injection) and fails across Server/Client boundaries, whereas Context or explicit render functions compose predictably.
    - **A common wrong answer:** Injecting `isActive` or `onSelect` via `React.Children.map` + `cloneElement` assuming direct children are always raw `<Tab>` elements.
    - **Coding example:** yes

78. **`RE-078`**
    - **Question:** Why does bundling two copies of `react` in a monorepo or micro-frontend setup throw `Invalid hook call` even when Hooks are called correctly at top level?
    - **Difficulty:** hard
    - **Topic Tag:** architecture
    - **What the interviewer is checking:** Explaining React's internal `ReactSharedInternals` dispatcher singleton lives on the `react` module instance used by `react-dom`; if a shared UI package bundles its own duplicate `react`, the dispatcher read by the hook is `null`.
    - **A common wrong answer:** Blaming `"use client"` directives or React version syntax instead of checking `peerDependencies` and duplicate bundled `react` instances (`npm ls react`).
    - **Coding example:** no (`no-run`: bundler / `node_modules` duplicate singleton resolution)

### Real-World Debugging Scenarios (`RE-079` – `RE-090`)

79. **`RE-079`** `[MOST ASKED]`
    - **Question:** Scenario: Adding `filters` to a `useEffect` dependency array sends the browser into an infinite API request loop (`filters` is built as `{ status, sort }` or defaulted as `options = {}` in the parent). Diagnose and fix cleanly.
    - **Difficulty:** easy
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Spotting new object reference identity on every parent render (`{}` !== `{}`) triggering `useEffect` -> `setState` -> re-render -> new `{}`; fix by primitive deps, destructuring fields, or `useMemo` on the caller's object.
    - **A common wrong answer:** Removing `filters` from the `useEffect` dependency array and silencing ESLint instead of stabilizing/narrowing the dependency.
    - **Coding example:** yes

80. **`RE-080`**
    - **Question:** Implementation exercise: Build a reusable `useInfiniteScroll` hook or cursor-paginated feed using `IntersectionObserver`—how do you guard against duplicate page triggers while fetching and disconnect observers cleanly on unmount?
    - **Difficulty:** medium
    - **Topic Tag:** implementation
    - **What the interviewer is checking:** Observing a sentinel element with `IntersectionObserver`, deduplicating in-flight/already-loaded cursors via `isLoading` / `hasMore` guards or `AbortController`, and calling `observer.disconnect()` in cleanup.
    - **A common wrong answer:** Attaching an unthrottled `window.addEventListener('scroll', ...)` without cleanup or firing duplicate `page=2` requests before the first response arrives.
    - **Coding example:** yes

81. **`RE-081`** `[MOST ASKED]`
    - **Question:** Scenario: Every time the user types ONE character into an `<input>`, the input loses focus and its cursor resets (and child state wipes). Inspecting the parent reveals `function SearchBox() { ... }` defined *inside* `DashboardPage`. Diagnose and fix.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Explaining each render creates a brand-new `SearchBox` function reference (`prevType !== nextType`), so React unmounts the old `<SearchBox />` DOM input (destroying focus and local state) and mounts a fresh one; move `SearchBox` to top-level module scope.
    - **A common wrong answer:** Adding `key="search"` or wrapping the inner function in `useCallback` instead of lifting the component declaration outside the parent component.
    - **Coding example:** yes

82. **`RE-082`**
    - **Question:** Scenario: Toggling dark mode inside a root `AppContext` freezes a 500-chart dashboard for 180ms even though every `<SalesChart>` is wrapped in `React.memo` and only reads `user` from `AppContext`. Diagnose via Profiler and fix cleanly.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Recognizing `React.memo` does **not** shield consumers from Context changes—because `AppContext` combines `user`, `theme`, and inline handlers in one object, changing `theme` re-renders every `useContext(AppContext)` consumer; split `ThemeContext` from `UserContext` cleanly.
    - **A common wrong answer:** Adding custom `(prev, next) => true` comparators onto `React.memo` (which still doesn't bypass `useContext` subscription triggers).
    - **Coding example:** yes

83. **`RE-083`**
    - **Question:** Scenario: An `<EditUserModal user={selectedUser} />` initializes `const [email, setEmail] = useState(selectedUser.email)`. Clicking another user in the sidebar opens the modal still showing the first user's email. Compare two clean fixes.
    - **Difficulty:** easy
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Recognizing `useState` initial values are ignored on subsequent re-renders; fixing cleanly by passing `key={selectedUser.id}` on `<EditUserModal>` (or adjusting draft state only when needed without effect waterfalls).
    - **A common wrong answer:** Trying to call `setEmail(selectedUser.email)` unconditionally in the render body (infinite render loop) or stacking redundant `useEffect` reset chains.
    - **Coding example:** yes

84. **`RE-084`**
    - **Question:** Scenario: An SSR page renders cleanly in client-only Storybook, yet fails hydration in Next.js because rich markdown puts a `<div>` inside a `<p>` or a browser extension injects extra nodes before React hydrates. Diagnose how DOM auto-correction triggers mismatch errors.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Understanding HTML parser invalid-nesting recovery (`<p><div>` closes `<p>` early on client HTML parse vs SSR React VDOM expectations) and third-party root mutations causing React node-tree divergence; inspect browser DevTools diff and keep React mount roots clean (`createPortal` / valid HTML blocks).
    - **A common wrong answer:** Scattering `suppressHydrationWarning` across wrapper containers (`suppressHydrationWarning` never suppresses structural child/tag mismatches).
    - **Coding example:** no (`no-run`: browser HTML parser / third-party DOM mutation mismatch)

85. **`RE-085`**
    - **Question:** Scenario: Switching across analytics tabs increases JS heap memory by 40MB per tab switch until the browser tab crashes—retained by an uncleaned `ResizeObserver`, `window` listener, or third-party chart instance holding a large dataset closure. Diagnose via Heap Snapshot and fix.
    - **Difficulty:** hard
    - **Topic Tag:** memory-leaks
    - **What the interviewer is checking:** Spotting leaked external subscriptions (`ResizeObserver.disconnect()`, `chart.destroy()`, `window.removeEventListener`) missing in `useEffect` / ref cleanups and verifying Detached DOM nodes via Chrome DevTools Retainers tree.
    - **A common wrong answer:** Blaming React's Fiber tree for keeping unmounted component closures alive permanently without checking external DOM/window/observer references.
    - **Coding example:** yes

86. **`RE-086`**
    - **Question:** Scenario: A 3,000-row filtered catalog lags badly on every keystroke in the search box (`setQuery` triggers immediate re-filtering of 3,000 rich cards). How do you diagnose and restore snappy typing without hiding results unnecessarily?
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Keeping `query` input immediate while deferring the expensive list render via `useDeferredValue(query)` + memoized `<ProductList query={deferredQuery} />` (or virtualization when DOM node count dominates).
    - **A common wrong answer:** Putting `useDeferredValue` on the search box without memoizing `<ProductList />`, so `<ProductList />` still re-renders synchronously on every keystroke anyway!
    - **Coding example:** yes

87. **`RE-087`**
    - **Question:** Scenario: A user types into an `<input value={draft}>`, receives a controlled-to-uncontrolled warning when clearing the form via `setForm({})`, or loses input state when a sibling modal toggles. Diagnose both bugs cleanly.
    - **Difficulty:** easy
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Fixing `setForm({ name: '' })` so controlled `value` never becomes `undefined`, and checking conditional JSX structure (`flag ? <Dialog><Input /></Dialog> : <Input />`) so React doesn't change tree position/type on modal toggle.
    - **A common wrong answer:** Silencing `value={draft || ''}` while still returning different element tree shapes across branches without understanding why local child state wiped.
    - **Coding example:** yes

88. **`RE-088`**
    - **Question:** Scenario: A WebSocket chat room connects inside `useEffect([roomId])`, and `onMessage` appends incoming messages using `setMessages([...messages, msg])`—losing messages and triggering reconnect storms when `messages` changes. Fix cleanly.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Separating `roomId` socket lifecycle from `messages` updates by using functional state updater `setMessages(prev => [...prev, msg])` (and `useEffectEvent` for non-reactive props like `muted`), plus closing `ws.close()` in cleanup.
    - **A common wrong answer:** Adding `messages` to the `useEffect([roomId, messages])` dependency array, opening and closing a brand-new WebSocket on every incoming message.
    - **Coding example:** yes

89. **`RE-089`**
    - **Question:** Scenario: A button triggers an optimistic "Like" update via `useOptimistic` or manual state, the network POST fails with `500`, and React's UI either stays stuck showing "Liked" or fails silently. Diagnose why and fix properly.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Knowing `useOptimistic` requires updating inside a Transition/Action and naturally reverts to base server state when the async error completes (while the app must catch the error to surface a user-visible alert/toast), vs manual `useState` needing explicit rollback in `catch`.
    - **A common wrong answer:** Calling `addOptimistic()` outside `startTransition` (throws warning / fails to revert) or forgetting rollback + error toast on failure.
    - **Coding example:** yes

90. **`RE-090`**
    - **Question:** Scenario: `[FRAMEWORK-SPECIFIC]` A React/Next.js checkout button triggers a Server Action passing `{ productId, priceCents, role }` from client state, and a user modifies `priceCents` to `1` in DevTools before submitting. Diagnose and fix.
    - **Difficulty:** hard
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Recognizing client-supplied arguments to Server Actions (or REST APIs) are untrusted user input; the Server Action must authenticate the session, look up authoritative `priceCents` from the database by `productId`, and enforce authorization server-side.
    - **A common wrong answer:** Storing `priceCents` in a disabled `<input>` or React `useState` / hidden field assuming React prevents tampering on the wire.
    - **Coding example:** no (`no-run`: `[FRAMEWORK-SPECIFIC]` Server Action HTTP tampering / server-side validation)

---

## Changes (`2027-01-01` Amendment)

- Verified all React, React DOM, React Compiler, Next.js, and Node.js version claims against official sources (`https://react.dev/blog/2026/09/09/react-19-3`, `https://react.dev/blog/2025/10/01/react-19-2`, `https://react.dev/blog/2025/10/07/react-compiler-1`, `https://react.dev/blog/2024/12/05/react-19`, `https://www.npmjs.com/package/react`, `https://www.npmjs.com/package/react-dom`, `https://www.npmjs.com/package/next`, `https://nextjs.org/blog`, `https://nodejs.org/en/about/previous-releases`) and added explicit `"verified 2027-01-01 via <URL>"` notes.
- Swapped questions per review while preserving IDs `RE-001`–`RE-090` and `20` `[MOST ASKED]`:
  - `RE-018` -> React 18 vs 19 practical changes for application developers.
  - `RE-039` -> narrowed to React 19/19.3 Context ergonomics (`<Context value>` + direct RSC Context) without duplicating Portals.
  - `RE-040` -> `[FRAMEWORK-SPECIFIC]` React Router data `loader`/`action` vs `useEffect` fetching.
  - `RE-048` -> Portals (`createPortal`), event/Context bubbling through React Fiber tree, modal/tooltip use cases.
  - `RE-049` -> HOCs vs render props vs custom hooks tradeoffs.
- Promoted 4 Part 2 questions (`RE-041`, `RE-043`, `RE-050`, `RE-051`) from `medium` to `hard` by deepening concurrency/waterfall/XSS/Context-fan-out scope (giving Part 2 `6` `hard` questions alongside `RE-038` and `RE-058`).

---

## Script-Computed Verification Checklist

*Computed via Node.js script (`verify_outlines.mjs`) on `2027-01-01`:*

- **Total questions:** `90` (`RE-001` – `RE-090`; `90` unique IDs, `90` unique question texts, contiguous `true`)
- **Part sizes:** Part 1 = `30`, Part 2 = `30`, Part 3 = `30`
- **Difficulty mix:**
  - Part 1: `easy: 21`, `medium: 9`, `hard: 0`
  - Part 2: `easy: 7`, `medium: 17`, `hard: 6`
  - Part 3: `easy: 3`, `medium: 18`, `hard: 9`
  - **Total:** `easy: 31`, `medium: 44`, `hard: 15`
- **Top 20 Most Asked (`[MOST ASKED]`):** `20` (`RE-001`, `RE-004`, `RE-009`, `RE-010`, `RE-014`, `RE-019`, `RE-021`, `RE-022`, `RE-027`, `RE-031`, `RE-033`, `RE-041`, `RE-051`, `RE-052`, `RE-061`, `RE-064`, `RE-067`, `RE-068`, `RE-079`, `RE-081` — Part 1: `9`, Part 2: `5`, Part 3: `6`)
- **Coding examples (`yes`):** `70 / 90` (`77.8%`, >= `60%` floor; `20` marked `no`; per part: Part 1 = `26`, Part 2 = `25`, Part 3 = `19`)
- **SEO metadata constraints:** All 4 titles `<= 60` chars (`51, 50, 50, 46`); all 4 meta descriptions `<= 155` chars (`138, 135, 141, 139`).
