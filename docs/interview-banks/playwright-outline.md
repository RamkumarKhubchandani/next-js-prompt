# Playwright Interview Question Bank Outline (90 Questions)

**Phase:** 1 of 2 (Planning Outline Only — No Posts, Routes, Sitemaps, or Tests Created Yet)  
**Target Audience:** QA Automation Engineers, SDETs, Full-Stack & Frontend Engineers  
**Source of Truth:** Playwright Official Documentation (`playwright.dev`), `@playwright/test` API & Release Notes, MDN Web Docs (DOM/ARIA/Shadow DOM/Events), and WAI-ARIA Authoring Practices.

---

## Verified Current Stable Versions (Checked `2027-01-01`)

| Runtime / Package | Verified Stable Version | Lifecycle / Official Verification (`2027-01-01`) |
| :--- | :--- | :--- |
| **`playwright` / `@playwright/test`** | **`1.66.1`** (`1.66.0` `2026-12-10`, `1.66.1` `2026-12-18`) | Latest stable on npm; verified `2027-01-01` via `https://www.npmjs.com/package/@playwright/test` and `https://github.com/microsoft/playwright/releases/tag/v1.66.1`. Repo `package.json` pins `playwright-core: ^1.65.1`. |
| **Node.js (Required by Playwright `>=1.65`)** | **Active LTS `26` (`26.15.1` on `nodejs.org`)**<br>Maint. LTS `24` (`24.24.0`) & `22` (EOL `2027-04-30`) | Playwright `1.65` dropped Node.js 20 support and requires Node.js `22`, `24`, or `26` (verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-165` and `https://nodejs.org/en/about/previous-releases`). |
| **Recent Features (`< 1 year old` as of `2027-01-01`)** | Playwright `1.60`–`1.66` (`2026`) | Explicitly labeled `[NEW <1yr]`: `1.66` conditional regex `retries`, `retryStrategy: 'deferred'`, per-project `webServer`, `connectOverCDP` `extension://` URLs; `1.65` `--bun`, `failures` reporter, `onlyFailures` reporter option, `setStorageState()`, `--pass-with-no-tests` across shards; `1.64` `--shuffle`, `test.describe.configure({ lock })`, WebP `toHaveScreenshot`; `1.63` named test `lock` (`-exclusive-`); `1.62` `retryStrategy: 'isolated'`, stories/galleries `mount()` component model; `1.61` `browserContext.credentials` WebAuthn passkeys (all verified `2027-01-01` via `https://playwright.dev/docs/release-notes`). |

---

## Proposed Hub & Series SEO Metadata

| Role | Proposed Slug | SEO Title (`<= 60` chars) | Title Len | SEO Meta Description (`<= 155` chars) | Desc Len |
| :--- | :--- | :--- | :---: | :--- | :---: |
| **Series Hub / Pillar** | `playwright-interview-questions` | `90 Playwright Interview Questions & Answers (2027 Guide)` | 56 | `90 vetted Playwright interview questions covering locators, auto-waiting, fixtures, storageState, API mocking, tracing, and CI sharding.` | 136 |
| **Part 1 (30 Qs)** | `playwright-interview-questions-fundamentals` | `30 Playwright Fundamentals Interview Questions (Part 1)` | 55 | `30 Playwright fundamentals questions on getByRole locators, strict mode, auto-waiting, web-first assertions, forms, uploads, and dialogs.` | 137 |
| **Part 2 (30 Qs)** | `playwright-interview-questions-intermediate` | `30 Intermediate Playwright Interview Questions (Part 2)` | 55 | `30 intermediate Playwright questions on custom fixtures, POM vs fixtures, storageState auth, API testing, page.route mocking, and frames.` | 137 |
| **Part 3 (30 Qs)** | `playwright-interview-questions-advanced` | `30 Advanced Playwright Interview Questions (Part 3)` | 51 | `30 senior Playwright questions on Trace Viewer, retry strategies, worker sharding, visual diffs, axe a11y, CI Docker, and flaky debugging.` | 138 |

---

## Existing Overlapping Pages, Training & Language Sections (Align, Link, Do Not Contradict)

Verified against `app/lib/tutorials/index.js`, `app/interview/`, `app/lib/training-data.js`, and `app/lib/seo-content.js`:

| Existing URL / File | Current Scope | How to Handle in Phase 2 |
| :--- | :--- | :--- |
| `/training/playwright-typescript-training` | 6-sprint Playwright + TypeScript training (`getByRole`, `storageState`, `request` fixture, `page.route`, Trace Viewer, Codegen, UI Mode, CI sharding, `toHaveScreenshot`, axe) | Link in Hub and Part footers. Use matching terminology (`@playwright/test`, POM + fixture composition, root-cause flake fixes instead of high retries). |
| `/training/playwright-java-training` | Selenium-to-Playwright migration in Java (`Playwright.create()`, `Browser`, `BrowserContext`, `Page`, JUnit 5, Maven Surefire, one `Playwright` instance per thread) | Link on migration/parallel-safety questions (`PW-001`, `PW-004`, `PW-060`) without contradicting one-instance-per-thread rules. |
| `app/lib/seo-content.js` (`playwright`) | Highlights CDP over single WebSocket vs Selenium HTTP WebDriver, auto-waiting, `BrowserContext` multi-tab isolation, TS / Python / Java `stacks`, and `extraFaqs` (TS vs Python vs Java, Selenium migration) | Align `PW-001`, `PW-004`, and `PW-060` exactly with these points (including `pytest-playwright` keyword args like `name="Sign in"` in Python). |
| `/blogs/vite-interview-questions`, `/blogs/how-to-hire-a-javascript-developer`, `/blogs/nextjs-15-client-website-tutorial-for-freelancers` | Brief tool mentions only (no dedicated Playwright tutorial exists) | No blog duplication conflict. Note that `/interview/playwright` does **not** exist in `app/interview/` (`angular`, `html-css`, `javascript`, `mock`, `react`, `typescript`, `zustand` only), so do not link a non-existent `/interview/playwright` URL. |
| `/mentors/playwright-mentors-in-online` (and indexable city pages) | Indexable mentor landing pages (`!isFallback`) | Link 2–3 verified indexable Playwright mentor pages in the end-of-page CTA block alongside `/training/playwright-typescript-training`. |

---

## Code Verification Method (Phase 2)

- **Runner:** Automated verification script using `@playwright/test` (`playwright-core` / `@playwright/test` `1.66.x`) running in **headless Chromium** inside Node.js (`>=22`).
- **Self-contained local test server:** Every runnable snippet embeds or runs against a lightweight ephemeral `node:http` server (`server.listen(0, '127.0.0.1')`) created in the test setup/helper and closed in teardown—zero external network calls, deterministic DOM/JSON responses, zero arbitrary sleeps.
- **Assertions & Output:** Snippets assert real outcomes via Playwright web-first assertions (`await expect(...)`) or print deterministic log lines matched by `// Expected output:` comments.
- **Marked `no-run` (with explicit reasons):**
  - Interactive GUI tools that require human desktop interaction: **Trace Viewer GUI**, **UI Mode (`--ui`)**, **Codegen (`npx playwright codegen`)**, **VS Code extension breakpoints** (`PW-061`, `PW-062`).
  - External CI / OS / hardware environments: **GitHub Actions matrix YAML & artifact upload** (`PW-078`), **Docker container font/anti-aliasing parity vs macOS** (`PW-074`, `PW-085`), **OS WebAuthn/passkey authenticators** (`PW-053`), **multi-browser Firefox/WebKit engine installation** (verified structurally where Chromium-only CI runs), **Chromium extension / `remote-debugging://` local profile connections** (`PW-065`), and **real external third-party OAuth popups** (`PW-087`).

---

## Bank Totals & Distribution Summary

*(All counts verified programmatically — see computed checklist at the bottom.)*

- **Total Questions:** 90 (`PW-001` – `PW-090`)
- **Part 1 — Fundamentals:** 30 (`PW-001` – `PW-030`)
- **Part 2 — Intermediate:** 30 (`PW-031` – `PW-060`)
- **Part 3 — Advanced & Real-World:** 30 (`PW-061` – `PW-090`)
- **Top 20 Most Asked (`[MOST ASKED]`):** 20 (`PW-001`, `PW-002`, `PW-007`, `PW-009`, `PW-011`, `PW-016`, `PW-017`, `PW-018`, `PW-023`, `PW-031`, `PW-036`, `PW-039`, `PW-040`, `PW-045`, `PW-047`, `PW-054`, `PW-061`, `PW-069`, `PW-079`, `PW-080`)
- **Coding Example Required (`yes`):** 79 / 90 (`87.8%`, above the `60%` floor)

---

## Part 1: Fundamentals (30 Questions — `PW-001` to `PW-030`)

### Architecture, Setup & Test Isolation (`PW-001` – `PW-006`)

1. **`PW-001`** `[MOST ASKED]`
   - **Question:** How does Playwright's out-of-process WebSocket architecture differ from Selenium WebDriver and Cypress, and why does that affect speed and multi-tab testing?
   - **Difficulty:** easy
   - **Topic Tag:** architecture
   - **What the interviewer is checking:** Knowing Playwright communicates out-of-process over persistent WebSocket channels (CDP for Chromium, custom protocol patches for Firefox/WebKit) rather than per-command HTTP requests (WebDriver) or running inside the browser frame loop (Cypress).
   - **A common wrong answer:** Claiming Playwright injects its test runner script directly into `window` like early Cypress or uses JSON-over-HTTP WebDriver calls.
   - **Coding example:** no

2. **`PW-002`** `[MOST ASKED]`
   - **Question:** Explain the hierarchy between `Browser`, `BrowserContext`, and `Page` in Playwright, and why creating a fresh `BrowserContext` per test is so fast.
   - **Difficulty:** easy
   - **Topic Tag:** isolation
   - **What the interviewer is checking:** Understanding a single `Browser` process holds many lightweight incognito-like `BrowserContext` profiles with isolated cookies, `localStorage`, and caches, avoiding cold browser launches between tests.
   - **A common wrong answer:** Saying every test launches a separate OS browser executable from scratch to guarantee cookie isolation.
   - **Coding example:** yes

3. **`PW-003`**
   - **Question:** What guarantees test isolation by default in `@playwright/test`, and what shared external state can still leak across tests?
   - **Difficulty:** easy
   - **Topic Tag:** isolation
   - **What the interviewer is checking:** Knowing browser cookies/storage/DOM reset via fresh `BrowserContext` per test, whereas backend database rows, filesystem uploads, and global Node variables inside a worker process persist.
   - **A common wrong answer:** Assuming Playwright automatically rolls back backend database mutations created by API calls during a test.
   - **Coding example:** yes

4. **`PW-004`**
   - **Question:** Compare Playwright in TypeScript (`@playwright/test`), Python (`pytest-playwright`), and Java (JUnit 5 + Maven) regarding runner model, assertions, and when to choose each.
   - **Difficulty:** easy
   - **Topic Tag:** multi-language
   - **What the interviewer is checking:** Knowing `@playwright/test` ships an opinionated parallel runner, traces, and fixtures built in; `pytest-playwright` plugs a `page` fixture into `pytest` with sync/async APIs; Java uses `Playwright.create()` + JUnit 5 `PlaywrightAssertions.assertThat`.
   - **A common wrong answer:** Thinking Python or Java Playwright packages require installing `@playwright/test` or rewriting CSS selectors differently per language.
   - **Coding example:** yes

5. **`PW-005`**
   - **Question:** Walk through the key sections of `playwright.config.ts`: `testDir`, `use.baseURL`, `projects`, `retries`, and `reporter`.
   - **Difficulty:** easy
   - **Topic Tag:** configuration
   - **What the interviewer is checking:** Knowing `use.baseURL` enables relative `page.goto('/login')` across staging/local environments, and `test.use(...)` overrides apply at file/describe scope.
   - **A common wrong answer:** Hardcoding `http://localhost:3000` inside every `page.goto()` call instead of configuring `baseURL`.
   - **Coding example:** yes

6. **`PW-006`**
   - **Question:** How does `webServer` in `playwright.config.ts` start your app automatically, and what do `reuseExistingServer` and per-project `webServer` solve?
   - **Difficulty:** easy
   - **Topic Tag:** configuration
   - **What the interviewer is checking:** Knowing `webServer` waits on `url`/`port` before running tests, `reuseExistingServer: !process.env.CI` avoids port conflicts locally while enforcing clean boots in CI, and per-project `webServer` avoids starting unnecessary servers for pure-API projects.
   - **A common wrong answer:** Booting the app in `package.json` with `&` and `sleep 5` instead of letting Playwright wait deterministically on the health URL.
   - **Coding example:** yes
   - **Compatibility:** Per-project `testProject.webServer` added in Playwright `1.66` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-166`).

### User-Facing Locators & Strictness (`PW-007` – `PW-015`)

7. **`PW-007`** `[MOST ASKED]`
   - **Question:** Why does Playwright recommend `getByRole()` over CSS or XPath selectors, and how do you target a control precisely using its accessible name?
   - **Difficulty:** easy
   - **Topic Tag:** locators
   - **What the interviewer is checking:** Understanding `getByRole(role, { name })` validates accessibility semantics (`<button>`, ARIA role, label) and resists cosmetic CSS/DOM refactoring.
   - **A common wrong answer:** Using `locator('div.btn-primary > span:nth-child(2)')` or assuming `getByRole('button')` reads CSS class names instead of accessible names.
   - **Coding example:** yes

8. **`PW-008`**
   - **Question:** Compare `getByLabel()`, `getByPlaceholder()`, `getByAltText()`, and `getByTitle()`—when is each appropriate and which one weakens accessibility guarantees?
   - **Difficulty:** easy
   - **Topic Tag:** locators
   - **What the interviewer is checking:** Preferring `getByLabel()` for form controls (verifies `<label for>`/`aria-label` association), falling back to `getByPlaceholder()` only when no real label exists.
   - **A common wrong answer:** Treating `getByPlaceholder()` as equivalent to `getByLabel()` for screen-reader accessibility.
   - **Coding example:** yes

9. **`PW-009`** `[MOST ASKED]`
   - **Question:** What is strict mode on Playwright locators, and why does `locator.click()` throw a "strict mode violation" when two elements match?
   - **Difficulty:** easy
   - **Topic Tag:** strictness
   - **What the interviewer is checking:** Knowing actions and assertions (other than `toHaveCount`) require resolving to **exactly 1** element in strict mode so tests catch accidental duplicate UI controls early instead of silently clicking the first match.
   - **A common wrong answer:** Believing strict mode only triggers on `getByTestId` or causes Playwright to click every matching element sequentially.
   - **Coding example:** yes

10. **`PW-010`**
    - **Question:** How do `getByText('Save')` vs `getByText('Save', { exact: true })` vs regex `/^save$/i` behave with whitespace and substring matching?
    - **Difficulty:** easy
    - **Topic Tag:** locators
    - **What the interviewer is checking:** Knowing string matching is case-insensitive substring by default (normalizing whitespace), whereas `exact: true` matches trimmed whole text case-sensitively, and regex matches substring unless anchored (`^...$`).
    - **A common wrong answer:** Assuming `getByText('Save')` only matches an element whose exact full text is `'Save'`.
    - **Coding example:** yes

11. **`PW-011`** `[MOST ASKED]`
    - **Question:** Why do Playwright `Locator` objects never throw `StaleElementReferenceException` when the DOM re-renders in React or Next.js?
    - **Difficulty:** easy
    - **Topic Tag:** locators
    - **What the interviewer is checking:** Understanding a `Locator` is a lazy query descriptor re-evaluated fresh from the root on every action or assertion, unlike legacy ElementHandles (`page.$()`).
    - **A common wrong answer:** Saying Playwright caches the DOM node pointer inside the `Locator` object and retries attaching to it.
    - **Coding example:** yes

12. **`PW-012`**
    - **Question:** Show how `.filter({ hasText, has, hasNot })` and locator chaining narrow a match inside a product card or table row without fragile index selectors.
    - **Difficulty:** easy
    - **Topic Tag:** locators
    - **What the interviewer is checking:** Writing scoped queries (`page.getByRole('listitem').filter({ hasText: 'Pro' }).getByRole('button', { name: 'Buy' })`) instead of brittle `nth-child` XPaths.
    - **A common wrong answer:** Extracting all row texts in a loop with `.allInnerTexts()` and indexing into `buttons.nth(i)`.
    - **Coding example:** yes

13. **`PW-013`**
    - **Question:** When is `getByTestId()` justified, and what pitfalls arise from overusing `data-testid` or calling `.first()` / `.nth()` to silence strict-mode errors?
    - **Difficulty:** medium
    - **Topic Tag:** locators
    - **What the interviewer is checking:** Using `getByTestId` for ambiguous/repeated non-semantic elements or dynamic translated copy while knowing `.first()` masks duplicate-render bugs.
    - **A common wrong answer:** Putting `data-testid` on every `<button>` and `<input>` and chaining `.first()` whenever multiple elements appear.
    - **Coding example:** yes

14. **`PW-014`**
    - **Question:** How do Playwright logical combinators (`locator.and(...)` and `locator.or(...)`) help when two mutually exclusive states (e.g., an inline button vs a fallback banner) can appear?
    - **Difficulty:** medium
    - **Topic Tag:** locators
    - **What the interviewer is checking:** Combining conditions declaratively with `or()` / `and()` cleanly inside one auto-waiting locator while still honoring strict mode.
    - **A common wrong answer:** Checking `if (await a.isVisible()) ... else if (await b.isVisible()) ...` synchronously before either element finishes rendering.
    - **Coding example:** yes

15. **`PW-015`**
    - **Question:** How do test tags (`@smoke`, `tag` option in `test` / `describe`) and CLI flags (`--grep` / `--grep-invert`) select or exclude suites cleanly without duplicating test files?
    - **Difficulty:** easy
    - **Topic Tag:** configuration
    - **What the interviewer is checking:** Tagging tests cleanly (`{ tag: '@smoke' }` or title tags) and combining `--grep "@smoke"` / `--grep-invert "@slow"` with `playwright.config.ts` `grep` project filters.
    - **A common wrong answer:** Maintaining duplicated `smoke.spec.ts` copies or commenting out tests before release runs.
    - **Coding example:** yes

### Auto-Waiting, Actionability & Web-First Assertions (`PW-016` – `PW-024`)

16. **`PW-016`** `[MOST ASKED]`
    - **Question:** What exact actionability checks does `locator.click()` perform before dispatching the pointer event, and which checks apply to `fill()` vs `hover()`?
    - **Difficulty:** easy
    - **Topic Tag:** auto-waiting
    - **What the interviewer is checking:** Naming the 5 checks: attached, visible, stable (two animation frames at same bounding box), receives events (not obscured by modal/overlay), and enabled (plus editable for `fill()`).
    - **A common wrong answer:** Claiming Playwright only waits for the DOM element to exist (`querySelector !== null`).
    - **Coding example:** yes

17. **`PW-017`** `[MOST ASKED]`
    - **Question:** Why is `await expect(locator).toBeVisible()` a reliable web-first assertion while `expect(await locator.isVisible()).toBe(true)` is flaky?
    - **Difficulty:** easy
    - **Topic Tag:** assertions
    - **What the interviewer is checking:** Understanding `isVisible()` returns a single instantaneous boolean without retrying, whereas `await expect(locator).toBeVisible()` polls the DOM until true or timeout.
    - **A common wrong answer:** Thinking `await` on `locator.isVisible()` waits up to the assertion timeout until the element becomes visible.
    - **Coding example:** yes

18. **`PW-018`** `[MOST ASKED]`
    - **Question:** Why is `await page.waitForTimeout(3000)` an anti-pattern in Playwright tests, and what deterministic signals should replace it?
    - **Difficulty:** easy
    - **Topic Tag:** auto-waiting
    - **What the interviewer is checking:** Explaining hard sleeps both slow down fast passes and still flake under CI load; replace with web-first assertions (`toBeVisible`, `toHaveText`), `waitForResponse`, or `page.clock`.
    - **A common wrong answer:** Saying "use `waitForTimeout(5000)` whenever an API call is slow in CI."
    - **Coding example:** yes

19. **`PW-019`**
    - **Question:** Compare `toHaveText()`, `toContainText()`, `toHaveValue()`, and `toHaveAttribute()`—which assertion fails if you check an `<input>` with `toHaveText()`?
    - **Difficulty:** easy
    - **Topic Tag:** assertions
    - **What the interviewer is checking:** Knowing form `<input>`/`<textarea>`/`<select>` hold their string in DOM `.value` (`toHaveValue`), whereas `toHaveText` reads normalized `textContent` / `innerText` of non-input elements.
    - **A common wrong answer:** Calling `await expect(page.getByLabel('Email')).toHaveText('a@b.com')` on an `<input>` element.
    - **Coding example:** yes

20. **`PW-020`**
    - **Question:** When would someone reach for `click({ force: true })` or `dispatchEvent('click')`, and why can both produce false-positive passing tests?
    - **Difficulty:** medium
    - **Topic Tag:** auto-waiting
    - **What the interviewer is checking:** Knowing `force: true` skips visibility/stability/hit-target checks (clicking right through an obscuring loading spinner or disabled button in some layouts), and `dispatchEvent` dispatches synthetic JS events bypassing real browser mouse coordinates.
    - **A common wrong answer:** Treating `{ force: true }` as harmless performance tuning for clicks.
    - **Coding example:** yes

21. **`PW-021`**
    - **Question:** Why can `await expect(rows).toHaveCount(5)` pass more reliably than `expect(await rows.count()).toBe(5)`, and how do you assert a non-empty list before indexing?
    - **Difficulty:** easy
    - **Topic Tag:** assertions
    - **What the interviewer is checking:** `rows.count()` evaluates immediately (`0` while API loads) and does not retry; `await expect(rows).toHaveCount(5)` or waiting for the first item retries until settled.
    - **A common wrong answer:** Wrapping `rows.count()` in `expect(...).toBeGreaterThan(0)` expecting Jest-style numeric matchers to re-query the browser.
    - **Coding example:** yes

22. **`PW-022`**
    - **Question:** Why does Playwright discourage `page.waitForLoadState('networkidle')` on modern React/Next.js or WebSocket-backed apps, and what should you assert instead?
    - **Difficulty:** medium
    - **Topic Tag:** auto-waiting
    - **What the interviewer is checking:** Knowing `networkidle` waits for 500ms of zero active connections—which stalls forever with analytics beacons/SSE/WebSockets or resolves *before* client hydration finishes—so assert on visible UI elements or specific network responses instead.
    - **A common wrong answer:** Adding `await page.waitForLoadState('networkidle')` after every `goto()` and `click()` as a universal wait.
    - **Coding example:** yes

23. **`PW-023`** `[MOST ASKED]`
    - **Question:** Compare `expect.soft()`, `expect.poll()`, and `expect().toPass()`—give a concrete use case for each.
    - **Difficulty:** medium
    - **Topic Tag:** assertions
    - **What the interviewer is checking:** Knowing `expect.soft` records failures without aborting the test immediately; `expect.poll` retries an async value-returning callback (e.g., polling an API endpoint); `expect().toPass()` retries a multi-statement assertion block atomically.
    - **A common wrong answer:** Writing a `while (true)` loop around `fetch` and `setTimeout` instead of `expect.poll`.
    - **Coding example:** yes

24. **`PW-024`**
    - **Question:** How do negating assertions like `await expect(spinner).not.toBeVisible()` behave if the element hasn't appeared yet at millisecond zero?
    - **Difficulty:** medium
    - **Topic Tag:** assertions
    - **What the interviewer is checking:** Spotting the race where `.not.toBeVisible()` passes *immediately* before the spinner even mounts; must assert the spinner/request started (or assert final loaded state with `toBeVisible()`) first.
    - **A common wrong answer:** Using `await expect(spinner).toBeHidden()` alone after `click()` as proof the async submission finished.
    - **Coding example:** yes

### Core UI Interactions (`PW-025` – `PW-030`)

25. **`PW-025`**
    - **Question:** When should you use `locator.fill()` versus `locator.pressSequentially()` (or `press()`), and what happens to `onInput`/`onKeyDown` handlers with each?
    - **Difficulty:** easy
    - **Topic Tag:** interactions
    - **What the interviewer is checking:** Knowing `fill()` clears and sets the value atomically firing `input`/`change` (fast, default), while `pressSequentially()` fires individual `keydown`/`keypress`/`keyup` per character needed for OTP boxes or debounced keystroke listeners.
    - **A common wrong answer:** Using deprecated `page.type()` everywhere or assuming `fill()` fires per-keystroke `KeyboardEvent` sequences.
    - **Coding example:** yes

26. **`PW-026`**
    - **Question:** How do `check()`, `uncheck()`, `setChecked(bool)`, and `selectOption()` differ from `.click()` on form controls?
    - **Difficulty:** easy
    - **Topic Tag:** interactions
    - **What the interviewer is checking:** Understanding `.check()` / `.setChecked(true)` are idempotent state operations (safe even if already checked) whereas `.click()` toggles blindly, and `selectOption` supports value, label, or index on `<select>`.
    - **A common wrong answer:** Calling `.click()` on a checkbox without checking `isChecked()`, flipping an already-enabled toggle off.
    - **Coding example:** yes

27. **`PW-027`**
    - **Question:** How do you upload single or multiple files with `setInputFiles()`, and how do you handle custom upload buttons backed by a hidden `<input type="file">`?
    - **Difficulty:** easy
    - **Topic Tag:** files
    - **What the interviewer is checking:** Passing buffer/path to the `<input type="file">` directly via `setInputFiles()`, or catching `page.waitForEvent('filechooser')` registered *before* clicking the visible trigger button.
    - **A common wrong answer:** Trying to script OS native file picker windows after clicking an Upload button.
    - **Coding example:** yes

28. **`PW-028`**
    - **Question:** Why does Playwright auto-dismiss `alert`/`confirm`/`prompt` dialogs by default, and how do you accept or inspect one without deadlocking `click()`?
    - **Difficulty:** medium
    - **Topic Tag:** dialogs
    - **What the interviewer is checking:** Knowing unhandled dialogs stall the browser until dismissed (so Playwright auto-dismisses), and registering `page.once('dialog', d => d.accept('text'))` *before* triggering the action avoids hanging if `dialog.accept()` is omitted.
    - **A common wrong answer:** Calling `await page.waitForEvent('dialog')` *after* `await button.click()` (which deadlocks because `click()` waits for the blocking dialog to close).
    - **Coding example:** yes

29. **`PW-029`**
    - **Question:** How do you test hover-revealed menus, drag-and-drop (`dragTo`), and focus-sensitive dropdowns without losing focus mid-action?
    - **Difficulty:** medium
    - **Topic Tag:** interactions
    - **What the interviewer is checking:** Using `locator.hover()`, `source.dragTo(target)`, and avoiding `page.mouse` coordinate guesswork when CSS `:hover` or `aria-expanded` state changes dynamically.
    - **A common wrong answer:** Hardcoding pixel offsets with `page.mouse.move(x, y)` that break across viewport sizes.
    - **Coding example:** yes

30. **`PW-030`**
    - **Question:** Why should you assert client-side SPA route changes with `await expect(page).toHaveURL(...)` instead of `await page.waitForNavigation()`?
    - **Difficulty:** easy
    - **Topic Tag:** assertions
    - **What the interviewer is checking:** Knowing `waitForNavigation()` waits for full document load events (never fired on `history.pushState` SPA routing in React/Next.js) and is race-prone, whereas `toHaveURL` auto-retries URL changes cleanly.
    - **A common wrong answer:** Using `Promise.all([page.waitForNavigation(), link.click()])` on Next.js `<Link>` client transitions and timing out.
    - **Coding example:** yes

---

## Part 2: Intermediate (30 Questions — `PW-031` to `PW-060`)

### Fixtures & Framework Architecture (`PW-031` – `PW-038`)

31. **`PW-031`** `[MOST ASKED]`
    - **Question:** How do Playwright custom fixtures (`test.extend()`) work with `await use(...)`, and why are they preferred over `beforeEach`/`afterEach` hooks for reusable setup?
    - **Difficulty:** medium
    - **Topic Tag:** fixtures
    - **What the interviewer is checking:** Explaining dependency injection, lazy initialization (only instantiated when a test asks for `{ myFixture }`), encapsulated setup + teardown in one block (`before use` / `after use`), and composability across files.
    - **A common wrong answer:** Thinking fixtures run globally for every test in the suite even if the test signature only requests `{ page }`.
    - **Coding example:** yes

32. **`PW-032`**
    - **Question:** Contrast test-scoped fixtures with worker-scoped fixtures (`{ scope: 'worker' }`)—when does each run, and what breaks if a worker-scoped fixture leaks mutable state?
    - **Difficulty:** medium
    - **Topic Tag:** fixtures
    - **What the interviewer is checking:** Knowing worker fixtures initialize once per worker process and can only depend on other worker fixtures (`browser`, `workerInfo`), ideal for expensive DB connections or per-worker user provisioning.
    - **A common wrong answer:** Trying to inject the built-in `{ page }` fixture (test-scoped) inside a worker-scoped fixture.
    - **Coding example:** yes

33. **`PW-033`**
    - **Question:** How do `{ auto: true }` fixtures work, and what are two valid real-world uses (e.g., failing on uncaught `pageerror` or recording latency)?
    - **Difficulty:** medium
    - **Topic Tag:** fixtures
    - **What the interviewer is checking:** Knowing auto fixtures execute automatically for every test in scope without being destructured in the test function arguments.
    - **A common wrong answer:** Exporting side-effect listeners at module top-level instead of attaching listeners cleanly per test via an auto fixture.
    - **Coding example:** yes

34. **`PW-034`**
    - **Question:** Trace the exact setup and teardown execution order when Fixture B depends on Fixture A, and a test also defines `beforeEach` and `afterEach` hooks.
    - **Difficulty:** hard
    - **Topic Tag:** fixtures
    - **What the interviewer is checking:** Understanding dependency graph LIFO teardown: Fixture A setup -> Fixture B setup -> `beforeEach` -> test body -> `afterEach` -> Fixture B teardown -> Fixture A teardown.
    - **A common wrong answer:** Assuming `afterEach` runs *after* all fixture teardowns complete.
    - **Coding example:** yes

35. **`PW-035`**
    - **Question:** Compare the Page Object Model (POM) pattern against Playwright custom fixtures—how do you combine both cleanly without bloated inheritance hierarchies?
    - **Difficulty:** medium
    - **Topic Tag:** pom-architecture
    - **What the interviewer is checking:** Injecting lean Page Objects (locators + domain actions, no `Browser`/`BasePage` god classes) via `test.extend()`, keeping `expect` assertions in tests or clearly named `expectLoaded()` methods.
    - **A common wrong answer:** Building a 5-level `BasePage` class that swallows errors with `try/catch` and uses raw CSS selector strings.
    - **Coding example:** yes

36. **`PW-036`** `[MOST ASKED]`
    - **Question:** Should assertions live inside Page Object methods or inside test bodies? Explain the trade-off and show clean POM boundaries.
    - **Difficulty:** medium
    - **Topic Tag:** pom-architecture
    - **What the interviewer is checking:** Knowing keeping assertions in tests preserves readability ("what is being tested") and reuses actions across positive/negative tests, while narrow page-state guards (`expectReady()`) are acceptable when explicitly named.
    - **A common wrong answer:** Returning booleans (`isLoginSuccessful(): Promise<boolean>`) from Page Objects and losing Playwright's retryable assertion error diffs.
    - **Coding example:** yes

37. **`PW-037`**
    - **Question:** How do custom `expect.extend(...)` matchers and `test.step()` improve failure diagnostics and HTML reports?
    - **Difficulty:** medium
    - **Topic Tag:** fixtures
    - **What the interviewer is checking:** Structuring multi-step flows under `await test.step('Submit checkout', async () => ...)` for clear Trace Viewer / HTML report grouping, and extending `expect` cleanly for domain assertions.
    - **A common wrong answer:** Logging `console.log('Step 1')` everywhere instead of `test.step` (which traces durations, failures, and attachments per step).
    - **Coding example:** yes

38. **`PW-038`**
    - **Question:** How can you share Playwright test-option fixtures (`test.use({ role: 'admin' })`) cleanly without creating dozens of duplicate test files?
    - **Difficulty:** medium
    - **Topic Tag:** fixtures
    - **What the interviewer is checking:** Defining option fixtures (`role: ['member', { option: true }]`) in `test.extend` and overriding them per `test.describe` or `playwright.config.ts` `use` per project.
    - **A common wrong answer:** Copying whole spec files for `admin.spec.ts` vs `user.spec.ts` with identical assertions.
    - **Coding example:** yes

### Auth, `storageState` & Project Dependencies (`PW-039` – `PW-044`)

39. **`PW-039`** `[MOST ASKED]`
    - **Question:** How does `storageState` let you skip logging in through the UI before every test, and what browser state does it capture vs omit?
    - **Difficulty:** medium
    - **Topic Tag:** auth-state
    - **What the interviewer is checking:** Knowing `storageState` snapshots cookies and `localStorage` origins to JSON, while **`sessionStorage` and IndexedDB** (unless explicitly handled or IndexedDB option used) or short-lived in-memory tokens are not covered by standard cookie/`localStorage` assumptions.
    - **A common wrong answer:** Thinking `storageState` automatically persists `sessionStorage` tokens and in-memory JS variables across tests.
    - **Coding example:** yes
    - **Compatibility:** `{ indexedDB: true }` option on `browserContext.storageState()` added in Playwright `1.51` (verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-151`); `browserContext.setStorageState()` added in `1.65` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-165`).

40. **`PW-040`** `[MOST ASKED]`
    - **Question:** Compare Playwright "setup projects" (`projects` + `dependencies` + `teardown`) against legacy `globalSetup` for authentication and seeding—why are setup projects usually preferred?
    - **Difficulty:** medium
    - **Topic Tag:** auth-state
    - **What the interviewer is checking:** Knowing setup projects appear in HTML reports, record traces/videos on auth failure, use standard `{ page, request }` fixtures, and support dependency-ordered teardown, unlike `globalSetup`.
    - **A common wrong answer:** Saying `globalSetup` automatically records Playwright traces and screenshots when login fails.
    - **Coding example:** yes

41. **`PW-041`**
    - **Question:** How do you test multiple user roles (`admin`, `editor`, `guest`) in parallel without tests invalidating each other's shared refresh token?
    - **Difficulty:** hard
    - **Topic Tag:** auth-state
    - **What the interviewer is checking:** Provisioning per-worker accounts (keyed by `workerInfo.parallelIndex` in a worker-scoped fixture) or separate read-only session cookies so parallel workers don't revoke each other's tokens.
    - **A common wrong answer:** Having 8 parallel workers load the exact same single `auth.json` file against a backend that rotates/revokes refresh tokens on use.
    - **Coding example:** yes

42. **`PW-042`**
    - **Question:** How can you authenticate cleanly via HTTP POST using the `request` fixture and save `storageState` without rendering the login page?
    - **Difficulty:** medium
    - **Topic Tag:** auth-state
    - **What the interviewer is checking:** Using `await request.post('/api/login', ...)` + `await request.storageState({ path })` (or seeding cookie in context) for millisecond auth setup, leaving 1 dedicated UI login spec separately.
    - **A common wrong answer:** Running the slow 5-second UI login flow inside `beforeEach` for all 200 tests.
    - **Coding example:** yes

43. **`PW-043`**
    - **Question:** How do you structure multi-environment Playwright configuration (switching `baseURL`, test accounts, and API endpoints per environment via env vars, `dotenv`, or `projects`) cleanly?
    - **Difficulty:** easy
    - **Topic Tag:** configuration
    - **What the interviewer is checking:** Loading `.env.<target>` or CI secrets cleanly in `playwright.config.ts`, setting `use.baseURL`, resetting empty `storageState: { cookies: [], origins: [] }` for unauthenticated specs, and never hardcoding environment URLs in test files.
    - **A common wrong answer:** Hardcoding `https://staging.app.com` inside page objects or maintaining three forked `playwright.*.config.ts` files.
    - **Coding example:** yes

