const LAST_UPDATED = "January 2, 2027";
const PUBLISHED_AT = "2027-01-02T16:40:00+05:30";

export const playwrightInterviewQuestions = {
  title: "90 Playwright Interview Questions & Answers (2027 Guide)",
  description:
    "90 vetted Playwright interview questions covering locators, auto-waiting, fixtures, storageState, API mocking, tracing, and CI sharding.",
  slug: "playwright-interview-questions",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "16 min read",
  difficulty: "All Levels",
  image:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "Playwright",
    "Interview Prep",
    "Test Automation",
    "TypeScript",
    "CI Sharding",
    "QA Engineering",
  ],
  keywords: [
    "playwright interview questions",
    "90 playwright interview questions",
    "playwright interview questions and answers",
    "senior sdet playwright guide",
    "playwright automation framework interview",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/playwright-interview-questions#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/playwright-interview-questions",
        },
        headline: "90 Playwright Interview Questions & Answers (2027 Guide)",
        description:
          "90 vetted Playwright interview questions covering locators, auto-waiting, fixtures, storageState, API mocking, tracing, and CI sharding.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2564&auto=format&fit=crop",
        datePublished: PUBLISHED_AT,
        dateModified: PUBLISHED_AT,
        author: {
          "@type": "Person",
          name: "Ramkumar Khubchandani",
          url: "https://www.linkedin.com/in/ramkumar-khubchandani-b7097a81/",
          jobTitle: "Principal Engineer",
        },
        publisher: {
          "@type": "Organization",
          name: "OutlineDev",
          url: "https://www.outlinedev.com",
          logo: {
            "@type": "ImageObject",
            url: "https://www.outlinedev.com/logo-outlinedev-icon.png",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.outlinedev.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blogs",
            item: "https://www.outlinedev.com/blogs",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "90 Playwright Interview Questions & Answers (2027 Guide)",
            item: "https://www.outlinedev.com/blogs/playwright-interview-questions",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "study-roadmap",
      label: "1. Suggested Study Order: Three Parts",
    },
    {
      id: "top-20-most-asked",
      label: "2. Top 20 Most Asked Questions (Cheat Sheet)",
    },
    {
      id: "all-90-questions-index",
      label: "3. Complete 90-Question Directory (PW-001 to PW-090)",
    },
    {
      id: "related-deep-dives",
      label: "4. Companion Guides & JavaScript Foundation",
    },
    {
      id: "next-steps-and-mentors",
      label: "5. Training & 1-on-1 Playwright Mentors",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 16 min</span>
        <span>•</span>
        <span>90 Questions Across 3 Parts (@playwright/test 1.66.1 Verified)</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        90 Playwright Interview Questions &amp; Answers (2027 Guide)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> SDETs, QA automation engineers, frontend leads, and full-stack developers preparing for technical interviews on Playwright—from user-facing locators and auto-waiting mechanics up to custom fixtures, <code>storageState</code> architecture, network interception, CI sharding, and production debugging.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed m-0">
        <strong>How to study this bank:</strong> Start with the 3-part progression below, review the <strong>Top 20 Most Asked</strong> cheat sheet for fast revision, or jump straight into any individual question in our complete 90-question directory. Every runnable snippet across Parts 1–3 was executed against live headless Chromium (<code>@playwright/test 1.66.1</code>) on local test servers—zero invented APIs or unverified guesses.
      </p>
    </header>

    <!-- Collapsible Mobile TOC -->
    <details class="lg:hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
      <summary class="font-bold text-slate-900 dark:text-white cursor-pointer select-none flex items-center justify-between text-base">
        <span>Table of Contents</span>
        <span class="text-xs font-mono text-slate-500">Tap to expand</span>
      </summary>
      <ul class="mt-3 space-y-2 text-sm list-none pl-0">
        <li><a href="#study-roadmap" class="text-emerald-700 dark:text-emerald-400 font-semibold">1. Suggested Study Order: Three Parts</a></li>
        <li><a href="#top-20-most-asked" class="text-emerald-700 dark:text-emerald-400 font-semibold">2. Top 20 Most Asked Questions</a></li>
        <li><a href="#all-90-questions-index" class="text-emerald-700 dark:text-emerald-400 font-semibold">3. Complete 90-Question Directory</a></li>
        <li><a href="#related-deep-dives" class="text-emerald-700 dark:text-emerald-400 font-semibold">4. Companion Guides &amp; JS Hub</a></li>
        <li><a href="#next-steps-and-mentors" class="text-emerald-700 dark:text-emerald-400 font-semibold">5. Training &amp; 1-on-1 Mentors</a></li>
      </ul>
    </details>

    <!-- 1. Study Roadmap -->
    <section class="space-y-6">
      <h2 id="study-roadmap" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Suggested Study Order: Three Parts (PW-001 to PW-090)
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <a href="/blogs/playwright-interview-questions-fundamentals" class="block p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 hover:border-emerald-500 transition shadow-sm no-underline">
          <span class="text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-300 font-bold">Part 1 • PW-001–PW-030</span>
          <h3 class="text-lg font-black text-slate-900 dark:text-white mt-2 mb-2">Fundamentals (30)</h3>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed m-0">
            Out-of-process WebSocket architecture, <code>BrowserContext</code> isolation, <code>getByRole</code> &amp; strict mode, auto-waiting actionability, web-first assertions, uploads, dialogs, and SPA URL checks.
          </p>
        </a>
        <a href="/blogs/playwright-interview-questions-intermediate" class="block p-6 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/60 hover:border-indigo-500 transition shadow-sm no-underline">
          <span class="text-xs font-mono uppercase tracking-wider text-indigo-800 dark:text-indigo-300 font-bold">Part 2 • PW-031–PW-060</span>
          <h3 class="text-lg font-black text-slate-900 dark:text-white mt-2 mb-2">Intermediate (30)</h3>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed m-0">
            Custom <code>test.extend()</code> fixtures, POM boundaries, <code>storageState</code> &amp; setup projects, parallel multi-role auth, <code>request</code> API testing, <code>page.route()</code> / HAR / WebSocket mocking, <code>page.clock</code>, and iframes.
          </p>
        </a>
        <a href="/blogs/playwright-interview-questions-advanced" class="block p-6 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/60 hover:border-rose-500 transition shadow-sm no-underline">
          <span class="text-xs font-mono uppercase tracking-wider text-rose-800 dark:text-rose-300 font-bold">Part 3 • PW-061–PW-090</span>
          <h3 class="text-lg font-black text-slate-900 dark:text-white mt-2 mb-2">Advanced &amp; Scenarios (30)</h3>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed m-0">
            Trace Viewer, timeout hierarchy, <code>retryStrategy</code> modes, <code>--shard</code> + <code>blob</code> merging, <code>--shuffle</code> &amp; locks, visual diffs, <code>toMatchAriaSnapshot()</code>, Docker SHM, and 12 real-world debugging scenarios.
          </p>
        </a>
      </div>
    </section>

    <!-- 2. Top 20 Most Asked -->
    <section class="space-y-6">
      <h2 id="top-20-most-asked" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. Top 20 Most Asked Questions (Quick Revision Cheat Sheet)
      </h2>
      <p class="text-sm text-slate-700 dark:text-slate-300">
        Prepare these high-frequency questions first. Each card gives the concise answer and links directly to the full worked example, interviewer checklist, and follow-up question in Parts 1–3.
      </p>

      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-001: Out-of-process WebSocket architecture vs Selenium WebDriver &amp; Cypress</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-001" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full answer (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Playwright drives browsers out-of-process over a persistent bidirectional WebSocket channel rather than HTTP commands per action or in-frame scripts, enabling fast multi-tab and cross-origin orchestration.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-002: Browser vs BrowserContext vs Page hierarchy &amp; millisecond isolation</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-002" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">One OS <code>Browser</code> process hosts dozens of lightweight incognito-like <code>BrowserContext</code> profiles with isolated cookies and storage, eliminating expensive cold browser restarts between tests.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-007: Why getByRole() is preferred over CSS/XPath &amp; accessible names</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-007" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>getByRole(role, { name })</code> targets WAI-ARIA semantics just like users and assistive tech, resisting CSS refactors while catching inaccessible clickable markup automatically.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-009: Locator strict mode &amp; resolving "strict mode violation" errors cleanly</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-009" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Playwright actions and assertions fail loudly when a locator resolves to multiple DOM nodes instead of silently clicking the first—disambiguate by scoping containers with <code>filter()</code> rather than blindly calling <code>.first()</code>.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-011: Why Locator objects never throw StaleElementReferenceException</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-011" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">A <code>Locator</code> stores lazy query instructions re-evaluated fresh against the live DOM on every call, unlike legacy cached node references (<code>ElementHandle</code>).</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-016: The 5 actionability checks before click() vs fill() &amp; hover()</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-016" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Before clicking, Playwright auto-waits for the target to be attached, visible, stable (two rAF frames), receiving pointer events (unobscured), and enabled.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-017: await expect(locator).toBeVisible() vs expect(await locator.isVisible())</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-017" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>locator.isVisible()</code> returns a single non-retrying instantaneous boolean that flakes on async renders, whereas web-first <code>expect(locator).toBeVisible()</code> auto-retries until true or timeout.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-018: Why waitForTimeout() is an anti-pattern &amp; deterministic replacements</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-018" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Fixed sleeps both pad runtime on fast machines and flake under CI spikes; synchronize on web-first assertions, <code>waitForResponse()</code>, or <code>page.clock</code> instead.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-023: Comparing expect.soft(), expect.poll(), and expect().toPass()</strong>
            <a href="/blogs/playwright-interview-questions-fundamentals#q-pw-023" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Use <code>expect.soft</code> to collect multiple field failures in one pass, <code>expect.poll</code> to retry async API/value checks, and <code>toPass()</code> to retry multi-line action + assertion blocks.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-031: Custom fixtures (test.extend()) with await use(...) vs beforeEach hooks</strong>
            <a href="/blogs/playwright-interview-questions-intermediate#q-pw-031" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Fixtures initialize lazily only for tests requesting them and encapsulate setup + guaranteed teardown in one composable dependency block.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-036: Assertions in test bodies vs Page Object methods &amp; expectReady()</strong>
            <a href="/blogs/playwright-interview-questions-intermediate#q-pw-036" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Keep outcome assertions in test specs so behavior stays visible and Page Object actions work for both positive and negative cases, exposing <code>Locator</code>s instead of returning booleans.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-039: What storageState captures vs omits (cookies/localStorage vs sessionStorage)</strong>
            <a href="/blogs/playwright-interview-questions-intermediate#q-pw-039" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>storageState</code> saves cookies and <code>localStorage</code> (plus IndexedDB with <code>{ indexedDB: true }</code>), omitting <code>sessionStorage</code> and in-memory JS tokens.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-040: Setup projects (dependencies + teardown) vs legacy globalSetup</strong>
            <a href="/blogs/playwright-interview-questions-intermediate#q-pw-040" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full guide (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Setup projects run inside the Playwright test runner—so auth failures capture Trace Viewer ZIPs, screenshots, HTML reports, fixtures, and guaranteed paired <code>teardown</code> projects.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-045: APIRequestContext (request fixture) vs page.evaluate(fetch)</strong>
            <a href="/blogs/playwright-interview-questions-intermediate#q-pw-045" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>request</code> runs from Node bypassing browser CORS restrictions while sharing the context's cookie store cleanly without needing a rendered page.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-047: page.route() fulfill, continue, abort &amp; patching live JSON with route.fetch()</strong>
            <a href="/blogs/playwright-interview-questions-intermediate#q-pw-047" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Use <code>route.fetch()</code> followed by <code>route.fulfill({ response, json })</code> to mutate specific fields from real backend responses while keeping real status codes and headers intact.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-054: Nested iframe chaining with page.frameLocator() vs page.frame()</strong>
            <a href="/blogs/playwright-interview-questions-intermediate#q-pw-054" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>frameLocator()</code> resolves nested frames lazily with full auto-waiting whenever an iframe renders asynchronously, unlike <code>page.frame()</code> which returns <code>null</code> immediately if not yet attached.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-061: Playwright Trace Viewer artifacts &amp; trace: 'on-first-retry' in CI</strong>
            <a href="/blogs/playwright-interview-questions-advanced#q-pw-061" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full answer (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Traces record interactive before/after DOM snapshots, network waterfalls, console logs, and source—and <code>on-first-retry</code> keeps green CI runs fast while capturing complete debug traces on failures.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-069: Worker scheduling across files vs fullyParallel &amp; serial mode pitfalls</strong>
            <a href="/blogs/playwright-interview-questions-advanced#q-pw-069" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">By default files run concurrently while intra-file tests run sequentially on one worker; <code>fullyParallel: true</code> parallelizes per test, whereas <code>serial</code> skips remaining siblings on any failure.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-079: Scenario: Fixing SSR pre-hydration dropped clicks in React/Next.js</strong>
            <a href="/blogs/playwright-interview-questions-advanced#q-pw-079" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">SSR buttons appear visible and enabled before JS wires click listeners—fix cleanly via hydration readiness attributes/disabled states or atomic <code>toPass()</code> retries, never <code>waitForTimeout</code>.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">PW-080: Scenario: Fixing --workers=4 CI flakes on shared dashboards</strong>
            <a href="/blogs/playwright-interview-questions-advanced#q-pw-080" class="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">Full example (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Isolate test mutations using synthetic per-test UUID records/namespaces and stress-test concurrency locally with <code>--repeat-each=10 --workers=4 --shuffle</code>.</p>
        </div>
      </div>
    </section>

    <!-- 3. Complete 90-Question Directory -->
    <section class="space-y-8">
      <h2 id="all-90-questions-index" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Complete 90-Question Directory (PW-001 to PW-090)
      </h2>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
        <!-- Part 1 Directory -->
        <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
            <h3 class="text-sm font-black text-slate-900 dark:text-white m-0">Part 1: Fundamentals (PW-001–030)</h3>
            <a href="/blogs/playwright-interview-questions-fundamentals" class="text-emerald-700 dark:text-emerald-400 font-bold hover:underline">Open →</a>
          </div>
          <ul class="space-y-1.5 list-none pl-0 m-0 text-slate-700 dark:text-slate-300">
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-001" class="hover:text-emerald-600 font-semibold">PW-001: WebSocket architecture vs Selenium/Cypress</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-002" class="hover:text-emerald-600 font-semibold">PW-002: Browser, BrowserContext &amp; Page isolation</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-003" class="hover:text-emerald-600">PW-003: Test isolation vs leaked backend state</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-004" class="hover:text-emerald-600">PW-004: TypeScript vs Python vs Java APIs</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-005" class="hover:text-emerald-600">PW-005: Key sections of playwright.config.ts</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-006" class="hover:text-emerald-600">PW-006: webServer, reuseExistingServer &amp; per-project</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-007" class="hover:text-emerald-600 font-semibold">PW-007: getByRole() &amp; accessible names</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-008" class="hover:text-emerald-600">PW-008: getByLabel vs Placeholder/Alt/Title</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-009" class="hover:text-emerald-600 font-semibold">PW-009: Locator strict mode violations</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-010" class="hover:text-emerald-600">PW-010: getByText substring vs exact vs regex</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-011" class="hover:text-emerald-600 font-semibold">PW-011: Why Locators never go stale</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-012" class="hover:text-emerald-600">PW-012: .filter({ hasText, hasNot }) &amp; chaining</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-013" class="hover:text-emerald-600">PW-013: getByTestId &amp; avoiding .first()</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-014" class="hover:text-emerald-600">PW-014: locator.and() and locator.or()</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-015" class="hover:text-emerald-600">PW-015: Test tags, --grep &amp; --grep-invert</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-016" class="hover:text-emerald-600 font-semibold">PW-016: 5 actionability checks on click/fill/hover</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-017" class="hover:text-emerald-600 font-semibold">PW-017: expect(loc).toBeVisible() vs isVisible()</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-018" class="hover:text-emerald-600 font-semibold">PW-018: Replacing waitForTimeout anti-patterns</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-019" class="hover:text-emerald-600">PW-019: toHaveText vs toHaveValue vs toHaveAttribute</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-020" class="hover:text-emerald-600">PW-020: force: true vs dispatchEvent false passes</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-021" class="hover:text-emerald-600">PW-021: toHaveCount() vs rows.count()</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-022" class="hover:text-emerald-600">PW-022: Avoiding waitForLoadState('networkidle')</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-023" class="hover:text-emerald-600 font-semibold">PW-023: expect.soft, expect.poll &amp; toPass()</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-024" class="hover:text-emerald-600">PW-024: Deterministic not.toBeVisible() lifecycle</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-025" class="hover:text-emerald-600">PW-025: fill() vs pressSequentially() handlers</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-026" class="hover:text-emerald-600">PW-026: check/uncheck/setChecked &amp; selectOption</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-027" class="hover:text-emerald-600">PW-027: File uploads via setInputFiles/filechooser</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-028" class="hover:text-emerald-600">PW-028: Dialog auto-dismissal &amp; listener order</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-029" class="hover:text-emerald-600">PW-029: hover() and dragTo() without pixel math</a></li>
            <li><a href="/blogs/playwright-interview-questions-fundamentals#q-pw-030" class="hover:text-emerald-600">PW-030: SPA routing with toHaveURL vs waitForNavigation</a></li>
          </ul>
        </div>

        <!-- Part 2 Directory -->
        <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
            <h3 class="text-sm font-black text-slate-900 dark:text-white m-0">Part 2: Intermediate (PW-031–060)</h3>
            <a href="/blogs/playwright-interview-questions-intermediate" class="text-emerald-700 dark:text-emerald-400 font-bold hover:underline">Open →</a>
          </div>
          <ul class="space-y-1.5 list-none pl-0 m-0 text-slate-700 dark:text-slate-300">
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-031" class="hover:text-emerald-600 font-semibold">PW-031: Custom fixtures test.extend() &amp; use()</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-032" class="hover:text-emerald-600">PW-032: Test-scoped vs worker-scoped fixtures</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-033" class="hover:text-emerald-600">PW-033: { auto: true } runtime guard fixtures</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-034" class="hover:text-emerald-600">PW-034: Fixture setup &amp; LIFO teardown order</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-035" class="hover:text-emerald-600">PW-035: Composing lean POMs via fixtures</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-036" class="hover:text-emerald-600 font-semibold">PW-036: Assertions in tests vs Page Objects</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-037" class="hover:text-emerald-600">PW-037: Custom expect.extend &amp; test.step()</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-038" class="hover:text-emerald-600">PW-038: Parameterized option fixtures</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-039" class="hover:text-emerald-600 font-semibold">PW-039: storageState scope vs sessionStorage</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-040" class="hover:text-emerald-600 font-semibold">PW-040: Setup projects + teardown vs globalSetup</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-041" class="hover:text-emerald-600">PW-041: Parallel multi-role auth without revokes</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-042" class="hover:text-emerald-600">PW-042: Fast HTTP POST auth -&gt; storageState</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-043" class="hover:text-emerald-600">PW-043: Multi-env baseURL &amp; dotenv config</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-044" class="hover:text-emerald-600">PW-044: describe, hooks, skip, fixme, slow, fail</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-045" class="hover:text-emerald-600 font-semibold">PW-045: request fixture vs page.evaluate(fetch)</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-046" class="hover:text-emerald-600">PW-046: Sharing page.request cookies with page</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-047" class="hover:text-emerald-600 font-semibold">PW-047: page.route() fulfill/abort/continue/fetch</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-048" class="hover:text-emerald-600">PW-048: Registering waitForResponse before click</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-049" class="hover:text-emerald-600">PW-049: LIFO route precedence &amp; route.fallback()</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-050" class="hover:text-emerald-600">PW-050: HAR playback via page.routeFromHAR</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-051" class="hover:text-emerald-600">PW-051: Deterministic timers with page.clock</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-052" class="hover:text-emerald-600">PW-052: Mocking frames via page.routeWebSocket</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-053" class="hover:text-emerald-600">PW-053: Clipboard, geolocation &amp; WebAuthn APIs</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-054" class="hover:text-emerald-600 font-semibold">PW-054: Nested iframes via page.frameLocator()</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-055" class="hover:text-emerald-600">PW-055: Open vs closed Shadow DOM locators</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-056" class="hover:text-emerald-600">PW-056: target="_blank" tabs &amp; waitForEvent(popup)</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-057" class="hover:text-emerald-600">PW-057: Isolated download stream verification</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-058" class="hover:text-emerald-600">PW-058: Stories mount() component model vs RTL/E2E</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-059" class="hover:text-emerald-600">PW-059: page.evaluate serialization boundaries</a></li>
            <li><a href="/blogs/playwright-interview-questions-intermediate#q-pw-060" class="hover:text-emerald-600">PW-060: Java thread-safety vs TS worker processes</a></li>
          </ul>
        </div>

        <!-- Part 3 Directory -->
        <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
            <h3 class="text-sm font-black text-slate-900 dark:text-white m-0">Part 3: Advanced (PW-061–090)</h3>
            <a href="/blogs/playwright-interview-questions-advanced" class="text-emerald-700 dark:text-emerald-400 font-bold hover:underline">Open →</a>
          </div>
          <ul class="space-y-1.5 list-none pl-0 m-0 text-slate-700 dark:text-slate-300">
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-061" class="hover:text-emerald-600 font-semibold">PW-061: Trace Viewer data &amp; on-first-retry</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-062" class="hover:text-emerald-600">PW-062: UI Mode vs Inspector vs Codegen</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-063" class="hover:text-emerald-600">PW-063: Timeout hierarchy &amp; actionTimeout</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-064" class="hover:text-emerald-600">PW-064: isolated, deferred &amp; regex retries</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-065" class="hover:text-emerald-600">PW-065: Failing tests on pageerror &amp; HTTP 500</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-066" class="hover:text-emerald-600">PW-066: Direct CDP sessions &amp; connectOverCDP</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-067" class="hover:text-emerald-600">PW-067: pytest-playwright &amp; pytest-xdist Python</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-068" class="hover:text-emerald-600">PW-068: --fail-on-flaky-tests, --last-failed &amp; failures</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-069" class="hover:text-emerald-600 font-semibold">PW-069: fullyParallel scheduling vs serial mode</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-070" class="hover:text-emerald-600">PW-070: --shard, blob reporter &amp; merge-reports</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-071" class="hover:text-emerald-600">PW-071: --shuffle &amp; named Playwright test locks</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-072" class="hover:text-emerald-600">PW-072: Cross-browser &amp; mobile project matrices</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-073" class="hover:text-emerald-600">PW-073: Visual diffs, mask &amp; Linux Docker parity</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-074" class="hover:text-emerald-600">PW-074: Data-driven parameterized tests</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-075" class="hover:text-emerald-600">PW-075: WCAG audits with @axe-core/playwright</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-076" class="hover:text-emerald-600">PW-076: toMatchAriaSnapshot() semantic trees</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-077" class="hover:text-emerald-600">PW-077: GitHub Actions workers &amp; artifact upload</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-078" class="hover:text-emerald-600">PW-078: Docker --ipc=host &amp; /dev/shm crashes</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-079" class="hover:text-emerald-600 font-semibold">PW-079: Scenario: SSR pre-hydration dropped clicks</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-080" class="hover:text-emerald-600 font-semibold">PW-080: Scenario: --workers=4 shared DB race</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-081" class="hover:text-emerald-600">PW-081: Scenario: Service Worker bypassing route</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-082" class="hover:text-emerald-600">PW-082: Scenario: 409 Conflict synthetic test data</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-083" class="hover:text-emerald-600">PW-083: Scenario: Cross-origin CORS OPTIONS routes</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-084" class="hover:text-emerald-600">PW-084: Scenario: Floating promises / Target closed</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-085" class="hover:text-emerald-600">PW-085: Scenario: workerIndex vs parallelIndex</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-086" class="hover:text-emerald-600">PW-086: Scenario: Shared beforeAll page leakage</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-087" class="hover:text-emerald-600">PW-087: Scenario: Fast self-closing OAuth/payment popup</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-088" class="hover:text-emerald-600">PW-088: Scenario: Animated drawer stability &amp; motion</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-089" class="hover:text-emerald-600">PW-089: Exercise: Async CSV export + expect.poll</a></li>
            <li><a href="/blogs/playwright-interview-questions-advanced#q-pw-090" class="hover:text-emerald-600">PW-090: Exercise: Full POM + seeding + guard fixture</a></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 4. Companion Guides -->
    <section class="space-y-6">
      <h2 id="related-deep-dives" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Companion Guides &amp; JavaScript Foundation
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <a href="/blogs/javascript-interview-questions" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-emerald-700 dark:text-emerald-400 hover:border-emerald-500 transition">100 JavaScript Interview Questions &amp; Top 20 Hub →</a>
        <a href="/blogs/vite-interview-questions" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-emerald-700 dark:text-emerald-400 hover:border-emerald-500 transition">35 Vite Interview Questions →</a>
        <a href="/training/playwright-typescript-training" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-emerald-700 dark:text-emerald-400 hover:border-emerald-500 transition">Playwright TypeScript Training Track →</a>
        <a href="/training/playwright-java-training" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-emerald-700 dark:text-emerald-400 hover:border-emerald-500 transition">Playwright Java Training (Selenium Migration) →</a>
      </div>
    </section>

    <!-- 5. End-of-Page Mentorship & Training -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        5. Structured Training &amp; 1-on-1 Playwright Mentors
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Practice Mock Interviews &amp; Framework Reviews 1-on-1</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Work through live fixture refactors, flaky CI triage, API mocking, and interview mock rounds directly with a senior Playwright automation mentor.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2">
          <a href="/training/playwright-typescript-training" class="block p-3.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 font-semibold text-emerald-200 transition">
            Playwright TypeScript Training (1:1 &amp; Group) →
          </a>
          <a href="/training/playwright-java-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-cyan-300 transition">
            Playwright Java Training (Selenium Migration) →
          </a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Vetted Playwright mentors available by timezone:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/playwright-mentors-in-online" class="underline text-emerald-200 hover:text-white">Online Playwright Mentors</a>
            <a href="/mentors/playwright-mentors-in-india" class="underline text-emerald-200 hover:text-white">Playwright Mentors in India</a>
            <a href="/mentors/playwright-mentors-in-usa" class="underline text-emerald-200 hover:text-white">Playwright Mentors in USA</a>
          </div>
        </div>
      </div>
    </section>
  </div>
`,
};
