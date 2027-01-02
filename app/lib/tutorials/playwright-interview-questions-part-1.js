const LAST_UPDATED = "January 1, 2027";
const PUBLISHED_AT = "2027-01-01T18:15:00+05:30";

export const playwrightInterviewQuestionsPart1 = {
  title: "30 Playwright Fundamentals Interview Questions (Part 1)",
  description:
    "30 Playwright fundamentals questions on getByRole locators, strict mode, auto-waiting, web-first assertions, forms, uploads, and dialogs.",
  slug: "playwright-interview-questions-fundamentals",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "30 min read",
  difficulty: "Beginner to Intermediate",
  image:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "Playwright",
    "Test Automation",
    "Interview Prep",
    "TypeScript",
    "Locators",
    "End-to-End Testing",
  ],
  keywords: [
    "playwright interview questions",
    "playwright fundamentals interview questions",
    "playwright locators getByRole strict mode",
    "playwright auto waiting web first assertions",
    "playwright test typescript examples",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/playwright-interview-questions-fundamentals#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/playwright-interview-questions-fundamentals",
        },
        headline: "30 Playwright Fundamentals Interview Questions (Part 1)",
        description:
          "30 Playwright fundamentals questions on getByRole locators, strict mode, auto-waiting, web-first assertions, forms, uploads, and dialogs.",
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
            name: "30 Playwright Fundamentals Interview Questions (Part 1)",
            item: "https://www.outlinedev.com/blogs/playwright-interview-questions-fundamentals",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "architecture-isolation-config",
      label: "1. Architecture, Setup & Test Isolation (PW-001–PW-006)",
    },
    {
      id: "locators-and-strictness",
      label: "2. User-Facing Locators & Strictness (PW-007–PW-015)",
    },
    {
      id: "auto-waiting-and-assertions",
      label: "3. Auto-Waiting, Actionability & Assertions (PW-016–PW-024)",
    },
    {
      id: "core-ui-interactions",
      label: "4. Core UI Interactions, Uploads & Dialogs (PW-025–PW-030)",
    },
    {
      id: "next-steps-and-mentors",
      label: "5. Training, Mentors & Related Guides",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 30 min</span>
        <span>•</span>
        <span>Verified with @playwright/test 1.66.1 &amp; Node v22.13.1</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        30 Playwright Fundamentals Interview Questions (Part 1)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> QA automation engineers, SDETs, and full-stack developers preparing for technical interviews covering Playwright browser automation, TypeScript <code>@playwright/test</code> fundamentals, and resilient locator strategy.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
        <strong>How to use it:</strong> State the concise two-to-three-sentence <em>Short answer</em> aloud first, walk through the verified TypeScript snippet (executed against local Chromium without external websites), and review the <strong>Common wrong answer</strong> callout to avoid classic traps. Need structured hands-on coaching? Check our <a href="/training/playwright-typescript-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright TypeScript Training</a>, <a href="/training/playwright-java-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright Java Training</a>, and <a href="/blogs/javascript-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">100 JavaScript Interview Questions Hub</a>.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white/80 dark:bg-slate-900/70 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Part of the Playwright Interview Bank:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <strong>Series Hub:</strong> <a href="/blogs/playwright-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">90 Playwright Interview Questions &amp; Top 20</a></li>
            <li>• <strong>Part 1 (This Page):</strong> Fundamentals (<code>PW-001</code>–<code>PW-030</code>)</li>
            <li>• <strong>Next (Part 2):</strong> <a href="/blogs/playwright-interview-questions-intermediate" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">30 Intermediate Fixtures, Auth &amp; Mocking (PW-031–PW-060)</a></li>
            <li>• <strong>Part 3:</strong> <a href="/blogs/playwright-interview-questions-advanced" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">30 Advanced CI Sharding &amp; Scenarios (PW-061–PW-090)</a></li>
            <li>• <strong>JavaScript Foundation:</strong> <a href="/blogs/javascript-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">JavaScript Interview Question Bank</a></li>
          </ul>
        </div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Hands-On Tracks &amp; Verification:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <a href="/training/playwright-typescript-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright TypeScript Training (1:1 &amp; Group)</a></li>
            <li>• <a href="/training/playwright-java-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright Java Training (Selenium Migration)</a></li>
            <li>• <strong>Top 9 Most Asked in Part 1:</strong> Badged inline below</li>
          </ul>
        </div>
      </div>
    </header>

    <!-- Collapsible Mobile TOC -->
    <details class="lg:hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
      <summary class="font-bold text-slate-900 dark:text-white cursor-pointer select-none flex items-center justify-between text-base">
        <span>Table of Contents (30 Questions by Topic)</span>
        <span class="text-xs font-mono text-slate-500">Tap to expand</span>
      </summary>
      <div class="mt-4 space-y-4 text-sm">
        <div>
          <a href="#architecture-isolation-config" class="font-bold text-slate-900 dark:text-white block mb-1">1. Architecture, Setup &amp; Isolation</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-001" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-001 (Architecture)</a>
            <a href="#q-pw-002" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-002 (Context)</a>
            <a href="#q-pw-003" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-003 (Isolation)</a>
            <a href="#q-pw-004" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-004 (TS/Py/Java)</a>
            <a href="#q-pw-005" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-005 (Config)</a>
            <a href="#q-pw-006" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-006 (webServer)</a>
          </div>
        </div>
        <div>
          <a href="#locators-and-strictness" class="font-bold text-slate-900 dark:text-white block mb-1">2. Locators &amp; Strictness</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-007" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-007 (getByRole)</a>
            <a href="#q-pw-008" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-008 (Label/Alt)</a>
            <a href="#q-pw-009" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-009 (Strict Mode)</a>
            <a href="#q-pw-010" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-010 (getByText)</a>
            <a href="#q-pw-011" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-011 (No Stale)</a>
            <a href="#q-pw-012" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-012 (filter/chain)</a>
            <a href="#q-pw-013" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-013 (getByTestId)</a>
            <a href="#q-pw-014" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-014 (and / or)</a>
            <a href="#q-pw-015" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-015 (Tags/grep)</a>
          </div>
        </div>
        <div>
          <a href="#auto-waiting-and-assertions" class="font-bold text-slate-900 dark:text-white block mb-1">3. Auto-Waiting &amp; Assertions</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-016" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-016 (Actionability)</a>
            <a href="#q-pw-017" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-017 (toBeVisible)</a>
            <a href="#q-pw-018" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-018 (waitForTimeout)</a>
            <a href="#q-pw-019" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-019 (Text/Value)</a>
            <a href="#q-pw-020" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-020 (force: true)</a>
            <a href="#q-pw-021" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-021 (toHaveCount)</a>
            <a href="#q-pw-022" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-022 (networkidle)</a>
            <a href="#q-pw-023" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-023 (soft/poll/toPass)</a>
            <a href="#q-pw-024" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-024 (not.toBeVisible)</a>
          </div>
        </div>
        <div>
          <a href="#core-ui-interactions" class="font-bold text-slate-900 dark:text-white block mb-1">4. UI Interactions, Uploads &amp; Dialogs</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-025" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-025 (fill vs type)</a>
            <a href="#q-pw-026" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-026 (check/select)</a>
            <a href="#q-pw-027" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-027 (setInputFiles)</a>
            <a href="#q-pw-028" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-028 (Dialogs)</a>
            <a href="#q-pw-029" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-029 (Hover/Drag)</a>
            <a href="#q-pw-030" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-030 (SPA toHaveURL)</a>
          </div>
        </div>
      </div>
    </details>

    <!-- Desktop Quick Question Index -->
    <nav aria-label="Question jump links by topic" class="hidden lg:block bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div class="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Jump Index (PW-001 to PW-030)</div>
      <div class="grid grid-cols-2 xl:grid-cols-4 gap-4 text-xs">
        <div>
          <a href="#architecture-isolation-config" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">1. Architecture &amp; Config</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-001" class="underline decoration-slate-300 hover:text-emerald-600">001</a>
            <a href="#q-pw-002" class="underline decoration-slate-300 hover:text-emerald-600">002</a>
            <a href="#q-pw-003" class="underline decoration-slate-300 hover:text-emerald-600">003</a>
            <a href="#q-pw-004" class="underline decoration-slate-300 hover:text-emerald-600">004</a>
            <a href="#q-pw-005" class="underline decoration-slate-300 hover:text-emerald-600">005</a>
            <a href="#q-pw-006" class="underline decoration-slate-300 hover:text-emerald-600">006</a>
          </div>
        </div>
        <div>
          <a href="#locators-and-strictness" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">2. Locators &amp; Strictness</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-007" class="underline decoration-slate-300 hover:text-emerald-600">007</a>
            <a href="#q-pw-008" class="underline decoration-slate-300 hover:text-emerald-600">008</a>
            <a href="#q-pw-009" class="underline decoration-slate-300 hover:text-emerald-600">009</a>
            <a href="#q-pw-010" class="underline decoration-slate-300 hover:text-emerald-600">010</a>
            <a href="#q-pw-011" class="underline decoration-slate-300 hover:text-emerald-600">011</a>
            <a href="#q-pw-012" class="underline decoration-slate-300 hover:text-emerald-600">012</a>
            <a href="#q-pw-013" class="underline decoration-slate-300 hover:text-emerald-600">013</a>
            <a href="#q-pw-014" class="underline decoration-slate-300 hover:text-emerald-600">014</a>
            <a href="#q-pw-015" class="underline decoration-slate-300 hover:text-emerald-600">015</a>
          </div>
        </div>
        <div>
          <a href="#auto-waiting-and-assertions" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">3. Waits &amp; Assertions</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-016" class="underline decoration-slate-300 hover:text-emerald-600">016</a>
            <a href="#q-pw-017" class="underline decoration-slate-300 hover:text-emerald-600">017</a>
            <a href="#q-pw-018" class="underline decoration-slate-300 hover:text-emerald-600">018</a>
            <a href="#q-pw-019" class="underline decoration-slate-300 hover:text-emerald-600">019</a>
            <a href="#q-pw-020" class="underline decoration-slate-300 hover:text-emerald-600">020</a>
            <a href="#q-pw-021" class="underline decoration-slate-300 hover:text-emerald-600">021</a>
            <a href="#q-pw-022" class="underline decoration-slate-300 hover:text-emerald-600">022</a>
            <a href="#q-pw-023" class="underline decoration-slate-300 hover:text-emerald-600">023</a>
            <a href="#q-pw-024" class="underline decoration-slate-300 hover:text-emerald-600">024</a>
          </div>
        </div>
        <div>
          <a href="#core-ui-interactions" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">4. UI &amp; Forms</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-025" class="underline decoration-slate-300 hover:text-emerald-600">025</a>
            <a href="#q-pw-026" class="underline decoration-slate-300 hover:text-emerald-600">026</a>
            <a href="#q-pw-027" class="underline decoration-slate-300 hover:text-emerald-600">027</a>
            <a href="#q-pw-028" class="underline decoration-slate-300 hover:text-emerald-600">028</a>
            <a href="#q-pw-029" class="underline decoration-slate-300 hover:text-emerald-600">029</a>
            <a href="#q-pw-030" class="underline decoration-slate-300 hover:text-emerald-600">030</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- ========================================================= -->
    <!-- TOPIC 1: ARCHITECTURE, SETUP & TEST ISOLATION             -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="architecture-isolation-config" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Architecture, Setup &amp; Test Isolation (PW-001–PW-006)
      </h2>

      <!-- PW-001 -->
      <article id="q-pw-001" data-question-id="PW-001" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">architecture</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-001: How does Playwright's out-of-process WebSocket architecture differ from Selenium WebDriver and Cypress, and why does that affect speed and multi-tab testing?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright executes your test code out-of-process in Node.js (or Python/Java/.NET) and communicates with the browser over a persistent bidirectional WebSocket connection (CDP for Chromium and Playwright-maintained protocol patches for Firefox and WebKit). Because it sits outside the browser page loop and avoids per-command HTTP round-trips (Selenium WebDriver), Playwright natively orchestrates multiple tabs, popups, and cross-origin navigations with very low latency.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Selenium WebDriver encodes each individual click, lookup, and assertion as a separate synchronous/HTTP request to a browser driver binary. Classic Cypress executes test commands inside the same browser iframe loop as the application under test, which simplifies DOM inspection for single-tab apps while restricting multi-tab, cross-origin, and native browser automation without special workarounds. Playwright's persistent WebSocket channel also streams DOM mutation events and actionability signals directly back to the runner, removing polling HTTP overhead.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Dimension</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Playwright</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Selenium WebDriver</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Cypress</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Execution &amp; Transport</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Out-of-process persistent WebSocket</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Out-of-process HTTP REST commands</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Inside browser execution loop</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Multi-Tab / Popups</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">First-class multi-<code>Page</code> objects</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Window handle switching</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Single-tab constraint</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Cross-Origin Auth</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Native across domains &amp; contexts</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Native across domains</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Requires <code>cy.origin()</code> scoping</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing why persistent out-of-process WebSockets unlock multi-tab control, cross-origin flows, and fast setup compared to per-command HTTP or in-browser runners.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming Playwright injects its runner JavaScript into <code>window</code> like Cypress or uses JSON-over-HTTP WebDriver calls.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does Playwright ship its own patched Firefox and WebKit builds instead of stock upstream binaries?
        </p>
      </article>

      <!-- PW-002 -->
      <article id="q-pw-002" data-question-id="PW-002" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">isolation</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-002: Explain the hierarchy between <code>Browser</code>, <code>BrowserContext</code>, and <code>Page</code> in Playwright, and why creating a fresh <code>BrowserContext</code> per test is so fast.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A <code>Browser</code> is an OS browser instance shared per worker, a <code>BrowserContext</code> is a lightweight incognito-like session inside that browser with its own isolated cookies, <code>localStorage</code>, and permissions, and a <code>Page</code> is a single tab inside a context. Creating a new <code>BrowserContext</code> takes milliseconds because it reuses the already-running browser process instead of cold-booting a new OS executable.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In <code>@playwright/test</code>, the default <code>page</code> and <code>context</code> fixtures automatically allocate a brand-new <code>BrowserContext</code> before every single test and close it cleanly in teardown. Two <code>Page</code> tabs inside the <em>same</em> context share cookies and storage (just like tabs in one window), whereas two separate <code>BrowserContext</code>s act like completely separate logged-in users.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('BrowserContext isolates cookies and localStorage per context', async ({ browser }) => {
  const adminCtx = await browser.newContext();
  const guestCtx = await browser.newContext();

  const adminPage = await adminCtx.newPage();
  const guestPage = await guestCtx.newPage();

  await adminPage.setContent('&lt;div&gt;Admin Tab&lt;/div&gt;');
  await guestPage.setContent('&lt;div&gt;Guest Tab&lt;/div&gt;');

  await adminCtx.addCookies([{ name: 'role', value: 'admin', url: 'http://localhost' }]);
  const adminCookies = await adminCtx.cookies('http://localhost');
  const guestCookies = await guestCtx.cookies('http://localhost');

  expect(adminCookies).toHaveLength(1);
  expect(guestCookies).toHaveLength(0);

  console.log('admin cookie count:', adminCookies.length);
  console.log('guest cookie count:', guestCookies.length);

  await adminCtx.close();
  await guestCtx.close();
});