44. **`PW-044`**
    - **Question:** How do `test.describe`, `test.beforeEach` / `test.afterEach` hooks, and annotations (`test.skip`, `test.fixme`, `test.slow`, `test.fail`) organize lifecycle setup and conditional execution?
    - **Difficulty:** easy
    - **Topic Tag:** isolation
    - **What the interviewer is checking:** Scoping shared hooks strictly inside `test.describe` blocks, distinguishing `fixme` (skips without running) vs `fail` (runs and expects failure, alerting once fixed) vs `slow` (3x timeout), and pairing `{ cookies: [], origins: [] }` when unauthenticated tests need a clean context.
    - **A common wrong answer:** Marking broken tests with `test.skip()` indefinitely so regressions stay hidden forever, or using `beforeAll` hooks for per-test `page` resets.
    - **Coding example:** yes

### API Testing, Network Interception & Clock Control (`PW-045` – `PW-053`)

45. **`PW-045`** `[MOST ASKED]`
    - **Question:** How do you use Playwright's `request` fixture (`APIRequestContext`) for backend API tests, and how does it differ from running `fetch()` inside `page.evaluate()`?
    - **Difficulty:** easy
    - **Topic Tag:** api-testing
    - **What the interviewer is checking:** Knowing `request` runs from Node.js bypassing browser CORS preflights while automatically sharing/persisting cookies with the `BrowserContext`, whereas `page.evaluate(fetch)` runs inside the page origin subject to CORS and tab navigation.
    - **A common wrong answer:** Navigating to `about:blank` and calling `page.evaluate(() => fetch(...))` just to run an API test.
    - **Coding example:** yes

46. **`PW-046`**
    - **Question:** Demonstrate sharing authentication cookies created via `page.request` directly into the `page` browser navigation in a single test.
    - **Difficulty:** medium
    - **Topic Tag:** api-testing
    - **What the interviewer is checking:** Understanding `page.request` IS the `BrowserContext`'s `APIRequestContext`, so `Set-Cookie` headers from `page.request.post(...)` automatically appear in subsequent `page.goto(...)` requests.
    - **A common wrong answer:** Manually parsing `set-cookie` strings from `response.headers()` and calling `context.addCookies()` when using `page.request`.
    - **Coding example:** yes

47. **`PW-047`** `[MOST ASKED]`
    - **Question:** Explain `page.route()` actions (`route.fulfill`, `route.continue`, `route.abort`, `route.fetch`) and show how to modify a real API JSON response safely before the UI sees it.
    - **Difficulty:** medium
    - **Topic Tag:** network-mocking
    - **What the interviewer is checking:** Knowing `route.fetch()` forwards the request to the backend and lets you inspect/patch the JSON response with `route.fulfill({ response, json })` without losing real headers/status, while `route.abort()` blocks fonts/analytics.
    - **A common wrong answer:** Hardcoding every field in `route.fulfill({ body })` for simple edits or forgetting `await route.fallback()` / `route.continue()` causing requests to hang until timeout.
    - **Coding example:** yes