// Expected output:
// admin cookie count: 1
// guest cookie count: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding incognito-profile isolation at the <code>BrowserContext</code> level and how it enables multi-user chat/collaboration tests inside one worker.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying every test launches a separate OS browser executable from scratch, or thinking two tabs in one context have separate cookies.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How would you test a real-time chat interaction between User A and User B inside a single Playwright test?
        </p>
      </article>

      <!-- PW-003 -->
      <article id="q-pw-003" data-question-id="PW-003" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">isolation</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-003: What guarantees test isolation by default in <code>@playwright/test</code>, and what shared external state can still leak across tests?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> By default, Playwright isolates browser-side state—DOM, cookies, <code>localStorage</code>, <code>sessionStorage</code>, IndexedDB, and permissions—by tearing down the <code>BrowserContext</code> after each test. However, Playwright does <em>not</em> reset external server-side state such as database rows, Redis caches, uploaded files on disk, or module-level variables inside the same worker process.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In a worker process running tests sequentially from a file, any top-level array, counter, or external API database record created in Test 1 remains visible to Test 2 unless explicitly scoped or cleaned up. Reliable suites pair unique per-test IDs (such as <code>crypto.randomUUID()</code>) with fixture teardowns or isolated API seeding.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('browser storage resets per context while server store persists unless scoped', async ({ browser }) => {
  let serverCalls = 0;
  const server = http.createServer((req, res) => {
    serverCalls += 1;
    res.setHeader('Content-Type', 'text/html');
    res.end(\`&lt;h1&gt;Call \${serverCalls}&lt;/h1&gt;\`);
  });
  await new Promise&lt;void&gt;((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as { port: number };
  const baseUrl = \`http://127.0.0.1:\${port}\`;

  try {
    const ctx1 = await browser.newContext();
    const p1 = await ctx1.newPage();
    await p1.goto(baseUrl);
    await p1.evaluate(() =&gt; localStorage.setItem('draft', 'secret'));
    await ctx1.close();

    const ctx2 = await browser.newContext();
    const p2 = await ctx2.newPage();
    await p2.goto(baseUrl);
    const leakedStorage = await p2.evaluate(() =&gt; localStorage.getItem('draft'));
    const heading = await p2.getByRole('heading').textContent();

    console.log('browser localStorage leaked:', leakedStorage !== null);
    console.log('server counter persisted:', heading);
    await ctx2.close();
  } finally {
    await new Promise&lt;void&gt;((resolve) =&gt; server.close(() =&gt; resolve()));
  }
});

// Expected output:
// browser localStorage leaked: false
// server counter persisted: Call 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing browser context reset (automatic) from backend database, file-system, and Node module state leaks (manual/fixture responsibility).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming Playwright automatically rolls back backend database records written by API requests during a test.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How can a passing test file suddenly fail when executed in random order via <code>--shuffle</code>?
        </p>
      </article>

      <!-- PW-004 -->
      <article id="q-pw-004" data-question-id="PW-004" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">multi-language</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-004: Compare Playwright in TypeScript (<code>@playwright/test</code>), Python (<code>pytest-playwright</code>), and Java (JUnit 5 + Maven) regarding runner model, assertions, and when to choose each.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> All three languages drive the exact same out-of-process Playwright browser engine and auto-waiting locator engine, but they differ in test runner ergonomics. TypeScript's <code>@playwright/test</code> bundles a built-in parallel worker runner, fixtures, and Trace Viewer integration; Python uses <code>pytest-playwright</code> (<code>pip install pytest-playwright</code>) injecting a <code>page</code> fixture; Java uses <code>Playwright.create()</code> paired with Maven and JUnit 5 (creating one Playwright instance per thread).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Choose TypeScript when your app runs on React, Next.js, or Node.js so teams share types, repos, and CI tooling. Choose Python when QA teams already maintain <code>pytest</code> harnesses or Python backend services, and choose Java when migrating existing enterprise Selenium + Maven + JUnit 5 suites incrementally (also explored in our <a href="/training/playwright-java-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright with Java track</a>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">// TypeScript (@playwright/test)
import { test, expect } from '@playwright/test';

test('login heading check in TypeScript', async ({ page }) => {
  await page.setContent('&lt;h1&gt;Dashboard&lt;/h1&gt;&lt;button&gt;Sign in&lt;/button&gt;');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  console.log('ts heading ok:', true);
});

// Expected output:
// ts heading ok: true</code></pre>
        <pre data-run="no-run" data-skip-reason="Multi-language comparison snippet (Python pytest-playwright and Java JUnit 5 syntax)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-python"># Python (pytest-playwright)
from playwright.sync_api import Page, expect

def test_login_heading(page: Page):
    page.set_content("&lt;h1&gt;Dashboard&lt;/h1&gt;&lt;button&gt;Sign in&lt;/button&gt;")
    page.get_by_role("button", name="Sign in").click()
    expect(page.get_by_role("heading", name="Dashboard")).to_be_visible()

# Java (Maven + JUnit 5 — one Playwright instance per thread)
// try (Playwright pw = Playwright.create()) {
//   BrowserContext ctx = pw.chromium().launch().newContext();
//   Page page = ctx.newPage();
//   PlaywrightAssertions.assertThat(page.getByRole(AriaRole.HEADING)).isVisible();
// }</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding shared protocol parity across bindings alongside key API differences (camelCase JS/Java vs snake_case Python, keyword args like <code>name="Sign in"</code> in Python, and per-thread Java instances).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Thinking Python or Java Playwright packages require installing <code>@playwright/test</code> or passing JS object literals like <code>{ name: 'Sign in' }</code> into Python methods.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Verified against <code>@playwright/test 1.66.1</code> and official language docs (<a href="https://playwright.dev/docs/intro" target="_blank" rel="noopener noreferrer" class="underline">playwright.dev</a>, verified 2027-01-01).<br/>
          <strong>Follow-up they may ask:</strong> Which built-in runner features does <code>@playwright/test</code> provide out of the box that you assemble via plugins in Python or Java?
        </p>
      </article>

      <!-- PW-005 -->
      <article id="q-pw-005" data-question-id="PW-005" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">configuration</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-005: Walk through the key sections of <code>playwright.config.ts</code>: <code>testDir</code>, <code>use.baseURL</code>, <code>projects</code>, <code>retries</code>, and <code>reporter</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>playwright.config.ts</code> centralizes suite execution via <code>defineConfig()</code>: <code>testDir</code> scopes test discovery, <code>use.baseURL</code> lets tests call relative paths like <code>page.goto('/login')</code> across environments, <code>projects</code> defines browser/device matrices and setup dependencies, <code>retries</code> guards against transient CI infra flakes, and <code>reporter</code> controls console/HTML/CI output formats.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Settings under top-level <code>use</code> act as defaults that any project in <code>projects</code> or any file/describe block using <code>test.use(...)</code> can override locally (such as <code>viewport</code>, <code>locale</code>, or <code>trace: 'on-first-retry'</code>). Keeping environment differences in config keeps test files completely environment-agnostic.
        </p>
        <pre data-run="no-run" data-skip-reason="Full project playwright.config.ts configuration (requires a full project testDir and app runner)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  reporter: process.env.CI ? [['blob'], ['github']] : [['html', { open: 'on-failure' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 15'] } },
  ],
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>forbidOnly</code> fails CI if someone leaves <code>test.only</code> behind, <code>baseURL</code> decouples URLs, and <code>use</code> inheritance flows down from config to project to file.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Hardcoding <code>http://localhost:3000</code> inside every <code>page.goto()</code> call across 50 test files.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>forbidOnly: !!process.env.CI</code> important in team CI workflows?
        </p>
      </article>

      <!-- PW-006 -->
      <article id="q-pw-006" data-question-id="PW-006" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">configuration</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-006: How does <code>webServer</code> in <code>playwright.config.ts</code> start your app automatically, and what do <code>reuseExistingServer</code> and per-project <code>webServer</code> solve?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Configuring <code>webServer</code> tells Playwright to spawn your local dev or production server command before running tests, poll the readiness <code>url</code> until it responds, and terminate the server cleanly afterward. Setting <code>reuseExistingServer: !process.env.CI</code> lets developers keep a dev server running locally while forcing clean cold starts in CI, and Playwright <code>1.66+</code> also supports per-project <code>webServer</code> definitions so API-only or independent projects skip starting unnecessary servers.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In Next.js and Vite pipelines, running against a built production server (<code>npm run build &amp;&amp; npm run start</code>) in CI avoids on-demand first-request route compilation timeouts during the first test. You can also pass an array to top-level <code>webServer</code> to orchestrate frontend and backend servers together before tests begin.
        </p>
        <pre data-run="no-run" data-skip-reason="Configuration snippet (requires a runnable app build/server command)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { defineConfig } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'web-ui',
      testMatch: /.*\.ui\.spec\.ts/,
      webServer: {
        command: process.env.CI ? 'npm run start' : 'npm run dev',
        url: 'http://127.0.0.1:3000/api/health',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
    },
  ],
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Deterministic health-URL polling instead of brittle shell sleeps, local developer ergonomics via <code>reuseExistingServer</code>, and scoped project servers.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Launching the server in <code>package.json</code> with <code>npm run dev &amp; sleep 5 &amp;&amp; playwright test</code> and failing randomly when builds take 7 seconds or leaving zombie processes behind.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Per-project <code>testProject.webServer</code> added in <code>@playwright/test 1.66</code> (installed <code>1.66.1</code>, feature <code>&lt; 1 year old</code>; verified 2027-01-01 via <a href="https://playwright.dev/docs/release-notes#version-166" target="_blank" rel="noopener noreferrer" class="underline">playwright.dev release notes</a> &amp; <a href="https://www.npmjs.com/package/@playwright/test" target="_blank" rel="noopener noreferrer" class="underline">npmjs.com</a>).<br/>
          <strong>Follow-up they may ask:</strong> Why might <code>reuseExistingServer: true</code> on CI accidentally cause stale tests against the wrong build?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 2: USER-FACING LOCATORS & STRICTNESS                -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="locators-and-strictness" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. User-Facing Locators &amp; Strictness (PW-007–PW-015)
      </h2>

      <!-- PW-007 -->
      <article id="q-pw-007" data-question-id="PW-007" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">locators</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-007: Why does Playwright recommend <code>getByRole()</code> over CSS or XPath selectors, and how do you target a control precisely using its accessible name?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>getByRole()</code> queries elements the exact way users and screen readers perceive them—by WAI-ARIA role and accessible name—rather than brittle CSS classes or nested DOM paths. If a button is refactored from styled classes or wrapped in layout <code>&lt;div&gt;</code>s while preserving its accessible role and label, <code>getByRole()</code> keeps passing while simultaneously guarding against accessibility regressions (like clickable <code>&lt;div&gt;</code>s missing <code>role="button"</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The accessible name comes from visible button text, <code>aria-label</code>, <code>aria-labelledby</code>, associated <code>&lt;label&gt;</code> text, or an image's <code>alt</code> text. You can also pass options like <code>level</code> for headings (<code>{ name: 'Orders', level: 2 }</code>), <code>checked</code>, <code>disabled</code>, or <code>exact: true</code> to match precisely without writing XPath.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('getByRole targets accessible role and name', async ({ page }) => {
  await page.setContent(\`
    &lt;h2&gt;Account Settings&lt;/h2&gt;
    &lt;button aria-label="Close settings dialog"&gt;×&lt;/button&gt;
    &lt;button type="submit"&gt;Save Changes&lt;/button&gt;
  \`);

  await expect(page.getByRole('heading', { name: 'Account Settings', level: 2 })).toBeVisible();
  const closeBtn = page.getByRole('button', { name: 'Close settings dialog' });
  const saveBtn = page.getByRole('button', { name: /save changes/i });

  await expect(closeBtn).toBeVisible();
  await expect(saveBtn).toBeEnabled();
  console.log('role locators matched:', await saveBtn.textContent());
});

// Expected output:
// role locators matched: Save Changes</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding semantic resilience plus built-in accessibility verification (catching missing semantic tags or labels during E2E runs).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>locator('div.btn-primary &gt; span:nth-child(2)')</code> or assuming <code>getByRole('button')</code> inspects CSS class names instead of AccName.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does <code>getByRole('button', { name: 'Save' })</code> also skip elements hidden with <code>display: none</code> or <code>aria-hidden="true"</code>?
        </p>
      </article>

      <!-- PW-008 -->
      <article id="q-pw-008" data-question-id="PW-008" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">locators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-008: Compare <code>getByLabel()</code>, <code>getByPlaceholder()</code>, <code>getByAltText()</code>, and <code>getByTitle()</code>—when is each appropriate and which one weakens accessibility guarantees?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>getByLabel()</code> locates form fields via real accessible labels (<code>&lt;label for&gt;</code>, wrapped <code>&lt;label&gt;</code>, or <code>aria-label</code>/<code>aria-labelledby</code>) and is strongly preferred for inputs. <code>getByAltText()</code> targets images/areas via <code>alt</code>, <code>getByTitle()</code> checks <code>title</code> attributes, and <code>getByPlaceholder()</code> is a fallback only when an input genuinely lacks a visible or ARIA label because placeholders vanish on typing and are poor accessibility replacements.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          If a form control uses only a placeholder without <code>&lt;label&gt;</code> or <code>aria-label</code>, <code>getByLabel()</code> intentionally fails—surfacing a real UX/WCAG form labeling bug right in your test suite.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('form label vs placeholder vs alt vs title locators', async ({ page }) => {
  await page.setContent(\`
    &lt;label for="work-email"&gt;Work Email&lt;/label&gt;
    &lt;input id="work-email" type="email" placeholder="you@company.com" /&gt;
    &lt;img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="OutlineDev Mark" /&gt;
    &lt;span title="Refresh status"&gt;↻&lt;/span&gt;
  \`);

  await page.getByLabel('Work Email').fill('qa@outlinedev.com');
  await expect(page.getByPlaceholder('you@company.com')).toHaveValue('qa@outlinedev.com');
  await expect(page.getByAltText('OutlineDev Mark')).toBeVisible();
  await expect(page.getByTitle('Refresh status')).toBeVisible();

  console.log('email value:', await page.getByLabel('Work Email').inputValue());
});

// Expected output:
// email value: qa@outlinedev.com</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Choosing <code>getByLabel</code> first for form fields so tests enforce real accessible associations rather than masking missing labels with <code>getByPlaceholder</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Treating <code>getByPlaceholder()</code> as interchangeable with <code>getByLabel()</code> across login and checkout forms.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Will <code>getByLabel('Email')</code> match an <code>&lt;input aria-label="Email"&gt;</code> even if there is no visible <code>&lt;label&gt;</code> tag? (Yes.)
        </p>
      </article>

      <!-- PW-009 -->
      <article id="q-pw-009" data-question-id="PW-009" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">strictness</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-009: What is strict mode on Playwright locators, and why does <code>locator.click()</code> throw a "strict mode violation" when two elements match?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright locators enforce strict mode by default: any action (like <code>click()</code> or <code>fill()</code>) or single-target assertion (like <code>toBeVisible()</code>) requires the locator to resolve to <strong>exactly one</strong> element. If two elements match, Playwright fails immediately with a strict mode violation rather than silently clicking the first match, catching duplicate renders and ambiguous selectors early.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Only collection-oriented calls such as <code>count()</code>, <code>all()</code>, or <code>expect(rows).toHaveCount(n)</code> operate on multi-element locators without throwing. Instead of silencing strict mode violations with <code>.first()</code> blindly, disambiguate by scoping within a landmark, dialog, or row container using <code>filter()</code>.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('strict mode rejects ambiguous locators until scoped cleanly', async ({ page }) => {
  await page.setContent(\`
    &lt;section aria-label="Free Plan"&gt;&lt;button&gt;Select&lt;/button&gt;&lt;/section&gt;
    &lt;section aria-label="Pro Plan"&gt;&lt;button&gt;Select&lt;/button&gt;&lt;/section&gt;
  \`);

  const ambiguous = page.getByRole('button', { name: 'Select' });
  let strictErrorCaught = false;
  try {
    await ambiguous.click();
  } catch (err) {
    strictErrorCaught = String(err).includes('strict mode violation');
  }

  const proButton = page.getByRole('region', { name: 'Pro Plan' }).getByRole('button', { name: 'Select' });
  await expect(proButton).toBeVisible();

  console.log('strict mode violation caught:', strictErrorCaught);
  console.log('total matching buttons:', await ambiguous.count());
});

// Expected output:
// strict mode violation caught: true
// total matching buttons: 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding strictness as a built-in safety net against duplicate DOM renders and fixing ambiguity via semantic container scoping rather than <code>.first()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Believing strict mode only triggers on <code>getByTestId</code> or causes Playwright to click every matching node in sequence.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When is calling <code>.first()</code> or <code>.nth()</code> actually acceptable in a Playwright suite?
        </p>
      </article>

      <!-- PW-010 -->
      <article id="q-pw-010" data-question-id="PW-010" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">locators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-010: How do <code>getByText('Save')</code> vs <code>getByText('Save', { exact: true })</code> vs regex <code>/^save$/i</code> behave with whitespace and substring matching?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> With a plain string, <code>getByText('Save')</code> performs a <strong>case-insensitive substring match</strong> after normalizing whitespace, so it also matches <code>"Save Draft"</code>. Passing <code>{ exact: true }</code> switches to a <strong>case-sensitive full-string match</strong> (trimmed/normalized), while passing a regex matches a substring unless anchored with <code>^</code> and <code>$</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Whitespace normalization collapses multiple spaces, tabs, and newlines into single spaces and trims outer whitespace before comparing. Knowing this prevents surprising strict-mode collisions when both a <code>Save</code> button and a <code>Save and continue</code> button exist on screen.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('getByText substring, exact, and anchored regex rules', async ({ page }) => {
  await page.setContent(\`
    &lt;p&gt;  Save   Draft &lt;/p&gt;
    &lt;button&gt;Save&lt;/button&gt;
  \`);

  const substringCount = await page.getByText('save').count();
  const exactMatch = page.getByText('Save', { exact: true });
  const regexMatch = page.getByText(/^save$/i);

  await expect(exactMatch).toHaveCount(1);
  await expect(regexMatch).toHaveJSProperty('tagName', 'BUTTON');

  console.log('substring matches:', substringCount);
  console.log('exact text:', await exactMatch.textContent());
});

// Expected output:
// substring matches: 2
// exact text: Save</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing exact defaults (case-insensitive substring vs case-sensitive trimmed whole string) and whitespace normalization behavior.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>getByText('Save')</code> matches only an element whose complete text equals <code>'Save'</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>getByRole('button', { name: 'Save', exact: true })</code> usually safer than <code>getByText('Save', { exact: true })</code> for interactive controls?
        </p>
      </article>

      <!-- PW-011 -->
      <article id="q-pw-011" data-question-id="PW-011" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">locators</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-011: Why do Playwright <code>Locator</code> objects never throw <code>StaleElementReferenceException</code> when the DOM re-renders in React or Next.js?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A Playwright <code>Locator</code> is not a cached DOM element reference—it is a lightweight query recipe (selector + filters) evaluated lazily from the root on every action or assertion. If React unmounts and replaces the underlying DOM node mid-test, calling the same <code>Locator</code> variable automatically resolves the fresh DOM node on the next step instead of throwing stale-element errors.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In older Selenium WebDriver scripts and Playwright's deprecated <code>page.$()</code> <code>ElementHandle</code> API, finding an element returns a pointer tied to one specific DOM instance; any framework re-render replacing that node invalidates the handle. Playwright avoids this whole failure class by keeping locators purely declarative until action execution.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('same Locator remains valid across full DOM node replacement', async ({ page }) => {
  await page.setContent('&lt;div id="root"&gt;&lt;button&gt;Counter: 0&lt;/button&gt;&lt;/div&gt;');

  const counterBtn = page.getByRole('button', { name: /Counter:/ });
  await expect(counterBtn).toHaveText('Counter: 0');

  // Simulate framework tearing down and replacing the button DOM node completely
  await page.evaluate(() =&gt; {
    const root = document.getElementById('root')!;
    root.innerHTML = '&lt;button&gt;Counter: 1&lt;/button&gt;';
  });

  await expect(counterBtn).toHaveText('Counter: 1');
  console.log('re-rendered text via same locator:', await counterBtn.textContent());
});

// Expected output:
// re-rendered text via same locator: Counter: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing lazy query descriptors (<code>Locator</code>) from eager DOM handles (<code>ElementHandle</code> / Selenium <code>WebElement</code>).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying Playwright caches the DOM node pointer inside the <code>Locator</code> object and automatically re-attaches when detached.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>page.$()</code> discouraged in modern Playwright tests?
        </p>
      </article>

      <!-- PW-012 -->
      <article id="q-pw-012" data-question-id="PW-012" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">locators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-012: Show how <code>.filter({ hasText, has, hasNot })</code> and locator chaining narrow a match inside a product card or table row without fragile index selectors.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Combine collection locators like <code>getByRole('row')</code> or <code>getByRole('listitem')</code> with <code>.filter({ hasText, has, hasNot })</code>, then chain the target action locator underneath it. Because each step stays inside the Playwright locator recipe, tests never break when rows reorder or extra columns appear.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <code>has</code> filters rows that contain another nested locator (for example, a badge or icon), while <code>hasNot</code> excludes items (such as out-of-stock rows). Chaining <code>row.getByRole('button', { name: 'Buy' })</code> guarantees you click the exact button belonging to that filtered entity.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('filter and chain inside dynamic rows', async ({ page }) => {
  await page.setContent(\`
    &lt;ul&gt;
      &lt;li&gt;Starter Plan &lt;span class="badge"&gt;Archived&lt;/span&gt; &lt;button&gt;Select&lt;/button&gt;&lt;/li&gt;
      &lt;li&gt;Pro Plan &lt;span class="badge"&gt;Active&lt;/span&gt; &lt;button&gt;Select&lt;/button&gt;&lt;/li&gt;
    &lt;/ul&gt;
    &lt;p id="out"&gt;none&lt;/p&gt;
    &lt;script&gt;
      document.querySelectorAll('li button').forEach((b) =&gt; {
        b.addEventListener('click', () =&gt; {
          document.getElementById('out').textContent = b.parentElement.firstChild.textContent.trim();
        });
      });
    &lt;/script&gt;
  \`);

  const activeProRow = page
    .getByRole('listitem')
    .filter({ hasText: 'Pro Plan' })
    .filter({ hasNot: page.getByText('Archived') });

  await activeProRow.getByRole('button', { name: 'Select' }).click();
  await expect(page.locator('#out')).toHaveText('Pro Plan');
  console.log('selected:', await page.locator('#out').textContent());
});

// Expected output:
// selected: Pro Plan</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Declarative container scoping with <code>filter()</code> + chaining instead of brittle XPath <code>ancestor::</code> or numeric row indices.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Extracting all row texts in a loop with <code>.allInnerTexts()</code> and indexing into <code>buttons.nth(i)</code> (breaks whenever rows load asynchronously).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does <code>hasText</code> inside <code>.filter()</code> behave differently from <code>getByText(..., { exact: true })</code>?
        </p>
      </article>

      <!-- PW-013 -->
      <article id="q-pw-013" data-question-id="PW-013" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">locators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-013: When is <code>getByTestId()</code> justified, and what pitfalls arise from overusing <code>data-testid</code> or calling <code>.first()</code> / <code>.nth()</code> to silence strict-mode errors?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>getByTestId()</code> is best reserved as an intentional escape hatch when accessible roles/text are ambiguous, localized/translated dynamically across locales, or wrapping non-semantic widgets such as custom canvases or charts. Overusing <code>data-testid</code> skips accessibility contract verification, while masking strict-mode errors with <code>.first()</code> hides duplicate-DOM bugs or selects the wrong item if order shifts.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          You can customize the test-id attribute (for example <code>data-pw</code> instead of <code>data-testid</code>) globally via <code>use: { testIdAttribute: 'data-pw' }</code> in <code>playwright.config.ts</code> or per run with <code>selectors.setTestIdAttribute()</code>.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test.use({ testIdAttribute: 'data-pw' });

test('custom testIdAttribute targets dynamic summary card cleanly', async ({ page }) => {
  await page.setContent(\`
    &lt;div data-pw="traffic-chart-card"&gt;
      &lt;span&gt;42,100 req/min&lt;/span&gt;
    &lt;/div&gt;
  \`);

  const card = page.getByTestId('traffic-chart-card');
  await expect(card).toContainText('42,100 req/min');
  console.log('card visible:', await card.isVisible());
});

// Expected output:
// card visible: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Balancing semantic locators first, knowing when test IDs are valid, and understanding why <code>.first()</code> is a code smell on ambiguous queries.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Adding <code>data-testid</code> to every button and input or putting <code>.first()</code> on every locator to keep tests quiet.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What problem can arise if a component accidentally renders both desktop and mobile copies with identical <code>data-testid</code> values?
        </p>
      </article>

      <!-- PW-014 -->
      <article id="q-pw-014" data-question-id="PW-014" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">locators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-014: How do Playwright logical combinators (<code>locator.and(...)</code> and <code>locator.or(...)</code>) help when two mutually exclusive states (e.g., an inline button vs a fallback banner) can appear?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>locator.or(other)</code> waits cleanly until <em>either</em> locator matches in the DOM, removing the race condition of one-shot <code>if (await a.isVisible())</code> checks on delayed UI elements. <code>locator.and(other)</code> requires a single DOM element to satisfy <em>both</em> locators simultaneously (such as having a button role and a specific attribute/title).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Remember strict mode still applies to <code>a.or(b)</code>: if <em>both</em> <code>a</code> and <code>b</code> appear visible simultaneously on the page, assertions or clicks on <code>a.or(b)</code> will throw a strict mode violation—making it ideal specifically for mutually exclusive outcomes (such as <code>newBtn.or(legacyBanner)</code>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('locator.or and locator.and wait without sync isVisible races', async ({ page }) => {
  await page.setContent('&lt;div id="app"&gt;Loading...&lt;/div&gt;');
  await page.evaluate(() =&gt; {
    setTimeout(() =&gt; {
      document.getElementById('app')!.innerHTML =
        '&lt;button data-action="continue"&gt;Proceed&lt;/button&gt;';
    }, 50);
  });

  const proceedBtn = page.getByRole('button', { name: 'Proceed' }).and(page.locator('[data-action="continue"]'));
  const emptyBanner = page.getByText('Nothing to review');

  await expect(proceedBtn.or(emptyBanner)).toBeVisible();
  console.log('matched state:', await proceedBtn.or(emptyBanner).textContent());
});

// Expected output:
// matched state: Proceed</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Eliminating non-retrying <code>isVisible()</code> conditionals while keeping strict-mode safety on alternative UI states.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>if (await banner.isVisible())</code> right after <code>goto()</code> before the banner has mounted.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens if you call <code>await a.or(b).click()</code> when both <code>a</code> and <code>b</code> happen to exist in the DOM at the same time?
        </p>
      </article>

      <!-- PW-015 -->
      <article id="q-pw-015" data-question-id="PW-015" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">configuration</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-015: How do test tags (<code>@smoke</code>, <code>tag</code> option in <code>test</code> / <code>describe</code>) and CLI flags (<code>--grep</code> / <code>--grep-invert</code>) select or exclude suites cleanly without duplicating test files?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright lets you attach tags either in the test details object (<code>{ tag: '@smoke' }</code> or an array of tags starting with <code>@</code>) on individual tests or whole <code>test.describe</code> blocks, and filter them from the CLI via <code>--grep</code> / <code>--grep-invert</code> or per project in <code>playwright.config.ts</code>. That lets the same test suite power quick PR smoke checks and full nightly regressions without copying spec files.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Passing tags via the explicit <code>{ tag: ['@smoke', '@checkout'] }</code> option keeps test titles clean while still matching <code>--grep</code> and rendering neatly as filterable pills inside the Playwright HTML report and UI Mode.
        </p>
        <pre data-run="no-run" data-skip-reason="CLI filtering & test registration showcase (--grep / --grep-invert runner selection)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test.describe('Checkout flows', { tag: '@smoke' }, () => {
  test('cart summary updates', { tag: '@fast' }, async ({ page }) => {
    await page.setContent('&lt;div role="status"&gt;1 item&lt;/div&gt;');
    await expect(page.getByRole('status')).toHaveText('1 item');
  });

  test('full invoice PDF', { tag: '@slow' }, async ({ page }) => {
    await page.setContent('&lt;div role="status"&gt;PDF ready&lt;/div&gt;');
    await expect(page.getByRole('status')).toHaveText('PDF ready');
  });
});

// CLI usage:
// npx playwright test --grep "@smoke" --grep-invert "@slow"</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Using metadata tags + <code>--grep</code> / <code>--grep-invert</code> (and project-level <code>grep</code>) to slice one canonical test suite cleanly.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Maintaining duplicated <code>smoke.spec.ts</code> copies or commenting out slow tests manually before deployments.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Dedicated <code>{ tag }</code> syntax in <code>test</code> / <code>test.describe</code> supported in modern Playwright (1.42+; verified 2027-01-01 via <a href="https://playwright.dev/docs/test-annotations#tag-tests" target="_blank" rel="noopener noreferrer" class="underline">playwright.dev</a>).<br/>
          <strong>Follow-up they may ask:</strong> How can you enforce <code>@smoke</code> runs across pull requests using <code>projects</code> in <code>playwright.config.ts</code> without requiring CLI flags?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 3: AUTO-WAITING, ACTIONABILITY & ASSERTIONS         -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="auto-waiting-and-assertions" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Auto-Waiting, Actionability &amp; Web-First Assertions (PW-016–PW-024)
      </h2>

      <!-- PW-016 -->
      <article id="q-pw-016" data-question-id="PW-016" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auto-waiting</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-016: What exact actionability checks does <code>locator.click()</code> perform before dispatching the pointer event, and which checks apply to <code>fill()</code> vs <code>hover()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Before firing <code>click()</code>, Playwright auto-waits for five actionability checks: the element must be <strong>attached</strong> to the DOM, <strong>visible</strong>, <strong>stable</strong> (identical bounding box across two consecutive animation frames), <strong>receiving events</strong> (not covered by another element such as a modal backdrop), and <strong>enabled</strong>. <code>fill()</code> checks attached, visible, enabled, and editable (no stability or hit-target check), while <code>hover()</code> checks attached, visible, stable, and receives events (skipping enabled).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          You can also pass <code>{ trial: true }</code> to <code>click()</code> or <code>hover()</code> to execute all actionability checks without actually dispatching the final mouse click, useful when verifying hit targets safely.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('click waits until button becomes enabled', async ({ page }) => {
  await page.setContent(\`
    &lt;button id="pay" disabled&gt;Pay Now&lt;/button&gt;
    &lt;p id="status"&gt;idle&lt;/p&gt;
    &lt;script&gt;
      const btn = document.getElementById('pay');
      btn.addEventListener('click', () =&gt; {
        document.getElementById('status').textContent = 'paid';
      });
      setTimeout(() =&gt; { btn.disabled = false; }, 60);
    &lt;/script&gt;
  \`);

  // No manual wait needed: click() waits for the enabled check to pass
  await page.getByRole('button', { name: 'Pay Now' }).click();
  await expect(page.locator('#status')).toHaveText('paid');
  console.log('click status:', await page.locator('#status').textContent());
});

// Expected output:
// click status: paid</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing all 5 actionability checks (attached, visible, stable, receives events, enabled) and how they differ for <code>fill()</code> and <code>hover()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying Playwright only checks whether <code>document.querySelector(...)</code> is non-null before clicking.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Verified against <code>@playwright/test 1.66.1</code> (<a href="https://playwright.dev/docs/actionability" target="_blank" rel="noopener noreferrer" class="underline">playwright.dev/docs/actionability</a>, verified 2027-01-01).<br/>
          <strong>Follow-up they may ask:</strong> Which CSS properties fail Playwright's <em>visible</em> check vs <em>receives events</em> check?
        </p>
      </article>

      <!-- PW-017 -->
      <article id="q-pw-017" data-question-id="PW-017" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">assertions</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-017: Why is <code>await expect(locator).toBeVisible()</code> a reliable web-first assertion while <code>expect(await locator.isVisible()).toBe(true)</code> is flaky?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>locator.isVisible()</code> checks visibility once at that exact millisecond and immediately returns a boolean, which is passed to synchronous <code>expect(boolean).toBe(true)</code> with zero retrying. In contrast, <code>await expect(locator).toBeVisible()</code> is a web-first async assertion that continuously re-queries the DOM until the condition becomes true or the expect timeout expires.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Whenever UI appears asynchronously after state updates, animations, or network responses, synchronous boolean snapshots fail intermittently under CI CPU load. Always await locator assertions directly rather than awaiting boolean helper methods and asserting on primitives.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

declare global {
  interface Window {
    __mountAlert?: () =&gt; void;
  }
}

test('web-first toBeVisible retries while isVisible does not', async ({ page }) => {
  await page.setContent(\`
    &lt;div id="host"&gt;&lt;/div&gt;
    &lt;script&gt;
      window.__mountAlert = () =&gt; {
        document.getElementById('host').innerHTML = '&lt;div role="alert"&gt;Saved&lt;/div&gt;';
      };
    &lt;/script&gt;
  \`);

  const toast = page.getByRole('alert');
  // Instant snapshot while alert is not yet mounted returns false without retrying:
  const immediateCheck = await toast.isVisible();

  // Start web-first assertion, then mount the alert deterministically:
  const waitVisible = expect(toast).toBeVisible();
  await page.evaluate(() =&gt; window.__mountAlert?.());
  await waitVisible;

  console.log('immediate isVisible at 0ms:', immediateCheck);
  console.log('web-first toBeVisible passed:', true);
});

// Expected output:
// immediate isVisible at 0ms: false
// web-first toBeVisible passed: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing retrying async locator assertions from one-shot boolean reads paired with non-retrying Jest/Playwright primitive matchers.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Thinking putting <code>await</code> in front of <code>locator.isVisible()</code> makes Playwright wait up to 5 seconds for the element to appear.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Name three other retrying web-first locator assertions besides <code>toBeVisible()</code>.
        </p>
      </article>

      <!-- PW-018 -->
      <article id="q-pw-018" data-question-id="PW-018" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auto-waiting</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-018: Why is <code>await page.waitForTimeout(3000)</code> an anti-pattern in Playwright tests, and what deterministic signals should replace it?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Hard-coded <code>waitForTimeout()</code> sleeps fail from both ends: they waste 3 full seconds on every fast pass when the UI settles in 50ms, and still fail randomly whenever a loaded CI runner needs 3.2 seconds. Replace fixed sleeps with deterministic signals—web-first assertions (<code>toHaveText</code>, <code>toBeVisible</code>), specific network waits (<code>waitForResponse</code>), or <code>page.clock</code> for time-based logic.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because web-first assertions poll frequently (resolving the instant the condition is satisfied), switching from <code>waitForTimeout(3000)</code> to <code>await expect(result).toHaveText(...)</code> makes passing runs dramatically faster while tolerating realistic CI variance up to the assertion timeout.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('deterministic waitForResponse + web-first assertion instead of sleep', async ({ page }) => {
  const server = http.createServer((req, res) => {
    if (req.url === '/api/ping') {
      setTimeout(() => {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ message: 'Synced' }));
      }, 40);
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;button&gt;Sync&lt;/button&gt;&lt;p id="out"&gt;waiting&lt;/p&gt;
      &lt;script&gt;
        document.querySelector('button').onclick = async () =&gt; {
          const r = await fetch('/api/ping');
          const d = await r.json();
          document.getElementById('out').textContent = d.message;
        };
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as { port: number };

  try {
    await page.goto(\`http://127.0.0.1:\${port}\`);
    const [res] = await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/api/ping') &amp;&amp; r.status() === 200),
      page.getByRole('button', { name: 'Sync' }).click(),
    ]);
    await expect(page.locator('#out')).toHaveText('Synced');
    console.log('response status:', res.status(), 'text:', await page.locator('#out').textContent());
  } finally {
    await new Promise&lt;void&gt;((resolve) => server.close(() =&gt; resolve()));
  }
});

// Expected output:
// response status: 200 text: Synced</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Replacing blind wall-clock sleeps with observable DOM/network/clock contracts that finish as soon as the app is ready.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying "use <code>waitForTimeout(5000)</code> when CI is slower than local dev."
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When testing a 30-second countdown or debounce UI without sleeping 30 seconds, which built-in Playwright API replaces <code>waitForTimeout</code>? (<code>page.clock</code>.)
        </p>
      </article>

      <!-- PW-019 -->
      <article id="q-pw-019" data-question-id="PW-019" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">assertions</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-019: Compare <code>toHaveText()</code>, <code>toContainText()</code>, <code>toHaveValue()</code>, and <code>toHaveAttribute()</code>—which assertion fails if you check an <code>&lt;input&gt;</code> with <code>toHaveText()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>toHaveText()</code> and <code>toContainText()</code> inspect an element's DOM text content (whole normalized text vs substring), whereas form fields like <code>&lt;input&gt;</code>, <code>&lt;textarea&gt;</code>, and <code>&lt;select&gt;</code> store user input in their DOM <code>.value</code> property—not inside child text nodes—so <code>toHaveText()</code> fails on an <code>&lt;input&gt;</code> and you must use <code>toHaveValue()</code>. Use <code>toHaveAttribute()</code> to verify HTML attributes such as <code>href</code>, <code>aria-expanded</code>, or <code>data-state</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Another subtle gotcha is checking an HTML <code>value="..."</code> attribute with <code>toHaveAttribute('value', ...)</code>: typing into an <code>&lt;input&gt;</code> updates its live DOM <code>.value</code> property (<code>toHaveValue</code>), often without mutating the initial HTML attribute string.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('toHaveText vs toContainText vs toHaveValue vs toHaveAttribute', async ({ page }) => {
  await page.setContent(\`
    &lt;label for="coupon"&gt;Coupon&lt;/label&gt;
    &lt;input id="coupon" value="INIT10" /&gt;
    &lt;p id="summary"&gt;Total: 90 credits after discount&lt;/p&gt;
    &lt;a href="/plans" data-tier="pro"&gt;Upgrade&lt;/a&gt;
  \`);

  const input = page.getByLabel('Coupon');
  await input.fill('SAVE20');

  await expect(input).toHaveValue('SAVE20');
  await expect(input).toHaveText(''); // input elements have no child text nodes
  await expect(page.locator('#summary')).toContainText('90 credits');
  await expect(page.getByRole('link', { name: 'Upgrade' })).toHaveAttribute('data-tier', 'pro');

  console.log('input value:', await input.inputValue());
  console.log('tier attr:', await page.getByRole('link', { name: 'Upgrade' }).getAttribute('data-tier'));
});

// Expected output:
// input value: SAVE20
// tier attr: pro</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing DOM <code>.value</code> vs <code>textContent</code> vs HTML attributes so candidates pick the exact web-first matcher.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>await expect(page.getByLabel('Email')).toHaveText('a@b.com')</code> on an <code>&lt;input&gt;</code> element.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How do you assert multiple selected options on a <code>&lt;select multiple&gt;</code> element? (<code>toHaveValues()</code>.)
        </p>
      </article>

      <!-- PW-020 -->
      <article id="q-pw-020" data-question-id="PW-020" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auto-waiting</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-020: When would someone reach for <code>click({ force: true })</code> or <code>dispatchEvent('click')</code>, and why can both produce false-positive passing tests?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>click({ force: true })</code> disables Playwright's visibility, stability, and hit-target actionability checks (firing mouse coordinates directly even if an opaque modal covers the button), while <code>dispatchEvent('click')</code> fires a synthetic DOM event directly on the node without real pointer physics, hover, or focus simulation. Both can mask real UX bugs—such as a sticky banner overlapping a CTA that real users physically cannot click.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Treat <code>force: true</code> and <code>dispatchEvent</code> as rare diagnostics or edge-case tools (for instance, custom zero-opacity checkbox inputs intentionally covered by a styled label when clicking the visible label itself is preferred). Almost every time a button fails actionability, Trace Viewer reveals a genuine overlapping element, hydration delay, or disabled state that needs fixing rather than forcing.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('dispatchEvent triggers handler even when button is obscured or disabled-styled', async ({ page }) => {
  await page.setContent(\`
    &lt;div style="position:relative"&gt;
      &lt;button id="submit" style="width:120px;height:40px"&gt;Submit&lt;/button&gt;
      &lt;div id="blocker" style="position:absolute;inset:0;background:rgba(0,0,0,0.4)"&gt;Loading...&lt;/div&gt;
    &lt;/div&gt;
    &lt;p id="log"&gt;none&lt;/p&gt;
    &lt;script&gt;
      document.getElementById('submit').onclick = () =&gt; {
        document.getElementById('log').textContent = 'submitted';
      };
    &lt;/script&gt;
  \`);

  // Real click fails hit-target check because #blocker intercepts pointer events
  let hitTargetBlocked = false;
  try {
    await page.getByRole('button', { name: 'Submit' }).click({ timeout: 250 });
  } catch {
    hitTargetBlocked = true;
  }

  // dispatchEvent bypasses browser hit-testing entirely (false confidence!)
  await page.getByRole('button', { name: 'Submit' }).dispatchEvent('click');

  console.log('normal click blocked by overlay:', hitTargetBlocked);
  console.log('dispatchEvent bypassed overlay:', await page.locator('#log').textContent());
});

// Expected output:
// normal click blocked by overlay: true
// dispatchEvent bypassed overlay: submitted</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing what checks <code>force: true</code> and <code>dispatchEvent</code> bypass and why they allow broken, unclickable UIs to slip into production.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Adding <code>{ force: true }</code> to every flaky click as harmless "speed optimization."
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Even with <code>click({ force: true })</code>, if the button is completely detached from the DOM, what still happens?
        </p>
      </article>

      <!-- PW-021 -->
      <article id="q-pw-021" data-question-id="PW-021" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">assertions</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-021: Why can <code>await expect(rows).toHaveCount(5)</code> pass more reliably than <code>expect(await rows.count()).toBe(5)</code>, and how do you assert a non-empty list before indexing?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Calling <code>await rows.count()</code> evaluates the matching DOM count once at that exact instant and hands a plain number to Jest/Playwright's synchronous <code>.toBe(5)</code> matcher, failing if list items finish rendering 40ms later. By contrast, <code>await expect(rows).toHaveCount(5)</code> is a retrying web-first assertion; to guarantee a non-empty list of unknown length before iterating, wait on <code>await expect(rows.first()).toBeVisible()</code> (or <code>not.toHaveCount(0)</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Similarly, avoid calling <code>await rows.all()</code> immediately after clicking a filter button because <code>.all()</code> captures only whatever elements happen to exist at millisecond zero without waiting for remaining rows to stream in.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

declare global {
  interface Window {
    __renderRows?: () =&gt; void;
  }
}

test('toHaveCount retries async list rendering deterministically', async ({ page }) => {
  await page.setContent(\`
    &lt;ul&gt;&lt;/ul&gt;
    &lt;script&gt;
      window.__renderRows = () =&gt; {
        document.querySelector('ul').innerHTML =
          '&lt;li&gt;A&lt;/li&gt;&lt;li&gt;B&lt;/li&gt;&lt;li&gt;C&lt;/li&gt;&lt;li&gt;D&lt;/li&gt;&lt;li&gt;E&lt;/li&gt;';
      };
    &lt;/script&gt;
  \`);

  const rows = page.getByRole('listitem');
  const instantCount = await rows.count();
  const waitFive = expect(rows).toHaveCount(5);
  await page.evaluate(() =&gt; window.__renderRows?.());
  await waitFive;

  console.log('instant count:', instantCount);
  console.log('settled count:', await rows.count());
});

// Expected output:
// instant count: 0
// settled count: 5</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing non-retrying numeric assertions on <code>count()</code> vs auto-retrying <code>toHaveCount()</code> and safe non-empty checks.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>expect(await rows.count()).toBeGreaterThan(0)</code> expecting numeric matchers to poll the DOM.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How can <code>await expect(rows).toHaveText(['A', 'B'])</code> assert all row strings cleanly in a single retrying assertion?
        </p>
      </article>

      <!-- PW-022 -->
      <article id="q-pw-022" data-question-id="PW-022" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auto-waiting</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-022: Why does Playwright discourage <code>page.waitForLoadState('networkidle')</code> on modern React/Next.js or WebSocket-backed apps, and what should you assert instead?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>waitForLoadState('networkidle')</code> is marked as discouraged in official Playwright docs because it waits blindly for 500ms of zero active network requests—meaning periodic analytics pings, telemetry polling, or streaming endpoints can stall tests for the full timeout, while SPAs might settle network idle <em>before</em> React finishes client rendering. Instead, wait on web-first UI assertions (like a loaded heading or list) or an explicit <code>waitForResponse()</code> for the critical endpoint.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Waiting directly for what the user actually waits to see makes tests both faster (never adding a gratuitous 500ms quiet window) and resilient against background telemetry traffic.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('assert visible UI instead of waiting on background telemetry idle', async ({ page }) => {
  const server = http.createServer((req, res) => {
    if (req.url === '/beacon') {
      res.end('ok');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;h1&gt;Orders Ready&lt;/h1&gt;
      &lt;script&gt;setInterval(() =&gt; fetch('/beacon'), 150);&lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as { port: number };

  try {
    await page.goto(\`http://127.0.0.1:\${port}\`, { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'Orders Ready' })).toBeVisible();
    console.log('ready heading visible:', true);
  } finally {
    await new Promise&lt;void&gt;((resolve) => server.close(() =&gt; resolve()));
  }
});

// Expected output:
// ready heading visible: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding why <code>networkidle</code> conflicts with modern polling/beacons and hydration, and substituting explicit UI/API assertions.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>await page.waitForLoadState('networkidle')</code> after every <code>goto()</code> and button click as a blanket synchronization rule.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Verified against official Playwright docs (<a href="https://playwright.dev/docs/api/class-page#page-wait-for-load-state" target="_blank" rel="noopener noreferrer" class="underline">playwright.dev</a>, verified 2027-01-01: <code>networkidle</code> is discouraged for testing).<br/>
          <strong>Follow-up they may ask:</strong> When testing a static page that takes no background beacons, why does <code>networkidle</code> still slow down a 1,000-test suite?
        </p>
      </article>

      <!-- PW-023 -->
      <article id="q-pw-023" data-question-id="PW-023" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">assertions</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-023: Compare <code>expect.soft()</code>, <code>expect.poll()</code>, and <code>expect().toPass()</code>—give a concrete use case for each.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>expect.soft()</code> records assertion failures without halting execution immediately (ideal for validating multiple independent profile fields in one pass), <code>expect.poll(fn)</code> retries an arbitrary async function returning a non-DOM value until a matcher passes (ideal for polling background API job status), and <code>expect(block).toPass()</code> retries an entire multi-statement block together whenever intermediate steps might fail before eventual consistency.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always inspect <code>test.info().errors</code> before relying on downstream preconditions if you use soft assertions—avoid <code>expect.soft()</code> on critical login/navigation prerequisites whose failure invalidates every subsequent step.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('expect.soft, expect.poll, and toPass in action', async ({ page }) => {
  await page.setContent('&lt;h1&gt;Ada&lt;/h1&gt;&lt;p&gt;Staff&lt;/p&gt;');

  // 1. Soft assertions continue checking independent UI attributes
  await expect.soft(page.getByRole('heading')).toHaveText('Ada');
  await expect.soft(page.getByText('Staff')).toBeVisible();

  // 2. expect.poll retries async non-DOM functions
  let attempts = 0;
  await expect
    .poll(async () =&gt; {
      attempts += 1;
      return attempts &gt;= 2 ? 'ready' : 'queued';
    })
    .toBe('ready');

  // 3. toPass retries multi-step blocks cleanly
  let tries = 0;
  await expect(async () =&gt; {
    tries += 1;
    expect(tries).toBeGreaterThanOrEqual(2);
  }).toPass();

  console.log('poll attempts:', attempts, 'toPass tries:', tries);
});

// Expected output:
// poll attempts: 2 toPass tries: 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing each retrying helper's exact niche so candidates never write custom <code>while (true)</code> polling loops with <code>setTimeout</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing a <code>for (let i = 0; i &lt; 10; i++)</code> loop around <code>fetch</code> + <code>waitForTimeout(1000)</code> instead of <code>expect.poll</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Inside <code>expect(block).toPass()</code>, what default retry intervals does Playwright use, and how do you customize <code>intervals</code> and <code>timeout</code>?
        </p>
      </article>

      <!-- PW-024 -->
      <article id="q-pw-024" data-question-id="PW-024" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">assertions</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-024: How do negating assertions like <code>await expect(spinner).not.toBeVisible()</code> behave if the element hasn't appeared yet at millisecond zero?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Negating visibility checks pass the very instant the element is absent from the DOM—so if you click Submit and immediately run <code>await expect(spinner).not.toBeVisible()</code> before the UI even renders the spinner (or before the async task finishes), it passes prematurely at <code>0ms</code>. Always assert the positive start condition (or better, assert the final loaded outcome like <code>Order confirmed</code>) instead of relying solely on absence, and control async completion explicitly so the spinner cannot vanish before Playwright asserts it is visible.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Testing a spinner lifecycle against arbitrary timers is inherently flaky: if a quick task finishes before <code>expect(spinner).toBeVisible()</code> polls, the assertion fails. Instead, hold the pending task open via a mocked route or a page-controlled promise (<code>window.__finish</code>), assert <code>toBeVisible()</code>, release the task, and then assert <code>not.toBeVisible()</code> alongside the settled UI state.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

declare global {
  interface Window {
    __finish?: () =&gt; void;
  }
}

test('deterministically verify spinner visibility before not.toBeVisible', async ({ page }) =&gt; {
  await page.setContent(\`
    &lt;button&gt;Submit&lt;/button&gt;
    &lt;div id="area"&gt;&lt;/div&gt;
    &lt;script&gt;
      document.querySelector('button').onclick = async () =&gt; {
        const area = document.getElementById('area');
        area.innerHTML = '&lt;div role="progressbar"&gt;Loading&lt;/div&gt;';
        await new Promise((resolve) =&gt; {
          window.__finish = resolve;
        });
        area.innerHTML = '&lt;p&gt;Order confirmed&lt;/p&gt;';
      };
    &lt;/script&gt;
  \`);

  const spinner = page.getByRole('progressbar');
  await page.getByRole('button', { name: 'Submit' }).click();

  // 1. Assert the positive loading state while the async task is gated open
  await expect(spinner).toBeVisible();

  // 2. Release the page-controlled promise, then assert the spinner disappears
  await page.evaluate(() =&gt; window.__finish?.());
  await expect(spinner).not.toBeVisible();
  await expect(page.getByText('Order confirmed')).toBeVisible();

  console.log('confirmed:', await page.getByText('Order confirmed').textContent());
});

// Expected output:
// confirmed: Order confirmed</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Spotting premature false passes on negated assertions when async loading states haven't mounted yet.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Using <code>await expect(spinner).toBeHidden()</code> right after clicking a submit button as proof the async mutation finished.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens if <code>spinner</code> disappears in under 10ms on a very fast test server—how should you synchronize cleanly without flaking on <code>expect(spinner).toBeVisible()</code>?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 4: CORE UI INTERACTIONS, UPLOADS & DIALOGS          -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="core-ui-interactions" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Core UI Interactions, Uploads &amp; Dialogs (PW-025–PW-030)
      </h2>

      <!-- PW-025 -->
      <article id="q-pw-025" data-question-id="PW-025" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">interactions</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-025: When should you use <code>locator.fill()</code> versus <code>locator.pressSequentially()</code> (or <code>press()</code>), and what happens to <code>onInput</code>/<code>onKeyDown</code> handlers with each?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>locator.fill()</code> is the fast default: it clears any existing text, focuses the field, assigns the full string atomically, and dispatches single <code>input</code> and <code>change</code> events. <code>locator.pressSequentially()</code> (which replaces deprecated <code>page.type()</code>) dispatches individual <code>keydown</code>, <code>keypress</code>, <code>input</code>, and <code>keyup</code> events character by character—required only when components like OTP inputs, autocomplete triggers, or keyboard shortcuts listen specifically to per-keystroke events.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          For single shortcuts such as <code>Enter</code>, <code>Escape</code>, or cross-platform <code>ControlOrMeta+K</code> (maps to <code>Meta</code> on macOS and <code>Control</code> on Linux/Windows), use <code>locator.press()</code> or <code>page.keyboard.press()</code>.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('fill dispatches single input event vs pressSequentially per keystroke', async ({ page }) => {
  await page.setContent(\`
    &lt;input id="fast" /&gt;
    &lt;input id="otp" /&gt;
    &lt;script&gt;
      window.fastKeys = 0;
      window.otpKeys = 0;
      document.getElementById('fast').addEventListener('keydown', () =&gt; window.fastKeys++);
      document.getElementById('otp').addEventListener('keydown', () =&gt; window.otpKeys++);
    &lt;/script&gt;
  \`);

  await page.locator('#fast').fill('1234');
  await page.locator('#otp').pressSequentially('1234');

  const counts = await page.evaluate(() =&gt; ({
    fastKeys: (window as any).fastKeys,
    otpKeys: (window as any).otpKeys,
  }));
  expect(counts.fastKeys).toBe(0);
  expect(counts.otpKeys).toBe(4);
  console.log('keydown counts:', counts.fastKeys, counts.otpKeys);
});

// Expected output:
// keydown counts: 0 4</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Defaulting to fast atomic <code>fill()</code> while recognizing per-keystroke event triggers and cross-OS <code>ControlOrMeta</code> shortcuts.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Using deprecated <code>page.type()</code> everywhere or thinking <code>fill()</code> fires per-character <code>keydown</code> events.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What should you verify before calling <code>pressSequentially()</code> on an input that might already hold a default value? (Clear it first, because <code>pressSequentially</code> appends rather than replacing.)
        </p>
      </article>

      <!-- PW-026 -->
      <article id="q-pw-026" data-question-id="PW-026" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">interactions</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-026: How do <code>check()</code>, <code>uncheck()</code>, <code>setChecked(bool)</code>, and <code>selectOption()</code> differ from <code>.click()</code> on form controls?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>check()</code>, <code>uncheck()</code>, and <code>setChecked(boolean)</code> are idempotent intent-driven operations: if a checkbox is already checked, <code>check()</code> succeeds without clicking it off, whereas <code>.click()</code> toggles blindly. Similarly, <code>selectOption()</code> works natively on HTML <code>&lt;select&gt;</code> dropdowns by value, visible label, or index without needing manual click-open + option-scroll steps.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice that custom ARIA dropdowns built with styled <code>&lt;button role="combobox"&gt;</code> and <code>&lt;div role="listbox"&gt;</code> (such as Radix or MUI selects) are <em>not</em> native <code>&lt;select&gt;</code> elements, so those still require clicking the trigger and selecting <code>getByRole('option', { name })</code>.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('idempotent check and selectOption on native controls', async ({ page }) => {
  await page.setContent(\`
    &lt;label&gt;&lt;input type="checkbox" checked /&gt; Newsletter&lt;/label&gt;
    &lt;label for="plan"&gt;Plan&lt;/label&gt;
    &lt;select id="plan"&gt;
      &lt;option value="free"&gt;Free Tier&lt;/option&gt;
      &lt;option value="pro"&gt;Pro Tier&lt;/option&gt;
    &lt;/select&gt;
  \`);

  const box = page.getByLabel('Newsletter');
  await box.check(); // Already checked -> stays checked cleanly!
  await expect(box).toBeChecked();

  const plan = page.getByLabel('Plan');
  await plan.selectOption({ label: 'Pro Tier' });
  await expect(plan).toHaveValue('pro');

  console.log('checked:', await box.isChecked(), 'plan:', await plan.inputValue());
});

// Expected output:
// checked: true plan: pro</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Avoiding state-flipping bugs with <code>click()</code> on checkboxes and distinguishing native <code>&lt;select&gt;</code> from custom ARIA listboxes.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>.click()</code> on a pre-checked toggle without asserting initial state, or calling <code>selectOption()</code> on a custom <code>&lt;div&gt;</code> dropdown.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What error does <code>check()</code> throw if you run it on a standard <code>&lt;button&gt;</code> instead of a checkbox/radio/switch?
        </p>
      </article>

      <!-- PW-027 -->
      <article id="q-pw-027" data-question-id="PW-027" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">files</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-027: How do you upload single or multiple files with <code>setInputFiles()</code>, and how do you handle custom upload buttons backed by a hidden <code>&lt;input type="file"&gt;</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> When an <code>&lt;input type="file"&gt;</code> exists in the DOM—even if hidden via <code>display: none</code> behind a styled dropzone—call <code>locator.setInputFiles()</code> directly with file paths, an array of paths for <code>multiple</code> inputs, or in-memory <code>{ name, mimeType, buffer }</code> objects. If a component creates the file input dynamically only upon clicking a button, register <code>page.waitForEvent('filechooser')</code> concurrently in <code>Promise.all</code> with the click and call <code>fileChooser.setFiles(...)</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Passing in-memory <code>Buffer.from(...)</code> payloads makes file-upload tests completely portable across Linux CI and Windows without checking binary test files into git. Pass <code>setInputFiles([])</code> to clear a selected file cleanly.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('upload in-memory buffer via filechooser and hidden input', async ({ page }) => {
  await page.setContent(\`
    &lt;button id="dropzone"&gt;Upload CSV&lt;/button&gt;
    &lt;input id="file-in" type="file" style="display:none" /&gt;
    &lt;p id="fname"&gt;none&lt;/p&gt;
    &lt;script&gt;
      const input = document.getElementById('file-in');
      document.getElementById('dropzone').onclick = () =&gt; input.click();
      input.onchange = () =&gt; {
        document.getElementById('fname').textContent = input.files[0].name;
      };
    &lt;/script&gt;
  \`);

  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.getByRole('button', { name: 'Upload CSV' }).click(),
  ]);
  await chooser.setFiles({
    name: 'candidates.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('id,name\\n1,Ada\\n'),
  });

  await expect(page.locator('#fname')).toHaveText('candidates.csv');
  console.log('uploaded file:', await page.locator('#fname').textContent());
});

// Expected output:
// uploaded file: candidates.csv</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Targeting hidden native inputs directly or awaiting <code>filechooser</code> events with in-memory buffers without touching OS dialogs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Trying to call <code>.setInputFiles()</code> on a wrapper <code>&lt;div&gt;</code> instead of the <code>&lt;input type="file"&gt;</code>, or attempting to script the OS file dialog.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How do you upload three files simultaneously into an input with the <code>multiple</code> attribute?
        </p>
      </article>

      <!-- PW-028 -->
      <article id="q-pw-028" data-question-id="PW-028" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">dialogs</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-028: Why does Playwright auto-dismiss <code>alert</code>/<code>confirm</code>/<code>prompt</code> dialogs by default, and how do you accept or inspect one without deadlocking <code>click()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Native browser dialogs (<code>alert()</code>, <code>confirm()</code>, <code>prompt()</code>) block the page's JavaScript main thread until dismissed, so Playwright automatically dismisses unhandled dialogs to prevent tests from hanging indefinitely. To accept a confirmation or supply prompt text, register a handler via <code>page.once('dialog', d =&gt; d.accept('value'))</code> <em>before</em> triggering the action that opens the dialog.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why registering <code>await page.waitForEvent('dialog')</code> <em>after</em> <code>await button.click()</code> fails: <code>click()</code> itself will not resolve until the synchronous browser dialog closes, causing a mutual deadlock if the dialog handler waits after the click.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('register dialog handler before triggering confirm or prompt', async ({ page }) => {
  await page.setContent(\`
    &lt;button&gt;Delete&lt;/button&gt;
    &lt;p id="state"&gt;kept&lt;/p&gt;
    &lt;script&gt;
      document.querySelector('button').onclick = () =&gt; {
        const answer = window.prompt('Type CONFIRM to delete');
        if (answer === 'CONFIRM') document.getElementById('state').textContent = 'deleted';
      };
    &lt;/script&gt;
  \`);

  let promptMessage = '';
  page.once('dialog', async (dialog) => {
    promptMessage = dialog.message();
    await dialog.accept('CONFIRM');
  });

  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('#state')).toHaveText('deleted');

  console.log('prompt message:', promptMessage);
  console.log('state:', await page.locator('#state').textContent());
});

// Expected output:
// prompt message: Type CONFIRM to delete
// state: deleted</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preventing listener deadlocks by attaching <code>page.once('dialog')</code> before the triggering click and always calling <code>accept()</code> or <code>dismiss()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>await page.waitForEvent('dialog')</code> on the line <em>after</em> <code>await button.click()</code>, or leaving a <code>dialog</code> listener without calling <code>accept</code>/<code>dismiss</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>page.once('dialog', ...)</code> safer than <code>page.on('dialog', ...)</code> across multi-step tests?
        </p>
      </article>

      <!-- PW-029 -->
      <article id="q-pw-029" data-question-id="PW-029" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">interactions</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-029: How do you test hover-revealed menus, drag-and-drop (<code>dragTo</code>), and focus-sensitive dropdowns without losing focus mid-action?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Use <code>locator.hover()</code> for pointer-reveal menus and <code>source.dragTo(target)</code> for HTML5 drag-and-drop instead of guessing fixed screen coordinates via <code>page.mouse.move(x, y)</code>. Because <code>hover()</code> and <code>dragTo()</code> compute live element bounding boxes dynamically with full auto-waiting and scrolling, they work across responsive viewports without viewport-math fragility.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          For complex custom sortable libraries (e.g. Kanban boards relying on continuous pointer-move deltas rather than HTML5 drag events), follow manual <code>mouse.move()</code> steps explicitly between bounding boxes with <code>{ steps: 5 }</code> after checking both boxes exist.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('hover reveal and dragTo interaction without pixel guesswork', async ({ page }) => {
  await page.setContent(\`
    &lt;div id="menu-trigger" style="padding:8px;width:120px"&gt;Options
      &lt;button id="item" style="display:none"&gt;Archive&lt;/button&gt;
    &lt;/div&gt;
    &lt;div id="src" draggable="true" style="width:80px;height:30px"&gt;Card&lt;/div&gt;
    &lt;div id="dst" style="width:120px;height:40px"&gt;Done&lt;/div&gt;
    &lt;script&gt;
      document.getElementById('menu-trigger').onmouseenter = () =&gt; {
        document.getElementById('item').style.display = 'inline-block';
      };
      const dst = document.getElementById('dst');
      dst.ondragover = (e) =&gt; e.preventDefault();
      dst.ondrop = () =&gt; { dst.textContent = 'Dropped!'; };
    &lt;/script&gt;
  \`);

  await page.locator('#menu-trigger').hover();
  await expect(page.getByRole('button', { name: 'Archive' })).toBeVisible();

  await page.locator('#src').dragTo(page.locator('#dst'));
  await expect(page.locator('#dst')).toHaveText('Dropped!');
  console.log('drop state:', await page.locator('#dst').textContent());
});

// Expected output:
// drop state: Dropped!</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Choosing locator-based pointer actions (<code>hover</code>, <code>dragTo</code>) over brittle screen coordinates and understanding custom pointer-move drags.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Hardcoding pixel pairs like <code>page.mouse.move(420, 180)</code> that break immediately on smaller viewports or font changes.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When a blur listener closes a custom dropdown if another unrelated element gets focused first, how do you inspect it without altering focus?
        </p>
      </article>

      <!-- PW-030 -->
      <article id="q-pw-030" data-question-id="PW-030" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">assertions</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-030: Why should you assert client-side SPA route changes with <code>await expect(page).toHaveURL(...)</code> instead of <code>await page.waitForNavigation()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Deprecated <code>page.waitForNavigation()</code> waits for a full browser document navigation lifecycle event, which never fires on client-side <code>history.pushState()</code> transitions in React Router or Next.js <code>&lt;Link&gt;</code> navigation. <code>await expect(page).toHaveURL(...)</code> polls the active URL continuously until the string or regex matches cleanly for both full-page redirects and client-side SPA route updates.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          When testing multi-step redirects or external auth callbacks where waiting explicitly before continuing is required, use <code>await page.waitForURL('**/dashboard')</code> (which also works cleanly for client-side history updates) alongside web-first element assertions on the destination view.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('toHaveURL asserts pushState client routing reliably', async ({ page }) => {
  const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;a href="/billing" id="nav"&gt;Billing&lt;/a&gt;
      &lt;h1&gt;Home&lt;/h1&gt;
      &lt;script&gt;
        document.getElementById('nav').onclick = (e) =&gt; {
          e.preventDefault();
          history.pushState({}, '', '/billing?plan=pro');
          document.querySelector('h1').textContent = 'Billing';
        };
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as { port: number };

  try {
    await page.goto(\`http://127.0.0.1:\${port}\`);
    await page.getByRole('link', { name: 'Billing' }).click();
    await expect(page).toHaveURL(/\\/billing\\?plan=pro$/);
    await expect(page.getByRole('heading', { name: 'Billing' })).toBeVisible();
    console.log('spa url path:', new URL(page.url()).pathname + new URL(page.url()).search);
  } finally {
    await new Promise&lt;void&gt;((resolve) => server.close(() =&gt; resolve()));
  }
});

// Expected output:
// spa url path: /billing?plan=pro</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing full-document loads from SPA <code>pushState</code> routing and choosing retrying <code>toHaveURL()</code> / <code>waitForURL()</code> cleanly.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Wrapping Next.js <code>&lt;Link&gt;</code> clicks in <code>Promise.all([page.waitForNavigation(), link.click()])</code> and timing out.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When a test passes <code>toHaveURL('/billing')</code>, why is still asserting a visible heading or content on <code>/billing</code> important before interacting further?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 5: TRAINING, MENTORS & RELATED GUIDES               -->
    <!-- ========================================================= -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        5. Training, 1-on-1 Playwright Mentors &amp; Related Guides
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Master Playwright End-to-End with Live Code Review</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Ready to move beyond fundamentals into custom fixtures, <code>storageState</code> authentication, API testing, network mocking, and CI sharding? Train live on real pull requests or strengthen your JavaScript/TypeScript fundamentals alongside a senior practitioner mentor.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm pt-2">
          <a href="/blogs/playwright-interview-questions" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-200 transition">
            ← Back to Playwright Hub
          </a>
          <a href="/blogs/playwright-interview-questions-intermediate" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-200 transition">
            Next: Part 2 (Intermediate) →
          </a>
          <a href="/training/playwright-typescript-training" class="block p-3.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 font-semibold text-emerald-200 transition">
            Playwright TypeScript Training →
          </a>
          <a href="/training/playwright-java-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-300 transition">
            Playwright Java Training →
          </a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Practice Playwright mock interviews &amp; test architecture reviews 1-on-1:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/playwright-mentors-in-online" class="underline text-emerald-200 hover:text-white">Online Playwright Mentors</a>
            <a href="/mentors/playwright-mentors-in-india" class="underline text-emerald-200 hover:text-white">Playwright Mentors in India</a>
            <a href="/mentors/playwright-mentors-in-usa" class="underline text-emerald-200 hover:text-white">Playwright Mentors in USA</a>
          </div>
          <p class="text-slate-400 m-0 pt-1">
            Part 1 of the Playwright Interview Question Bank (<code>PW-001</code>–<code>PW-030</code>) • Verified with <code>@playwright/test 1.66.1</code>.
          </p>
        </div>
      </div>
    </section>
  </div>
`,
};