48. **`PW-048`**
    - **Question:** Why must `const resPromise = page.waitForResponse(...)` be registered *before* `await button.click()` (and not awaited before the click)?
    - **Difficulty:** medium
    - **Topic Tag:** network-mocking
    - **What the interviewer is checking:** Preventing race conditions where fast local responses finish during `await button.click()` before `waitForResponse` even starts listening—and avoiding deadlocking by NOT putting `await` before `Promise.all` / the click.
    - **A common wrong answer:** Writing `await button.click(); await page.waitForResponse(...)` and missing fast localhost API responses intermittently.
    - **Coding example:** yes

49. **`PW-049`**
    - **Question:** When multiple `page.route()` handlers match the same URL, in what order do they run, and how do `route.fallback()` and `context.route()` interact?
    - **Difficulty:** hard
    - **Topic Tag:** network-mocking
    - **What the interviewer is checking:** Knowing Playwright evaluates matching routes in **reverse registration order (LIFO)** (`page.route` overrides `context.route` if registered later, and `route.fallback()` passes to the previous handler rather than going straight to network like `continue()`).
    - **A common wrong answer:** Thinking routes run FIFO or calling `route.continue()` expecting lower-priority mock handlers to run next.
    - **Coding example:** yes

50. **`PW-050`**
    - **Question:** How does HAR recording and playback (`page.routeFromHAR`) speed up frontend-only tests, and what breaks when query params or POST bodies vary slightly?
    - **Difficulty:** medium
    - **Topic Tag:** network-mocking
    - **What the interviewer is checking:** Knowing `{ update: true }` records real API traffic into a `.har` file, playback matches URL/method/POST payload strictly unless custom `url` glob or `route.fallback()` handles unrecorded calls, and dynamic timestamps break strict matching.
    - **A common wrong answer:** Checking dynamic JWTs or volatile timestamps straight into HAR files without filtering or `update: false` fallback handling.
    - **Coding example:** yes

51. **`PW-051`**
    - **Question:** How does `page.clock` (`install`, `fastForward`, `runFor`, `pauseAt`) replace flaky `waitForTimeout` calls when testing countdowns, JWT expiry, or debounce timers?
    - **Difficulty:** medium
    - **Topic Tag:** clock-determinism
    - **What the interviewer is checking:** Faking `Date`, `setTimeout`, `setInterval`, and `requestAnimationFrame` cleanly inside the page so a 15-minute session timeout runs in milliseconds deterministically.
    - **A common wrong answer:** Mocking `Date.now` manually via `addInitScript` while forgetting `setTimeout` timers still run in real wall-clock time.
    - **Coding example:** yes
    - **Compatibility:** `page.clock` API introduced in Playwright `1.45` (verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-145`).

52. **`PW-052`**
    - **Question:** How do you intercept or verify WebSocket (`page.routeWebSocket` / `page.on('websocket')`) frames in Playwright without waiting blindly on timers?
    - **Difficulty:** hard
    - **Topic Tag:** network-mocking
    - **What the interviewer is checking:** Intercepting client/server messages deterministically via `page.routeWebSocket` (`ws.onMessage`, `ws.send`) or asserting received frames via `waitForEvent('framereceived')`.
    - **A common wrong answer:** Claiming Playwright network interception only supports HTTP/REST requests and cannot inspect or mock WebSocket frames.
    - **Coding example:** yes
    - **Compatibility:** `page.routeWebSocket()` and `browserContext.routeWebSocket()` introduced in Playwright `1.48` (verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-148`).

53. **`PW-053`**
    - **Question:** How do you grant permissions (`clipboard-read`, `geolocation`, `notifications`) or test WebAuthn virtual authenticators cleanly in Playwright?
    - **Difficulty:** medium
    - **Topic Tag:** browser-apis
    - **What the interviewer is checking:** Using `context.grantPermissions(...)`, `context.setGeolocation(...)`, and `browserContext.credentials` / CDP virtual authenticator sessions (`newCDPSession`) instead of trying to click native OS permission prompts.
    - **A common wrong answer:** Attempting to locate browser native permission popups with `page.getByRole('button', { name: 'Allow' })`.
    - **Coding example:** yes
    - **Compatibility:** `browserContext.credentials` virtual WebAuthn passkeys added in Playwright `1.61` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-161`); CDP session APIs are Chromium-specific.

### Frames, Shadow DOM, Multi-Tab Popups & Downloads (`PW-054` – `PW-060`)

54. **`PW-054`** `[MOST ASKED]`
    - **Question:** How does `page.frameLocator()` handle nested iframes cleanly compared to `page.frame()`, and why do third-party payment iframes (e.g., Stripe) behave differently under mocking?
    - **Difficulty:** medium
    - **Topic Tag:** frames
    - **What the interviewer is checking:** Chaining `page.frameLocator('#outer').frameLocator('#inner').getByRole(...)` lazily with full auto-waiting; understanding cross-origin iframes cannot be inspected by page JS (`evaluate`), though `page.route` can still intercept network requests if not isolated externally.
    - **A common wrong answer:** Calling `page.locator('#outer >> #inner')` directly across iframe boundaries without `frameLocator` or `contentFrame()`.
    - **Coding example:** yes

55. **`PW-055`**
    - **Question:** How do Playwright locators handle open Shadow DOM vs closed Shadow DOM inside Web Components?
    - **Difficulty:** medium
    - **Topic Tag:** shadow-dom
    - **What the interviewer is checking:** Knowing standard Playwright CSS and `getBy*` locators pierce **open** shadow roots automatically by default (while XPath does not), whereas **closed** shadow roots hide internals from DOM queries and require semantic accessibility attributes or host interactions.
    - **A common wrong answer:** Writing complex `>>>` shadow-piercing combinators everywhere or expecting XPath locators to pierce shadow roots.
    - **Coding example:** yes

56. **`PW-056`**
    - **Question:** How do you capture and assert on a newly opened tab or OAuth popup window triggered by clicking a link with `target="_blank"`?
    - **Difficulty:** medium
    - **Topic Tag:** multi-tab
    - **What the interviewer is checking:** Registering `const popupPromise = page.waitForEvent('popup')` (or `context.waitForEvent('page')`) before `click()`, awaiting the new `Page`, calling `waitForLoadState()`, and interacting with the new `popup` object.
    - **A common wrong answer:** Continuing to call assertions on the original `page` expecting Playwright to auto-switch focus to the newest tab.
    - **Coding example:** yes

57. **`PW-057`**
    - **Question:** Show how to trigger a file download (`Content-Disposition: attachment` vs `download` attribute), wait for it deterministically, and assert both suggested filename and file contents without writing to permanent OS directories.
    - **Difficulty:** medium
    - **Topic Tag:** files
    - **What the interviewer is checking:** Registering `page.waitForEvent('download')` before `click()`, knowing inline PDFs without `download` / `Content-Disposition: attachment` render inline rather than firing `download`, and inspecting `download.suggestedFilename()` / `await download.path()` safely inside the isolated temp directory.
    - **A common wrong answer:** Reading `~/Downloads/report.pdf` directly from the OS user home folder (which fails in headless Playwright and parallel workers).
    - **Coding example:** yes

58. **`PW-058`**
    - **Question:** How has Playwright Component Testing evolved (the stories/galleries model and `mount()` fixture replacing removed `@playwright/experimental-ct-*` packages), and when should you pick it over React Testing Library (`jsdom`) or full E2E?
    - **Difficulty:** hard
    - **Topic Tag:** component-testing
    - **What the interviewer is checking:** Knowing legacy `@playwright/experimental-ct-*` packages were removed in favor of the framework-agnostic stories/galleries model with core `mount()` (`1.62+`) pointing at your own dev server—best when real CSS layout, portals, or media queries matter beyond `jsdom`, while keeping fast unit logic in RTL and user journeys in E2E.
    - **A common wrong answer:** Treating Playwright Component Testing as identical to `jsdom` or running hundreds of component permutation specs as slow full-backend E2E tests.
    - **Coding example:** no (`no-run`: component stories server / architectural trade-off)
    - **Compatibility:** Stories/galleries component testing model with typed `mount()` introduced in Playwright `1.62` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-162`).

59. **`PW-059`**
    - **Question:** `page.evaluate()` and `page.waitForFunction()`: how does browser-context serialization work, when are they useful (e.g., `localStorage`, canvas/DOM metrics), and when should you avoid them?
    - **Difficulty:** medium
    - **Topic Tag:** browser-apis
    - **What the interviewer is checking:** Knowing callbacks execute inside the browser sandbox (unable to close over Node variables—arguments must be JSON/serializable or `JSHandle`s), avoiding `waitForFunction` polling loops where web-first locators/assertions (`toHaveText`, `toHaveAttribute`, `toHaveJSProperty`) already exist cleanly.
    - **A common wrong answer:** Capturing a Node helper variable inside `page.evaluate(() => expectedArray.includes(...))` or using `page.waitForFunction()` instead of `expect(locator).toBeVisible()`.
    - **Coding example:** yes

60. **`PW-060`**
    - **Question:** Why does reusing a single `Playwright` instance across parallel JUnit 5 threads in Java crash, while `@playwright/test` handles parallel workers natively?
    - **Difficulty:** medium
    - **Topic Tag:** multi-language
    - **What the interviewer is checking:** Knowing Playwright Java objects (`Playwright`, `Browser`, `Page`) are **not thread-safe** so multi-threaded Java suites must create one `Playwright.create()` + `BrowserContext` per thread (`ThreadLocal`), whereas `@playwright/test` isolates each worker in its own OS Node process.
    - **A common wrong answer:** Sharing one static `Page` or `Playwright` singleton across `parallel` JUnit 5 methods.
    - **Coding example:** no

---

## Part 3: Advanced & Real-World (30 Questions — `PW-061` to `PW-090`)

### Debugging, Tracing, Timeouts & Retries (`PW-061` – `PW-068`)

61. **`PW-061`** `[MOST ASKED]`
    - **Question:** What data does Playwright Trace Viewer record (`DOM snapshots`, `network`, `console`, `source`), and why is `trace: 'on-first-retry'` the standard CI default?
    - **Difficulty:** medium
    - **Topic Tag:** debugging
    - **What the interviewer is checking:** Knowing Trace Viewer captures time-travel interactive DOM snapshots (inspectable DOM before/after each action), network waterfalls, and errors—and `'on-first-retry'` avoids CPU/storage overhead on passing tests while capturing traces for flakes.
    - **A common wrong answer:** Thinking traces are just MP4 video recordings where you cannot inspect live DOM selectors or response headers.
    - **Coding example:** no (`no-run`: Trace Viewer GUI inspection)

62. **`PW-062`**
    - **Question:** Contrast Playwright UI Mode (`--ui`), Playwright Inspector (`PWDEBUG=1`), and Codegen (`playwright codegen`)—when does each shine, and what Codegen output must you refactor before committing?
    - **Difficulty:** easy
    - **Topic Tag:** debugging
    - **What the interviewer is checking:** Using UI Mode for watch-mode time-travel locally, Inspector for line-by-line stepping, and Codegen for fast initial `getByRole`/`getByLabel` discovery while removing auto-recorded redundant steps or fragile IDs.
    - **A common wrong answer:** Pasting raw Codegen `.click()`/`.fill()` output straight into production without fixtures, assertions, or domain helpers.
    - **Coding example:** no (`no-run`: interactive GUI modes)

63. **`PW-063`**
    - **Question:** Explain the Playwright timeout hierarchy: `globalTimeout`, test `timeout`, `expect.timeout`, `actionTimeout`, and `navigationTimeout`. What happens if `actionTimeout: 0` is left unset while `timeout` is `30s`?
    - **Difficulty:** medium
    - **Topic Tag:** timeouts
    - **What the interviewer is checking:** Knowing `actionTimeout` defaults to no separate cap (bounded by test `timeout` minus teardown reserve), `expect.timeout` defaults to `5000ms`, and setting `actionTimeout` smaller than test `timeout` lets failures surface faster instead of hanging 30s on one missing button.
    - **A common wrong answer:** Raising the global test `timeout` from `30s` to `120s` when an assertion is timing out at `5000ms` (expect timeout stays `5s` unless `expect.timeout` changes).
    - **Coding example:** yes

64. **`PW-064`**
    - **Question:** Compare Playwright's retry modes: standard `'immediate'` retries, `retryStrategy: 'isolated'` (`1.62+`), conditional regex `retries` (`1.66+`), and `retryStrategy: 'deferred'` (`1.66+`).
    - **Difficulty:** hard
    - **Topic Tag:** retries
    - **What the interviewer is checking:** Understanding `'immediate'` retries as soon as a worker is free; `'isolated'` runs all retries sequentially at the end in a single worker to minimize interference; regex `retries: [{ count, condition }]` limits high retry counts strictly to infra/crash patterns; `'deferred'` queues retries after untouched tests and runs them in parallel up to `workers`.
    - **A common wrong answer:** Blindly setting `retries: 5` on everything so real application regressions hide behind noisy CI retries, or thinking `'isolated'` runs retries in parallel.
    - **Coding example:** yes
    - **Compatibility:** `retryStrategy: 'isolated'` (`1.62`, `[NEW <1yr]`), conditional regex `retries` & `retryStrategy: 'deferred'` (`1.66`, `[NEW <1yr]`) — verified `2027-01-01` via `https://playwright.dev/docs/api/class-testconfig#test-config-retry-strategy` and `https://playwright.dev/docs/release-notes#version-166`.

65. **`PW-065`**
    - **Question:** How can you automatically fail any Playwright test that triggers an uncaught browser `pageerror` or HTTP 500 server response, even if the DOM assertion happens to pass?
    - **Difficulty:** medium
    - **Topic Tag:** debugging
    - **What the interviewer is checking:** Attaching `page.on('pageerror', ...)` and `page.on('response', ...)` listeners inside an auto-fixture or base test fixture and failing in teardown unless explicitly expected.
    - **A common wrong answer:** Ignoring silent background 500 errors or uncaught JS console errors during E2E runs.
    - **Coding example:** yes

66. **`PW-066`**
    - **Question:** When is native CDP (`page.context().newCDPSession(page)`) or `connectOverCDP` appropriate (e.g., throttling CPU/network or connecting to an extension), and what portability trade-off does it carry?
    - **Difficulty:** hard
    - **Topic Tag:** browser-apis
    - **What the interviewer is checking:** Knowing CDP unlocks Chromium-only low-level features (CPU throttling, service worker inspection, `extension://` CDP connection in `1.66`), at the cost of not running on Firefox or WebKit.
    - **A common wrong answer:** Using CDP protocol calls everywhere instead of cross-browser Playwright APIs (`page.route`, `page.clock`).
    - **Coding example:** no (`no-run`: Chromium-specific `connectOverCDP` extension profile attachment)
    - **Compatibility:** Chromium-only; `browserType.connectOverCDP()` `extension://` URL support added in Playwright `1.66` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-166`).

67. **`PW-067`**
    - **Question:** How do `pytest-playwright` built-in fixtures work in Python, and how do you run Playwright Python suites in parallel cleanly with `pytest-xdist`?
    - **Difficulty:** medium
    - **Topic Tag:** multi-language
    - **What the interviewer is checking:** Using `pytest-playwright`'s built-in `page` / `context` / `browser_context_args` fixtures cleanly per test, running `pytest -n auto` with `pytest-xdist` (each xdist worker process runs its own browser safely), and configuring `--tracing=retain-on-failure` via pytest CLI flags.
    - **A common wrong answer:** Sharing a single global module-level Playwright `Page` across `pytest-xdist` workers or mixing `@playwright/test` JS workers with Python `pytest`.
    - **Coding example:** yes *(no-run — Python / pytest-xdist)*

68. **`PW-068`**
    - **Question:** Explain `--fail-on-flaky-tests` (`1.45+`), `--last-failed` (`1.44+`), the `failures` reporter (`1.65+`), and `onlyFailures` reporter option (`1.65+`) in a team's flaky-test triage workflow.
    - **Difficulty:** medium
    - **Topic Tag:** retries
    - **What the interviewer is checking:** Preventing silent "passed-on-retry" rot in CI with `--fail-on-flaky-tests`, filtering HTML/JSON/JUnit reports via `onlyFailures: true` or live `failures` reporter output, and re-running failed tests locally with `npx playwright test --last-failed`.
    - **A common wrong answer:** Celebrating a green CI pipeline without tracking tests that pass only on retry #2.
    - **Coding example:** no
    - **Compatibility:** `--last-failed` (`1.44`), `--fail-on-flaky-tests` (`1.45`), `failures` reporter & `onlyFailures` option (`1.65`, `[NEW <1yr]`) — verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-165` and `https://playwright.dev/docs/release-notes#version-144`.

### Parallelism, Sharding, Visual Diffs, Accessibility & CI (`PW-069` – `PW-078`)

69. **`PW-069`** `[MOST ASKED]`
    - **Question:** Explain how Playwright schedules workers across files vs within a single file (`fullyParallel`), and what goes wrong when tests in `serial` mode fail on test #1.
    - **Difficulty:** medium
    - **Topic Tag:** parallelism
    - **What the interviewer is checking:** Knowing by default files run in parallel while tests inside one file run sequentially on one worker (`fullyParallel: true` distributes individual tests across workers), and `mode: 'serial'` skips remaining tests in that describe block and retries the entire serial group together on failure.
    - **A common wrong answer:** Enabling `mode: 'serial'` on independent tests just to save a `beforeEach`, causing one flake to skip and re-run 10 unrelated tests.
    - **Coding example:** yes

70. **`PW-070`**
    - **Question:** How do `--shard=1/4` and the `blob` reporter + `npx playwright merge-reports` combine distributed GitHub Actions runners into a single unified HTML report?
    - **Difficulty:** hard
    - **Topic Tag:** ci-sharding
    - **What the interviewer is checking:** Understanding each shard runs a subset of tests outputting `--reporter=blob` zips to CI artifacts, followed by a fan-in job executing `merge-reports` into one combined HTML/JUnit report—and Playwright `1.65+` errors on empty shards unless `--pass-with-no-tests` is passed.
    - **A common wrong answer:** Trying to overwrite `playwright-report/index.html` artifacts across 4 parallel matrix jobs and losing shards 1–3.
    - **Coding example:** no
    - **Compatibility:** Empty-shard error behavior unless `--pass-with-no-tests` is passed updated in Playwright `1.65` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-165`).

71. **`PW-071`**
    - **Question:** How do `--shuffle` (`1.64+`) and named Playwright test `lock`s (`1.63+`) uncover hidden test coupling vs coordinating intentionally shared external resources?
    - **Difficulty:** hard
    - **Topic Tag:** parallelism
    - **What the interviewer is checking:** Randomizing execution order with `--shuffle` (with reproducible seeds) exposes tests relying on side effects of an earlier test, while named locks (`{ lock: 'billing-env' }` / `'-exclusive-'`) synchronize scarce shared resources without making the whole suite serial.
    - **A common wrong answer:** Running tests strictly alphabetically (`01_`, `02_`) to hide order dependency instead of making tests isolated.
    - **Coding example:** yes
    - **Compatibility:** Named test `lock` (`-exclusive-`) added in `1.63` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-163`); `--shuffle` and `test.describe.configure({ lock })` added in `1.64` (`[NEW <1yr]`, verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-164`).

72. **`PW-072`**
    - **Question:** How do Playwright `projects` model cross-browser matrices (`chromium`, `firefox`, `webkit`), mobile emulation (`devices['iPhone 15']`), and environment-specific filtering cleanly?
    - **Difficulty:** easy
    - **Topic Tag:** projects-config
    - **What the interviewer is checking:** Configuring `projects` with `use: { ...devices[...] }`, `testMatch`/`testIgnore`, and `grep` tags (`@smoke`) rather than duplicating configs.
    - **A common wrong answer:** Maintaining three separate `playwright.*.config.ts` files instead of using `projects`.
    - **Coding example:** yes

73. **`PW-073`**
    - **Question:** Show how `toHaveScreenshot()` compares pixels cleanly, why baselines generated on macOS fail in Linux CI (Docker font parity), and why animations/dynamic timestamps must be stabilized via `mask` and `animations: 'disabled'`.
    - **Difficulty:** medium
    - **Topic Tag:** visual-testing
    - **What the interviewer is checking:** Generating baselines inside the matched official Linux Docker container (`mcr.microsoft.com/playwright:v1.66.x-noble`), masking dynamic badges/clocks (`mask: [page.locator('.timestamp')]`), passing `animations: 'disabled'`, and avoiding huge `maxDiffPixelRatio` tolerances.
    - **A common wrong answer:** Raising `maxDiffPixelRatio: 0.25` after committing macOS Retina screenshots to fix Linux CI font anti-aliasing diffs.
    - **Coding example:** yes

74. **`PW-074`**
    - **Question:** How do you write data-driven / parameterized tests in Playwright (looping over test datasets, building unique test titles, and scoping fixtures cleanly)?
    - **Difficulty:** easy
    - **Topic Tag:** parameterized-tests
    - **What the interviewer is checking:** Iterating over static test tables at collection time to call `test(\`role \${role} sees \${expected}\`, ...)` with unique names (never dynamic duplicate titles, never putting `for` loops over `test()` inside hooks, and avoiding putting unrelated scenarios inside one giant multi-assertion loop).
    - **A common wrong answer:** Looping inside a single `test()` over 15 roles without `test.step` or isolation so failure #2 skips cases #3–#15, or generating duplicate test titles that fail registration.
    - **Coding example:** yes

75. **`PW-075`**
    - **Question:** How do you run automated WCAG accessibility audits with `@axe-core/playwright`, and what accessibility bugs can automated rules *never* catch?
    - **Difficulty:** medium
    - **Topic Tag:** accessibility
    - **What the interviewer is checking:** Integrating `new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()` after meaningful UI transitions, while knowing axe cannot judge meaningful focus order, alt-text accuracy, or keyboard-trap UX semantics without manual/keyboard assertions.
    - **A common wrong answer:** Claiming passing `@axe-core/playwright` proves 100% WCAG compliance across keyboard and screen-reader flows.
    - **Coding example:** yes

76. **`PW-076`**
    - **Question:** How does `await expect(locator).toMatchAriaSnapshot(...)` test complex component accessibility trees more cleanly than brittle HTML snapshots?
    - **Difficulty:** medium
    - **Topic Tag:** accessibility
    - **What the interviewer is checking:** Comparing serialized ARIA roles, accessible names, headings, and levels (`- heading "Cart" [level=2]`) so structural semantics are verified while ignoring CSS class/div wrapper churn.
    - **A common wrong answer:** Snapshotting raw `.innerHTML` strings that fail every time Tailwind classes or wrapper `<div>`s change.
    - **Coding example:** yes
    - **Compatibility:** `toMatchAriaSnapshot()` added in Playwright `1.49` (verified `2027-01-01` via `https://playwright.dev/docs/release-notes#version-149`); external `.aria.yml` templates in `1.50`, `AbortSignal` option in `1.62`.

77. **`PW-077`**
    - **Question:** In GitHub Actions CI, how should you configure Playwright workers, browser installation (`npx playwright install --with-deps`), caching, and artifacts (`playwright-report`)?
    - **Difficulty:** medium
    - **Topic Tag:** ci-sharding
    - **What the interviewer is checking:** Explaining why CI should limit `workers` (typically 2–4 matching GitHub runner vCPUs, not unbounded), avoid caching large browser binaries across OS caches when `install --with-deps chromium` is faster/cleaner, upload artifacts with `if: ${{ !cancelled() }}`, and match Node `22`/`24`/`26` (`1.65+`).
    - **A common wrong answer:** Installing all 3 browser engines in every PR job when the suite only runs `chromium`, and uploading reports only `if: success()`.
    - **Coding example:** no

78. **`PW-078`**
    - **Question:** When running Playwright inside Docker (`mcr.microsoft.com/playwright`), why must `--ipc=host` (or `--shm-size`) and matched npm/Docker image versions be configured?
    - **Difficulty:** hard
    - **Topic Tag:** ci-docker
    - **What the interviewer is checking:** Knowing Linux containers default `/dev/shm` to `64MB`, causing Chromium renderer tab crashes (`Target crashed`) under heavy pages unless `--ipc=host` or larger shm is provided, and Docker image tag must match exact `@playwright/test` version.
    - **A common wrong answer:** Increasing Playwright `timeout` when Chromium tabs crash randomly inside Docker with `Target page, context or browser has been closed`.
    - **Coding example:** no (`no-run`: Docker container runtime configuration)

### Real-World Debugging Scenarios (`PW-079` – `PW-090`)

79. **`PW-079`** `[MOST ASKED]`
    - **Question:** Scenario: A test clicks "Add to Cart" right after `page.goto()` in a Next.js/React SSR app, the click succeeds with zero error, yet nothing happens. Diagnose the SSR hydration race and fix it.
    - **Difficulty:** hard
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Recognizing SSR rendered the HTML `<button>` immediately (so Playwright saw it attached, visible, and enabled), clicked *before* JS hydrated event listeners—fixed by waiting for interactive readiness signal or clicking/retried state via `toPass` / disabled-until-hydrated / observable network/DOM effect.
    - **A common wrong answer:** Adding `waitForTimeout(2000)` after every `goto()` or blaming Playwright's `click()` actionability checks.
    - **Coding example:** yes

80. **`PW-080`** `[MOST ASKED]`
    - **Question:** Scenario: A test runs green locally (`--workers=1`), yet fails intermittently under CI (`--workers=4`) on a shared search/delete dashboard page. Diagnose the cross-worker race and design isolation.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Spotting two workers mutating the same shared DB record/filter/user concurrently; fixing via per-test unique fixtures/IDs or per-worker namespaces (`testInfo.parallelIndex`), verified locally with `--repeat-each=10 --workers=4 --shuffle`.
    - **A common wrong answer:** Setting `workers: 1` permanently in `playwright.config.ts` and giving up parallel execution speed.
    - **Coding example:** yes

81. **`PW-081`**
    - **Question:** Scenario: You register `page.route('**/api/catalog', ...)` *before* `page.goto()`, yet an offline Service Worker serves cached responses and your Playwright route mock never triggers. Diagnose and fix it.
    - **Difficulty:** hard
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Recognizing browser Service Workers intercept `fetch()` *inside* the browser before hitting Playwright's CDP network layer unless `serviceWorkers: 'block'` is set in `test.use(...)` / `newContext()` (or testing SWs explicitly via context workers).
    - **A common wrong answer:** Assuming `page.route` always supersedes registered Service Workers or deleting the Service Worker from production code to appease tests.
    - **Coding example:** yes

82. **`PW-082`**
    - **Question:** Scenario: A signup/checkout E2E suite passes locally against `.env.local` yet fails intermittently with `409 Conflict` duplicate-email errors when multiple PR preview builds share one staging database. Design a resilient test data & multi-environment config strategy.
    - **Difficulty:** medium
    - **Topic Tag:** test-data
    - **What the interviewer is checking:** Using per-test synthetic data factories (`crypto.randomUUID()`, `parallelIndex` prefixes), API setup/teardown inside fixtures, and isolated `.env` target profiles (`baseURL`, credentials) per environment without global DB truncation across parallel runs.
    - **A common wrong answer:** Hardcoding `"test@example.com"` across every PR preview build and running `DELETE FROM users` before every test.
    - **Coding example:** yes

83. **`PW-083`**
    - **Question:** Scenario: After adding `page.route('**/api/profile', ...)` to inject a mock user role, the app crashes with CORS errors or infinite request loops when the mock calls `route.fetch()`. Diagnose why.
    - **Difficulty:** hard
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Recognizing `page.route` intercepts preflight `OPTIONS` requests too if not gated by `route.request().method()` (or `fulfill` missing CORS headers on cross-origin URLs), or `fetch()` inside `evaluate` re-entering the same route matcher.
    - **A common wrong answer:** Disabling browser web-security flags (`--disable-web-security`) instead of handling `OPTIONS` / `continue()` cleanly in the route handler.
    - **Coding example:** yes

84. **`PW-084`**
    - **Question:** Scenario: Tests occasionally finish all assertions green and then crash during teardown with `Target page, context or browser has been closed`. Trace the un-awaited async bug (`no-floating-promises`) and fix it.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Identifying a missing `await` on a Playwright action, assertion, or async `page.route` handler still executing *after* the test function exited and Playwright began closing the `BrowserContext`—prevented systematically with `@typescript-eslint/no-floating-promises`.
    - **A common wrong answer:** Blaming Chromium crashes or adding `waitForTimeout(500)` at the end of every test instead of auditing un-awaited Promises.
    - **Coding example:** yes

85. **`PW-085`**
    - **Question:** Scenario: A suite assigns test login accounts using `users[testInfo.workerIndex]`; everything passes on clean runs, yet every subsequent test fails with `TypeError: Cannot read properties of undefined` as soon as one test fails earlier. Diagnose and fix.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Distinguishing `workerIndex` (increments monotonically each time Playwright spawns a fresh replacement worker process after a failure) from `parallelIndex` (bounded `0 .. workers - 1`).
    - **A common wrong answer:** Pre-creating 100 dummy accounts for `workerIndex` instead of switching the pool index to `testInfo.parallelIndex`.
    - **Coding example:** yes

86. **`PW-086`**
    - **Question:** Scenario: A suite shares one `let page` initialized in `test.beforeAll` across 6 tests to "save login time"; test #3 leaves a modal open, and tests #4–#6 all fail mysteriously. Diagnose and fix properly.
    - **Difficulty:** easy
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Identifying destroyed test isolation caused by sharing one manual `Page` across `test.beforeAll` instead of using per-test isolated `{ page }` + `storageState` auth reuse.
    - **A common wrong answer:** Writing defensive `await page.keyboard.press('Escape')` cleanup hacks in `afterEach` while keeping the shared `beforeAll` page.
    - **Coding example:** yes

87. **`PW-087`**
    - **Question:** Scenario: Clicking "Pay Now" opens a third-party popup window, executes a redirect callback, and closes the popup—sometimes faster than `popup.waitForLoadState()` finishes, throwing `Target closed`. How do you make the assertion resilient?
    - **Difficulty:** hard
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Understanding fast-closing OAuth/payment popups close naturally after callback; handle popup events defensively (or wait for the callback effect / URL on the opener `page` + `popup.waitForEvent('close')` rather than assuming the popup stays open for assertions after submit).
    - **A common wrong answer:** Trying to inspect elements on `popup` *after* clicking its final "Confirm" button without expecting the popup to close.
    - **Coding example:** no (`no-run`: fast-closing external third-party OAuth/payment popup simulation)

88. **`PW-088`**
    - **Question:** Scenario: A button is inside an animated drawer (`transition: transform 300ms`). Playwright clicks mid-slide or times out reporting "element is not stable." Compare diagnosing the animation vs masking/disabling reduced motion.
    - **Difficulty:** medium
    - **Topic Tag:** debugging-scenario
    - **What the interviewer is checking:** Understanding Playwright's stability check waits for two consecutive animation frames at identical coordinates; slow CI animations can exceed short timeouts or miss targets—solved with `reducedMotion: 'reduce'` in test config (when CSS respects `prefers-reduced-motion`) or waiting for drawer transition completion (`toHaveCSS`/end state) without `force: true`.
    - **A common wrong answer:** Adding `force: true` to every click on animated drawers (clicking off-target mid-slide!).
    - **Coding example:** yes

89. **`PW-089`**
    - **Question:** Implementation exercise: Trigger an async background CSV export via UI, poll `GET /api/exports/:id` deterministically using `expect.poll()` until `status === 'ready'`, and assert the downloaded file contents.
    - **Difficulty:** medium
    - **Topic Tag:** implementation
    - **What the interviewer is checking:** Combining `expect.poll()` against `request.get(...)` for non-DOM async status transitions with `Promise.all([page.waitForEvent('download'), ...])` and temp stream inspection—zero `waitForTimeout()` sleeps.
    - **A common wrong answer:** Sleeping 10 seconds with `waitForTimeout(10_000)` before clicking Download.
    - **Coding example:** yes

90. **`PW-090`**
    - **Question:** Implementation exercise: Build a reusable TypeScript `test.extend()` fixture pairing a `CheckoutPage` POM, per-test API entity seeding + guaranteed teardown cleanup, and automatic failure `pageerror` reporting.
    - **Difficulty:** hard
    - **Topic Tag:** implementation
    - **What the interviewer is checking:** Composing multiple Playwright fixtures cleanly (`request`, `page`, `testInfo`), seeding unique test state before `await use(...)`, running cleanup inside `finally` so failed assertions still clean up, and capturing uncaught `pageerror` exceptions.
    - **A common wrong answer:** Putting cleanup code at the bottom line of each `test()` body (skipped whenever an earlier assertion throws) or putting global shared instances inside module scope.
    - **Coding example:** yes

---

## Changes (`2027-01-01` Amendment)

- Verified all version-specific claims against official `https://playwright.dev/docs/release-notes`, `https://playwright.dev/docs/api/class-testconfig`, `https://github.com/microsoft/playwright/releases`, `https://www.npmjs.com/package/@playwright/test`, and `https://nodejs.org/en/about/previous-releases`; removed unverified `--only-failures`, AV1 MP4, RFC 6265/1.66 visible-only claims and corrected `retryStrategy: 'isolated'` (`1.62` sequential end-of-run single-worker retries) vs `'deferred'` (`1.66` parallel end-of-run retries), `failures` reporter + `onlyFailures` option (`1.65`), `--last-failed` (`1.44`), test `lock` (`1.63`/`1.64`), and `--shuffle` (`1.64`).
- Swapped questions per review while preserving IDs `PW-001`–`PW-090` and `20` `[MOST ASKED]`:
  - `PW-015` -> test tags (`@smoke`, `tag`) and `--grep` / `--grep-invert` selection.
  - `PW-043` -> multi-environment config (`baseURL`, credentials via env vars / `dotenv` / `projects`).
  - `PW-044` -> `test.describe`, `beforeEach`/`afterEach` hooks, and annotations (`skip`, `fixme`, `slow`, `fail`).
  - `PW-058` -> Playwright Component Testing overview (`1.62+` stories/galleries `mount()` replacing removed `@playwright/experimental-ct-*` packages vs RTL vs E2E; `Content-Disposition` download note consolidated cleanly into `PW-057`).
  - `PW-059` -> `page.evaluate()` / `page.waitForFunction()` (replacing duplicate clipboard-permission question overlapping `PW-053`).
  - `PW-067` -> `pytest-playwright` built-in fixtures and parallel execution with `pytest-xdist` in Python.
  - `PW-074` -> data-driven / parameterized tests (looping datasets, unique test titles, avoiding shared loop pitfalls).

---

## Script-Computed Verification Checklist

*Computed via Node.js script (`verify_outlines.mjs`) on `2027-01-01`:*

- **Total questions:** `90` (`PW-001` – `PW-090`; `90` unique IDs, `90` unique question texts, contiguous `true`)
- **Part sizes:** Part 1 = `30`, Part 2 = `30`, Part 3 = `30`
- **Difficulty mix:**
  - Part 1: `easy: 22`, `medium: 8`, `hard: 0`
  - Part 2: `easy: 3`, `medium: 22`, `hard: 5`
  - Part 3: `easy: 4`, `medium: 16`, `hard: 10`
  - **Total:** `easy: 29`, `medium: 46`, `hard: 15`
- **Top 20 Most Asked (`[MOST ASKED]`):** `20` (`PW-001`, `PW-002`, `PW-007`, `PW-009`, `PW-011`, `PW-016`, `PW-017`, `PW-018`, `PW-023`, `PW-031`, `PW-036`, `PW-039`, `PW-040`, `PW-045`, `PW-047`, `PW-054`, `PW-061`, `PW-069`, `PW-079`, `PW-080` — Part 1: `9`, Part 2: `7`, Part 3: `4`)
- **Coding examples (`yes`):** `79 / 90` (`87.8%`, >= `60%` floor; `11` marked `no`; per part: Part 1 = `29`, Part 2 = `28`, Part 3 = `22`)
- **SEO metadata constraints:** All 4 titles `<= 60` chars (`56, 55, 55, 51`); all 4 meta descriptions `<= 155` chars (`136, 137, 137, 138`).
