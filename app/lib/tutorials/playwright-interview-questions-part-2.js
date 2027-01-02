const LAST_UPDATED = "January 2, 2027";
const PUBLISHED_AT = "2027-01-02T12:20:00+05:30";

export const playwrightInterviewQuestionsPart2 = {
  title: "30 Intermediate Playwright Interview Questions (Part 2)",
  description:
    "30 intermediate Playwright questions on custom fixtures, POM vs fixtures, storageState auth, API testing, page.route mocking, and frames.",
  slug: "playwright-interview-questions-intermediate",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "34 min read",
  difficulty: "Intermediate",
  image:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "Playwright",
    "Fixtures",
    "Page Object Model",
    "API Testing",
    "Network Mocking",
    "Interview Prep",
  ],
  keywords: [
    "intermediate playwright interview questions",
    "playwright fixtures test extend interview",
    "playwright page object model vs fixtures",
    "playwright storagestate authentication setup",
    "playwright page route network mocking frames",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/playwright-interview-questions-intermediate#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/playwright-interview-questions-intermediate",
        },
        headline: "30 Intermediate Playwright Interview Questions (Part 2)",
        description:
          "30 intermediate Playwright questions on custom fixtures, POM vs fixtures, storageState auth, API testing, page.route mocking, and frames.",
        image:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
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
            name: "30 Intermediate Playwright Interview Questions (Part 2)",
            item: "https://www.outlinedev.com/blogs/playwright-interview-questions-intermediate",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "fixtures-and-framework",
      label: "1. Fixtures & Framework Architecture (PW-031–PW-038)",
    },
    {
      id: "auth-storage-state-projects",
      label: "2. Auth, storageState & Project Dependencies (PW-039–PW-044)",
    },
    {
      id: "api-network-clock",
      label: "3. API Testing, Network Interception & Clock Control (PW-045–PW-053)",
    },
    {
      id: "frames-shadow-popups-downloads",
      label: "4. Frames, Shadow DOM, Multi-Tab Popups & Downloads (PW-054–PW-060)",
    },
    {
      id: "next-steps-and-mentors",
      label: "5. Series Navigation, Training & Mentors",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 34 min</span>
        <span>•</span>
        <span>Verified with @playwright/test 1.66.1 &amp; Node v22.13.1</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        30 Intermediate Playwright Interview Questions (Part 2)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> SDETs, QA automation leads, and frontend/full-stack engineers moving from basic locators into scalable framework design—custom fixtures, Page Object composition, parallel-safe <code>storageState</code> authentication, API testing, deterministic network mocking, WebSockets, iframes, and Shadow DOM.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
        <strong>How to use it:</strong> Start each interview response with the concise <em>Short answer</em>, explain the design trade-off illustrated by the locally executed TypeScript example, and review the <strong>Common wrong answer</strong> box. If you need to revisit locator strictness or actionability basics first, jump back to <a href="/blogs/playwright-interview-questions-fundamentals" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Part 1: Playwright Fundamentals (PW-001–PW-030)</a>.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white/80 dark:bg-slate-900/70 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Part of the Playwright Interview Bank:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <strong>Series Hub:</strong> <a href="/blogs/playwright-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">90 Playwright Interview Questions &amp; Top 20</a></li>
            <li>• <strong>Previous (Part 1):</strong> <a href="/blogs/playwright-interview-questions-fundamentals" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">30 Fundamentals (PW-001–PW-030)</a></li>
            <li>• <strong>Part 2 (This Page):</strong> Intermediate Fixtures, Auth, API &amp; Mocking (<code>PW-031</code>–<code>PW-060</code>)</li>
            <li>• <strong>Next (Part 3):</strong> <a href="/blogs/playwright-interview-questions-advanced" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">30 Advanced, CI Sharding &amp; Scenarios (PW-061–PW-090)</a></li>
            <li>• <strong>JavaScript Foundation:</strong> <a href="/blogs/javascript-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">100 JavaScript Interview Questions</a></li>
          </ul>
        </div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Hands-On Tracks &amp; Markers:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <a href="/training/playwright-typescript-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright TypeScript Training (1:1 &amp; Group)</a></li>
            <li>• <a href="/training/playwright-java-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright Java Training (Selenium Migration)</a></li>
            <li>• <strong>Top 7 Most Asked in Part 2:</strong> Badged inline below</li>
          </ul>
        </div>
      </div>
    </header>

    <!-- Collapsible Mobile TOC -->
    <details class="lg:hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
      <summary class="font-bold text-slate-900 dark:text-white cursor-pointer select-none flex items-center justify-between text-base">
        <span>Table of Contents (PW-031 to PW-060)</span>
        <span class="text-xs font-mono text-slate-500">Tap to expand</span>
      </summary>
      <div class="mt-4 space-y-4 text-sm">
        <div>
          <a href="#fixtures-and-framework" class="font-bold text-slate-900 dark:text-white block mb-1">1. Fixtures &amp; Framework Architecture</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-031" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-031 (test.extend)</a>
            <a href="#q-pw-032" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-032 (Worker Scope)</a>
            <a href="#q-pw-033" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-033 (Auto Fixtures)</a>
            <a href="#q-pw-034" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-034 (LIFO Order)</a>
            <a href="#q-pw-035" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-035 (POM + Fixtures)</a>
            <a href="#q-pw-036" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-036 (Assertions)</a>
            <a href="#q-pw-037" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-037 (expect.extend)</a>
            <a href="#q-pw-038" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-038 (Option Fixtures)</a>
          </div>
        </div>
        <div>
          <a href="#auth-storage-state-projects" class="font-bold text-slate-900 dark:text-white block mb-1">2. Auth, storageState &amp; Env Config</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-039" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-039 (storageState)</a>
            <a href="#q-pw-040" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-040 (Setup Projects)</a>
            <a href="#q-pw-041" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-041 (Parallel Roles)</a>
            <a href="#q-pw-042" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-042 (API Login)</a>
            <a href="#q-pw-043" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-043 (Multi-Env)</a>
            <a href="#q-pw-044" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-044 (Hooks/Tags)</a>
          </div>
        </div>
        <div>
          <a href="#api-network-clock" class="font-bold text-slate-900 dark:text-white block mb-1">3. API Testing, Mocking &amp; Clock</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-045" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-045 (request vs fetch)</a>
            <a href="#q-pw-046" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-046 (Shared Cookies)</a>
            <a href="#q-pw-047" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-047 (page.route)</a>
            <a href="#q-pw-048" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-048 (waitForResponse)</a>
            <a href="#q-pw-049" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-049 (Route LIFO)</a>
            <a href="#q-pw-050" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-050 (routeFromHAR)</a>
            <a href="#q-pw-051" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-051 (page.clock)</a>
            <a href="#q-pw-052" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-052 (WebSockets)</a>
            <a href="#q-pw-053" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-053 (Permissions)</a>
          </div>
        </div>
        <div>
          <a href="#frames-shadow-popups-downloads" class="font-bold text-slate-900 dark:text-white block mb-1">4. Frames, Shadow DOM &amp; Popups</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-054" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-054 (frameLocator)</a>
            <a href="#q-pw-055" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-055 (Shadow DOM)</a>
            <a href="#q-pw-056" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-056 (Popups)</a>
            <a href="#q-pw-057" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-057 (Downloads)</a>
            <a href="#q-pw-058" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-058 (Component Test)</a>
            <a href="#q-pw-059" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-059 (evaluate)</a>
            <a href="#q-pw-060" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-060 (Java Threads)</a>
          </div>
        </div>
      </div>
    </details>

    <!-- Desktop Quick Question Index -->
    <nav aria-label="Question jump links by topic" class="hidden lg:block bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div class="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Jump Index (PW-031 to PW-060)</div>
      <div class="grid grid-cols-2 xl:grid-cols-4 gap-4 text-xs">
        <div>
          <a href="#fixtures-and-framework" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">1. Fixtures &amp; POM</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-031" class="underline decoration-slate-300 hover:text-emerald-600">031</a>
            <a href="#q-pw-032" class="underline decoration-slate-300 hover:text-emerald-600">032</a>
            <a href="#q-pw-033" class="underline decoration-slate-300 hover:text-emerald-600">033</a>
            <a href="#q-pw-034" class="underline decoration-slate-300 hover:text-emerald-600">034</a>
            <a href="#q-pw-035" class="underline decoration-slate-300 hover:text-emerald-600">035</a>
            <a href="#q-pw-036" class="underline decoration-slate-300 hover:text-emerald-600">036</a>
            <a href="#q-pw-037" class="underline decoration-slate-300 hover:text-emerald-600">037</a>
            <a href="#q-pw-038" class="underline decoration-slate-300 hover:text-emerald-600">038</a>
          </div>
        </div>
        <div>
          <a href="#auth-storage-state-projects" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">2. Auth &amp; Setup</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-039" class="underline decoration-slate-300 hover:text-emerald-600">039</a>
            <a href="#q-pw-040" class="underline decoration-slate-300 hover:text-emerald-600">040</a>
            <a href="#q-pw-041" class="underline decoration-slate-300 hover:text-emerald-600">041</a>
            <a href="#q-pw-042" class="underline decoration-slate-300 hover:text-emerald-600">042</a>
            <a href="#q-pw-043" class="underline decoration-slate-300 hover:text-emerald-600">043</a>
            <a href="#q-pw-044" class="underline decoration-slate-300 hover:text-emerald-600">044</a>
          </div>
        </div>
        <div>
          <a href="#api-network-clock" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">3. API, Mocking &amp; Clock</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-045" class="underline decoration-slate-300 hover:text-emerald-600">045</a>
            <a href="#q-pw-046" class="underline decoration-slate-300 hover:text-emerald-600">046</a>
            <a href="#q-pw-047" class="underline decoration-slate-300 hover:text-emerald-600">047</a>
            <a href="#q-pw-048" class="underline decoration-slate-300 hover:text-emerald-600">048</a>
            <a href="#q-pw-049" class="underline decoration-slate-300 hover:text-emerald-600">049</a>
            <a href="#q-pw-050" class="underline decoration-slate-300 hover:text-emerald-600">050</a>
            <a href="#q-pw-051" class="underline decoration-slate-300 hover:text-emerald-600">051</a>
            <a href="#q-pw-052" class="underline decoration-slate-300 hover:text-emerald-600">052</a>
            <a href="#q-pw-053" class="underline decoration-slate-300 hover:text-emerald-600">053</a>
          </div>
        </div>
        <div>
          <a href="#frames-shadow-popups-downloads" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">4. Frames, Shadow &amp; Files</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-054" class="underline decoration-slate-300 hover:text-emerald-600">054</a>
            <a href="#q-pw-055" class="underline decoration-slate-300 hover:text-emerald-600">055</a>
            <a href="#q-pw-056" class="underline decoration-slate-300 hover:text-emerald-600">056</a>
            <a href="#q-pw-057" class="underline decoration-slate-300 hover:text-emerald-600">057</a>
            <a href="#q-pw-058" class="underline decoration-slate-300 hover:text-emerald-600">058</a>
            <a href="#q-pw-059" class="underline decoration-slate-300 hover:text-emerald-600">059</a>
            <a href="#q-pw-060" class="underline decoration-slate-300 hover:text-emerald-600">060</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- ========================================================= -->
    <!-- TOPIC 1: FIXTURES & FRAMEWORK ARCHITECTURE                -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="fixtures-and-framework" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Fixtures &amp; Framework Architecture (PW-031–PW-038)
      </h2>

      <!-- PW-031 -->
      <article id="q-pw-031" data-question-id="PW-031" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fixtures</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-031: How do Playwright custom fixtures (<code>test.extend()</code>) work with <code>await use(...)</code>, and why are they preferred over <code>beforeEach</code>/<code>afterEach</code> hooks?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright fixtures are dependency-injected test helpers declared with <code>test.extend()</code>. They execute <strong>lazily</strong>—only when a test destructures that fixture parameter—and encapsulate both setup (before <code>await use(value)</code>) and guaranteed cleanup (after <code>await use(value)</code>) in one self-contained function, whereas <code>beforeEach</code>/<code>afterEach</code> hooks run unconditionally for every test in scope and scatter state across mutable <code>let</code> variables.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Another huge advantage is composability: one fixture can depend cleanly on <code>page</code>, <code>request</code>, or another custom fixture without worrying about hook ordering bugs, and teardown after <code>await use(...)</code> still runs even if assertions inside the test throw.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test as base, expect } from '@playwright/test';

type MyFixtures = {
  seededNotes: string[];
};

const test = base.extend&lt;MyFixtures&gt;({
  seededNotes: async ({ page }, use) =&gt; {
    const notes = ['Draft RFC', 'Review PR'];
    await page.setContent(\`&lt;ul&gt;\${notes.map((n) =&gt; \`&lt;li&gt;\${n}&lt;/li&gt;\`).join('')}&lt;/ul&gt;\`);
    console.log('setup seeded count:', notes.length);
    await use(notes);
    // Cleanup runs automatically even if test fails
    notes.length = 0;
    console.log('teardown cleared count:', notes.length);
  },
});

test('uses custom fixture lazily with clean setup and teardown', async ({ page, seededNotes }) =&gt; {
  await expect(page.getByRole('listitem')).toHaveCount(seededNotes.length);
  console.log('test body saw:', seededNotes.join(', '));
});

// Expected output:
// setup seeded count: 2
// test body saw: Draft RFC, Review PR
// teardown cleared count: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding lazy per-test instantiation, encapsulated setup/teardown via <code>await use(...)</code>, and TypeScript dependency injection across files.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming fixtures execute for every test in a file even when the test only asks for <code>{ page }</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How do you combine multiple independent fixture files cleanly using <code>mergeTests()</code> from <code>@playwright/test</code>?
        </p>
      </article>

      <!-- PW-032 -->
      <article id="q-pw-032" data-question-id="PW-032" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fixtures</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-032: Contrast test-scoped fixtures with worker-scoped fixtures (<code>{ scope: 'worker' }</code>)—when does each run, and what breaks if a worker fixture leaks mutable state?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Test-scoped fixtures run once per test and are destroyed before the next test starts, whereas worker-scoped fixtures initialize <strong>once per Playwright worker OS process</strong> and tear down only when that worker exits (or restarts after a failure). Worker fixtures can only depend on other worker-scoped fixtures like <code>browser</code> and <code>workerInfo</code>—never on test-scoped <code>page</code> or <code>context</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Use worker scope for expensive immutable resources (database pools, test-tenant provisioning keyed by <code>workerInfo.workerIndex</code>, or per-worker mock servers). Never store mutable test arrays or shared user carts directly inside a worker fixture—or Test 2 running on the same worker inherits dirty mutations from Test 1.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test as base, expect } from '@playwright/test';

let bootCount = 0;

const test = base.extend&lt;{ recordPrefix: string }, { tenantNamespace: string }&gt;({
  tenantNamespace: [
    async ({}, use, workerInfo) =&gt; {
      bootCount += 1;
      await use(\`worker-\${workerInfo.workerIndex}-run\`);
    },
    { scope: 'worker' },
  ],
  recordPrefix: async ({ tenantNamespace }, use, testInfo) =&gt; {
    await use(\`\${tenantNamespace}-t\${testInfo.testId.slice(0, 4)}\`);
  },
});

test('first test uses worker fixture', async ({ tenantNamespace }) =&gt; {
  expect(bootCount).toBe(1);
  expect(tenantNamespace).toMatch(/^worker-\\d+-run$/);
  console.log('test 1 boots:', bootCount, 'prefixed:', tenantNamespace.startsWith('worker-'));
});

test('second test reuses same worker fixture instance', async ({ tenantNamespace }) =&gt; {
  expect(bootCount).toBe(1);
  expect(tenantNamespace).toMatch(/^worker-\\d+-run$/);
  console.log('test 2 boots:', bootCount, 'prefixed:', tenantNamespace.startsWith('worker-'));
});

// Expected output:
// test 1 boots: 1 prefixed: true
// test 2 boots: 1 prefixed: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding process lifecycle isolation, forbidden dependency direction (worker cannot depend on test fixtures), and avoiding cross-test state pollution.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Trying to inject <code>{ page }</code> inside a <code>{ scope: 'worker' }</code> fixture setup callback.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When Test 1 fails and Playwright spawns a fresh worker for Test 2, what happens to your worker-scoped fixture?
        </p>
      </article>

      <!-- PW-033 -->
      <article id="q-pw-033" data-question-id="PW-033" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fixtures</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-033: How do <code>{ auto: true }</code> fixtures work, and what are two valid real-world uses?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Marking a fixture tuple with <code>{ auto: true }</code> forces Playwright to run it for every test that imports that extended <code>test</code> object, even when the test signature does not destructure it. Two great real-world uses are attaching automatic uncaught-exception / HTTP 500 listeners to <code>page</code> and seeding universal global telemetry or request correlation headers.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep <code>auto: true</code> fixtures lightweight and universal. Avoid putting heavy login workflows or conditional UI navigation inside an auto fixture when a standard lazy fixture would keep unrelated API or guest tests fast.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test as base, expect } from '@playwright/test';

const test = base.extend&lt;{ runtimeGuard: string[] }&gt;({
  runtimeGuard: [
    async ({ page }, use) =&gt; {
      const pageErrors: string[] = [];
      const onError = (err: Error) =&gt; pageErrors.push(err.message);
      page.on('pageerror', onError);

      await use(pageErrors);

      page.off('pageerror', onError);
      console.log('auto-guard checked errors:', pageErrors.length);
      expect(pageErrors, 'Expected zero uncaught runtime errors').toEqual([]);
    },
    { auto: true },
  ],
});

test('runs runtimeGuard automatically without requesting it', async ({ page }) =&gt; {
  await page.setContent('&lt;button onclick="document.body.dataset.ok = 1"&gt;Run&lt;/button&gt;');
  await page.getByRole('button', { name: 'Run' }).click();
  console.log('body ok:', await page.locator('body').getAttribute('data-ok'));
});

// Expected output:
// body ok: 1
// auto-guard checked errors: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing opt-in lazy fixtures from automatic cross-cutting guards, plus clean listener cleanup in teardown.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Attaching global listeners at module top level outside any fixture lifecycle rather than per test via <code>{ auto: true }</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If a specific negative test intentionally triggers a browser error, how do you allow a test to opt out of your <code>auto: true</code> guard?
        </p>
      </article>

      <!-- PW-034 -->
      <article id="q-pw-034" data-question-id="PW-034" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fixtures</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-034: Trace the exact setup and teardown order when Fixture B depends on Fixture A, and the test defines <code>beforeEach</code> and <code>afterEach</code> hooks.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright initializes test-scoped fixtures topologically before hooks run, executes the test body between <code>beforeEach</code> and <code>afterEach</code>, and then unwinds fixture teardowns in reverse <strong>LIFO</strong> order after <code>afterEach</code> completes. Concretely: <code>Fixture A setup</code> → <code>Fixture B setup</code> → <code>beforeEach</code> → <code>test body</code> → <code>afterEach</code> → <code>Fixture B teardown</code> → <code>Fixture A teardown</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice Playwright instantiates lazy fixtures right before whichever hook or test first requests them: if <code>beforeEach</code> asks for <code>{ fixB }</code>, setup completes before <code>beforeEach</code>; if <code>beforeEach</code> requests no fixtures, <code>beforeEach</code> runs before <code>fixA</code>. Teardown always happens after <code>afterEach</code> so hooks can still inspect fixture state.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test as base, expect } from '@playwright/test';

const trace: string[] = [];

const test = base.extend&lt;{ fixA: string; fixB: string }&gt;({
  fixA: async ({}, use) =&gt; {
    trace.push('fixA:up');
    await use('A');
    trace.push('fixA:down');
    console.log(trace.join(' -&gt; '));
  },
  fixB: async ({ fixA }, use) =&gt; {
    trace.push(\`fixB(\${fixA}):up\`);
    await use('B');
    trace.push('fixB:down');
  },
});

test.beforeEach(async ({ fixB }) =&gt; {
  expect(fixB).toBe('B');
  trace.push('beforeEach');
});
test.afterEach(async () =&gt; trace.push('afterEach'));

test('executes dependency setup FIFO and teardown LIFO around hooks', async ({ fixB }) =&gt; {
  expect(fixB).toBe('B');
  trace.push('test');
});

// Expected output:
// fixA:up -&gt; fixB(A):up -&gt; beforeEach -&gt; test -&gt; afterEach -&gt; fixB:down -&gt; fixA:down</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding Playwright's topological setup and reverse-dependency LIFO teardown across hooks and fixtures.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>afterEach</code> runs <em>after</em> fixture teardowns finish (so DB records deleted in fixtures would be missing in <code>afterEach</code>).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If <code>beforeEach</code> asks for fixture <code>C</code> that the test body did not request, when does <code>C</code> tear down?
        </p>
      </article>

      <!-- PW-035 -->
      <article id="q-pw-035" data-question-id="PW-035" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">pom-architecture</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-035: Compare the Page Object Model (POM) against Playwright custom fixtures—how do you combine both cleanly without deep inheritance?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Keep Page Objects as <strong>lean composition classes</strong> (holding semantic locators and domain actions for one page or widget) and instantiate/inject them through Playwright <code>test.extend()</code> fixtures. That eliminates repetitive <code>new LoginPage(page)</code> boilerplate inside every spec while avoiding rigid 5-level <code>BasePage</code> inheritance trees.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Prefer composing shared UI components (like a <code>NavbarComponent</code> or <code>ToastComponent</code>) as properties on a Page Object rather than inheriting them from a base class. And never wrap Playwright calls in silent <code>try/catch</code> blocks inside a Page Object.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test as base, expect, type Locator, type Page } from '@playwright/test';

class ProfilePage {
  readonly displayNameInput: Locator;
  readonly saveButton: Locator;
  readonly savedBanner: Locator;

  constructor(private readonly page: Page) {
    this.displayNameInput = page.getByLabel('Display Name');
    this.saveButton = page.getByRole('button', { name: 'Save Profile' });
    this.savedBanner = page.getByRole('status');
  }

  async updateName(name: string) {
    await this.displayNameInput.fill(name);
    await this.saveButton.click();
  }
}

const test = base.extend&lt;{ profilePage: ProfilePage }&gt;({
  profilePage: async ({ page }, use) =&gt; {
    await page.setContent(\`
      &lt;label for="dn"&gt;Display Name&lt;/label&gt;&lt;input id="dn" /&gt;
      &lt;button onclick="document.getElementById('msg').textContent = 'Saved: ' + document.getElementById('dn').value"&gt;Save Profile&lt;/button&gt;
      &lt;div id="msg" role="status"&gt;&lt;/div&gt;
    \`);
    await use(new ProfilePage(page));
  },
});

test('injects lean POM via custom fixture', async ({ profilePage }) =&gt; {
  await profilePage.updateName('Asha Rao');
  await expect(profilePage.savedBanner).toHaveText('Saved: Asha Rao');
  console.log('banner:', await profilePage.savedBanner.textContent());
});

// Expected output:
// banner: Saved: Asha Rao</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Favouring composition + fixture dependency injection over Java-style multi-layer <code>BasePage</code> hierarchies.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Building a massive <code>BasePage</code> parent class with generic wrapper methods like <code>clickCss(selector)</code> that hide stack traces.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When is a standalone functional helper simpler and better than creating a full Page Object class?
        </p>
      </article>

      <!-- PW-036 -->
      <article id="q-pw-036" data-question-id="PW-036" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">pom-architecture</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-036: Should assertions live inside Page Object methods or inside test bodies? Explain the trade-off and clean POM boundaries.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Keep business outcome <code>expect(...)</code> assertions in the <strong>test body</strong> so each test clearly documents what behavior it verifies and action helpers can be reused across both happy-path and validation-error specs. Keep Page Object assertions limited to explicit structural/readiness guards named <code>expectReady()</code> or <code>expectLoaded()</code>—and never return raw <code>Promise&lt;boolean&gt;</code> from page methods.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Returning booleans like <code>async isLoggedIn(): Promise&lt;boolean&gt;</code> forfeits Playwright's auto-retrying assertions and degrades error diagnostics into unhelpful <code>Expected: true, Received: false</code> messages.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect, type Locator, type Page } from '@playwright/test';

class LoginPage {
  readonly email: Locator;
  readonly submit: Locator;
  readonly errorAlert: Locator;
  readonly dashboardHeading: Locator;

  constructor(page: Page) {
    this.email = page.getByLabel('Email');
    this.submit = page.getByRole('button', { name: 'Sign In' });
    this.errorAlert = page.getByRole('alert');
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
  }

  async expectReady() {
    await expect(this.email).toBeVisible();
  }

  // Action only — usable for both valid and invalid submissions
  async submitEmail(value: string) {
    await this.email.fill(value);
    await this.submit.click();
  }
}

test('keeps test assertions visible while reusing action method', async ({ page }) =&gt; {
  await page.setContent(\`
    &lt;label for="em"&gt;Email&lt;/label&gt;&lt;input id="em" /&gt;
    &lt;button id="go"&gt;Sign In&lt;/button&gt;
    &lt;div id="out"&gt;&lt;/div&gt;
    &lt;script&gt;
      document.getElementById('go').onclick = () =&gt; {
        const val = document.getElementById('em').value;
        document.getElementById('out').innerHTML = val.includes('@')
          ? '&lt;h1&gt;Dashboard&lt;/h1&gt;'
          : '&lt;p role="alert"&gt;Invalid email&lt;/p&gt;';
      };
    &lt;/script&gt;
  \`);

  const login = new LoginPage(page);
  await login.expectReady();

  await login.submitEmail('bad-input');
  await expect(login.errorAlert).toHaveText('Invalid email');

  await login.submitEmail('dev@outlinedev.com');
  await expect(login.dashboardHeading).toBeVisible();
  console.log('logged in heading:', await login.dashboardHeading.textContent());
});

// Expected output:
// logged in heading: Dashboard</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preserving test readability, reusing Page Object actions across positive/negative tests, and exposing Locators cleanly rather than returning booleans.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>isErrorVisible(): Promise&lt;boolean&gt;</code> in a Page Object and asserting <code>expect(await pom.isErrorVisible()).toBe(true)</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When is placing a multi-step assertion inside a helper method (like <code>expectRowCreated(name)</code>) appropriate?
        </p>
      </article>

      <!-- PW-037 -->
      <article id="q-pw-037" data-question-id="PW-037" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fixtures</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-037: How do custom <code>expect.extend(...)</code> matchers and <code>test.step()</code> improve failure diagnostics and HTML reports?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>await test.step('Label', async () =&gt; ...)</code> groups related Playwright actions into named collapsible blocks inside the HTML report and Trace Viewer timeline with individual step timings. Combining that with <code>expect.extend(...)</code> turns domain invariants (such as currency/status badge checks) into reusable assertions that support web-first auto-retrying when delegating to Playwright's <code>toHaveAttribute</code> or <code>expect(...).toPass()</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always pass <code>{ box: true }</code> when calling helper methods inside custom assertions or POM methods if you want stack traces in reports to point cleanly to the test line instead of internal helper lines.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect as baseExpect, type Locator } from '@playwright/test';

const expect = baseExpect.extend({
  async toBePublishedBadge(locator: Locator) {
    let pass = false;
    try {
      await baseExpect(locator).toHaveAttribute('data-state', 'published');
      pass = true;
    } catch {
      pass = false;
    }
    return {
      pass,
      message: () =&gt; (pass ? 'Expected badge not to be published' : 'Expected data-state="published"'),
    };
  },
});

test('groups workflow in test.step and runs custom matcher', async ({ page }) =&gt; {
  await page.setContent('&lt;span id="st" data-state="published"&gt;Live&lt;/span&gt;');

  await test.step('Verify release badge state', async () =&gt; {
    await expect(page.locator('#st')).toBePublishedBadge();
  });

  console.log('step and custom matcher passed:', await page.locator('#st').textContent());
});

// Expected output:
// step and custom matcher passed: Live</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Structured reporting diagnostics with <code>test.step()</code> and keeping retrying semantics alive inside custom <code>expect.extend</code> matchers.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Printing <code>console.log('Step 1...')</code> everywhere or doing one-shot synchronous <code>getAttribute</code> reads inside <code>expect.extend</code> without retrying.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does <code>{ box: true }</code> on <code>test.step('...', async () =&gt; ..., { box: true })</code> change error stack frames?
        </p>
      </article>

      <!-- PW-038 -->
      <article id="q-pw-038" data-question-id="PW-038" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fixtures</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-038: How can you configure Playwright option fixtures (<code>{ option: true }</code> + <code>test.use(...)</code>) without duplicating test files per role or locale?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Declare a parameterized option fixture using <code>[defaultValue, { option: true }]</code> inside <code>test.extend()</code>, and let downstream fixtures read that option when building pages or user sessions. Callers can then override the option cleanly per file, per <code>test.describe</code> block via <code>test.use({ role: 'admin' })</code>, or per project in <code>playwright.config.ts</code> without copy-pasting spec suites.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          When an option is referenced by another fixture (such as an authenticated <code>roleSession</code> fixture), overriding the option automatically changes the injected session across every test inside that block.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test as base, expect } from '@playwright/test';

const test = base.extend&lt;{ role: 'viewer' | 'admin'; permissionsBanner: string }&gt;({
  role: ['viewer', { option: true }],
  permissionsBanner: async ({ page, role }, use) =&gt; {
    const canDelete = role === 'admin';
    await page.setContent(\`&lt;span id="role"&gt;\${role}&lt;/span&gt;&lt;span id="del"&gt;\${canDelete}&lt;/span&gt;\`);
    await use(\`\${role}:\${canDelete}\`);
  },
});

test('uses default viewer option', async ({ page, permissionsBanner }) =&gt; {
  await expect(page.locator('#del')).toHaveText('false');
  console.log('default:', permissionsBanner);
});

test.describe('admin overrides', () =&gt; {
  test.use({ role: 'admin' });

  test('overrides role option for describe block', async ({ page, permissionsBanner }) =&gt; {
    await expect(page.locator('#del')).toHaveText('true');
    console.log('override:', permissionsBanner);
  });
});

// Expected output:
// default: viewer:false
// override: admin:true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Parameterizing suites cleanly across Playwright projects and describe blocks via typed option fixtures.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Duplicating entire spec files into <code>admin-dashboard.spec.ts</code> and <code>viewer-dashboard.spec.ts</code> with identical flows.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Can a test override an option fixture scoped inside a project's <code>use</code> block? (Yes—<code>test.use</code> overrides project-level defaults for that file or <code>describe</code> scope.)
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 2: AUTH, STORAGESTATE & PROJECT DEPENDENCIES        -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="auth-storage-state-projects" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. Auth, <code>storageState</code> &amp; Project Dependencies (PW-039–PW-044)
      </h2>

      <!-- PW-039 -->
      <article id="q-pw-039" data-question-id="PW-039" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auth-state</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-039: How does <code>storageState</code> let you skip logging in through the UI before every test, and what browser state does it capture vs omit?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>storageState</code> serializes a <code>BrowserContext</code>'s cookies and per-origin <code>localStorage</code> entries into a reusable object or JSON file so subsequent tests launch directly into an authenticated session. By default it captures <strong>cookies + <code>localStorage</code></strong>, can opt into IndexedDB with <code>{ indexedDB: true }</code>, and omits <strong><code>sessionStorage</code></strong> and in-memory JavaScript state (such as React/Redux variables or short-lived memory-only access tokens).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          If your app stores auth flags or CSRF tokens inside <code>sessionStorage</code> (commonly used by MSAL or per-tab wizards), copy those keys during login setup and inject them with <code>context.addInitScript(...)</code> or trigger a silent refresh cookie exchange instead of expecting <code>storageState</code> JSON to restore them.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> <code>storageState({ indexedDB: true })</code> added in Playwright <code>1.51</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-151</code>); <code>browserContext.setStorageState()</code> added in Playwright <code>1.65</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-165</code>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('storageState preserves cookies and localStorage but omits sessionStorage', async ({ browser }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'text/html');
    res.end('&lt;h1&gt;App Origin&lt;/h1&gt;');
  });
  await new Promise&lt;void&gt;((resolve) =&gt; server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as { port: number };
  const origin = \`http://127.0.0.1:\${port}\`;

  const loginCtx = await browser.newContext();
  const page = await loginCtx.newPage();
  await page.goto(origin);
  await page.evaluate(() =&gt; {
    document.cookie = 'sid=tok_abc; Path=/';
    localStorage.setItem('theme', 'dark');
    sessionStorage.setItem('ephemeralTab', 'only-tab-1');
  });
  const savedState = await loginCtx.storageState();
  await loginCtx.close();

  const testCtx = await browser.newContext({ storageState: savedState });
  try {
    const p2 = await testCtx.newPage();
    await p2.goto(origin);
    const restored = await p2.evaluate(() =&gt; ({
      cookie: document.cookie,
      ls: localStorage.getItem('theme'),
      ss: sessionStorage.getItem('ephemeralTab'),
    }));
    expect(restored.ls).toBe('dark');
    expect(restored.ss).toBeNull();
    console.log(\`cookie:\${restored.cookie} ls:\${restored.ls} ss:\${restored.ss}\`);
  } finally {
    await testCtx.close();
    await new Promise&lt;void&gt;((resolve) =&gt; server.close(() =&gt; resolve()));
  }
});

// Expected output:
// cookie:sid=tok_abc ls:dark ss:null</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact boundaries of what <code>storageState</code> restores (cookies, <code>localStorage</code>, optional IndexedDB) vs omits (<code>sessionStorage</code>, JS heap state).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>storageState</code> snapshots <code>sessionStorage</code> tokens and Redux in-memory state automatically.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When would you call <code>await context.setStorageState(state)</code> mid-test instead of creating a brand-new context?
        </p>
      </article>

      <!-- PW-040 -->
      <article id="q-pw-040" data-question-id="PW-040" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auth-state</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-040: Compare Playwright setup projects (<code>dependencies</code> + <code>teardown</code>) against legacy <code>globalSetup</code>—why are setup projects preferred?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Setup projects run regular <code>*.setup.ts</code> specs declared via <code>projects</code> + <code>dependencies</code> (with optional matching <code>teardown</code> projects), whereas <code>globalSetup</code> is a raw Node script executed outside Playwright's test runner. Setup projects automatically appear in the HTML report, record full Trace Viewer artifacts and screenshots if authentication fails, and inject native <code>{ page, request }</code> fixtures.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          With <code>teardown</code> configured on the setup project, Playwright guarantees your cleanup project executes after all dependent test projects finish—even when dependent tests fail—and also skips running setup unnecessarily if CLI filters exclude all dependent specs.
        </p>
        <pre data-run="no-run" data-skip-reason="Multi-project playwright.config.ts setup/teardown showcase requiring separate auth.setup.ts / auth.teardown.ts files" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'setup-db-and-auth',
      testMatch: /auth\.setup\.ts/,
      teardown: 'cleanup-db',
    },
    {
      name: 'cleanup-db',
      testMatch: /auth\.teardown\.ts/,
    },
    {
      name: 'chromium',
      dependencies: ['setup-db-and-auth'],
      use: {
        storageState: 'playwright/.auth/user.json',
      },
    },
  ],
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing setup projects gain Trace Viewer, HTML report entries, fixtures, and paired teardown, unlike bare <code>globalSetup</code> functions.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying <code>globalSetup</code> automatically produces Playwright trace ZIPs and HTML report steps when staging login fails.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What should you add to <code>.gitignore</code> immediately when saving <code>playwright/.auth/user.json</code> during local runs?
        </p>
      </article>

      <!-- PW-041 -->
      <article id="q-pw-041" data-question-id="PW-041" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auth-state</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-041: How do you test multiple user roles in parallel without workers invalidating each other's shared refresh token?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Provision one dedicated account (or per-worker session) per parallel worker keyed by <code>workerInfo.parallelIndex</code> inside a worker-scoped fixture, instead of sharing one static <code>auth.json</code> file across 8 concurrent workers. That way, when Worker 0 rotates a refresh token or logs out cleanly, Workers 1–7 stay completely unaffected.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Pair that with an authenticated role fixture (optionally controlled by an option fixture like <code>role: 'admin' | 'editor'</code>) and ensure <code>signOut</code> specs explicitly test inside an unshared per-test credential or isolated context.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test as base, expect } from '@playwright/test';

const POOL = ['qa-w0@outlinedev.com', 'qa-w1@outlinedev.com'];

const test = base.extend&lt;{}, { workerToken: string }&gt;({
  workerToken: [
    async ({ playwright }, use, workerInfo) =&gt; {
      // Simulate backend rotating session tokens per account
      const activeTokens = new Map&lt;string, string&gt;();
      const srv = http.createServer((req, res) =&gt; {
        const user = req.headers['x-user'] as string;
        if (req.url === '/login') {
          const tok = \`tok-\${user}-v\${activeTokens.size + 1}\`;
          activeTokens.set(user, tok);
          res.end(tok);
          return;
        }
        res.statusCode = req.headers.authorization === activeTokens.get(user) ? 200 : 401;
        res.end(res.statusCode === 200 ? 'ok' : 'revoked');
      });
      await new Promise&lt;void&gt;((r) =&gt; srv.listen(0, '127.0.0.1', r));
      const { port } = srv.address() as { port: number };

      const account = POOL[workerInfo.parallelIndex % POOL.length];
      const api = await playwright.request.newContext({ baseURL: \`http://127.0.0.1:\${port}\` });
      const token = await (await api.post('/login', { headers: { 'x-user': account } })).text();

      await use(\`\${account}|\${token}|http://127.0.0.1:\${port}\`);
      await api.dispose();
      await new Promise&lt;void&gt;((r) =&gt; srv.close(() =&gt; r()));
    },
    { scope: 'worker' },
  ],
});

test('worker binds to isolated parallelIndex account without token collision', async ({ request, workerToken }) =&gt; {
  const [account, token, url] = workerToken.split('|');
  const res = await request.get(\`\${url}/me\`, {
    headers: { 'x-user': account, authorization: token },
  });
  expect(res.status()).toBe(200);
  console.log('isolated worker account:', account, 'status:', res.status());
});

// Expected output:
// isolated worker account: qa-w0@outlinedev.com status: 200</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preventing parallel flakiness when backend auth revokes older refresh tokens or single-session cookies on concurrent logins.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Sharing one user credential across 8 workers and assuming cookies/tokens never collide under concurrency.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What is the difference between <code>workerInfo.workerIndex</code> and <code>workerInfo.parallelIndex</code>?
        </p>
      </article>

      <!-- PW-042 -->
      <article id="q-pw-042" data-question-id="PW-042" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">auth-state</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-042: How can you authenticate via HTTP POST using the <code>request</code> fixture and extract <code>storageState</code> without rendering a login UI?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Keep one dedicated UI spec to test your actual login form, and let every other suite authenticate via <code>await request.post('/api/login', { data: ... })</code> followed by <code>await request.storageState()</code>. Calling the HTTP endpoint directly turns a 5-second multi-render form flow into a ~10ms API call while capturing valid <code>Set-Cookie</code> headers straight into browser context state.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice you should also verify <code>expect(res.ok()).toBeTruthy()</code> before calling <code>storageState()</code> so bad credentials fail immediately at login rather than confusingly inside downstream dashboard specs.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('authenticates via API request fixture and opens authenticated page', async ({ browser, playwright }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    if (req.method === 'POST' &amp;&amp; req.url === '/api/login') {
      res.setHeader('Set-Cookie', 'session=user_99; HttpOnly; Path=/');
      res.end('ok');
      return;
    }
    const authed = (req.headers.cookie || '').includes('session=user_99');
    res.setHeader('Content-Type', 'text/html');
    res.end(authed ? '&lt;h1&gt;Welcome user_99&lt;/h1&gt;' : '&lt;h1&gt;Login Required&lt;/h1&gt;');
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };
  const baseURL = \`http://127.0.0.1:\${port}\`;

  const api = await playwright.request.newContext({ baseURL });
  const loginRes = await api.post('/api/login', { data: { user: 'qa' } });
  expect(loginRes.ok()).toBeTruthy();
  const state = await api.storageState();
  await api.dispose();

  const ctx = await browser.newContext({ storageState: state });
  try {
    const page = await ctx.newPage();
    await page.goto(\`\${baseURL}/dashboard\`);
    await expect(page.getByRole('heading', { name: 'Welcome user_99' })).toBeVisible();
    console.log('authed heading:', await page.getByRole('heading').textContent());
  } finally {
    await ctx.close();
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// authed heading: Welcome user_99</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Shifting repetitive UI login setup to programmatic API authentication while preserving real end-to-end coverage on one UI login spec.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Filling the login UI inside <code>beforeEach</code> across 300 tests, adding minutes of pointless flakiness and CPU cost.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How would you adapt this helper if the backend returns a JWT in JSON instead of a <code>Set-Cookie</code> header?
        </p>
      </article>

      <!-- PW-043 -->
      <article id="q-pw-043" data-question-id="PW-043" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">configuration</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-043: How do you structure multi-environment Playwright configuration (switching <code>baseURL</code>, credentials, and projects cleanly)?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Centralize environment selection inside a single <code>playwright.config.ts</code> using an environment flag (such as <code>TEST_ENV=staging</code>) or a matching <code>.env.&lt;target&gt;</code> file, mapping it cleanly to <code>use.baseURL</code> and project metadata. Test files always navigate with relative paths like <code>page.goto('/orders')</code>—never hardcoded hostnames—and guest specs reset auth explicitly via <code>test.use({ storageState: { cookies: [], origins: [] } })</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Only enable <code>webServer</code> conditionally when targeting local dev/preview (not when executing against deployed staging/QA URLs), and read CI secrets strictly from encrypted CI runner environment variables rather than committed <code>.env</code> files.
        </p>
        <pre data-run="no-run" data-skip-reason="Multi-environment playwright.config.ts configuration referencing process.env.TEST_ENV and dotenv" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">// playwright.config.ts
import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

const envName = process.env.TEST_ENV || 'local';
dotenv.config({ path: \`.env.\${envName}\`, quiet: true });

const URLS: Record&lt;string, string&gt; = {
  local: 'http://127.0.0.1:3000',
  staging: process.env.STAGING_URL || 'https://staging.example.test',
};

export default defineConfig({
  use: {
    baseURL: URLS[envName] || URLS.local,
  },
  webServer:
    envName === 'local'
      ? { command: 'npm run start', url: URLS.local, reuseExistingServer: !process.env.CI }
      : undefined,
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            One maintainable config driven by environment variables, relative navigation URLs, conditional <code>webServer</code>, and secret hygiene.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Maintaining forked config copies (<code>playwright.staging.config.ts</code>) or committing staging API tokens inside repo config files.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does a public unauthenticated test opt out when the project defaults to an authenticated <code>storageState</code>?
        </p>
      </article>

      <!-- PW-044 -->
      <article id="q-pw-044" data-question-id="PW-044" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">isolation</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-044: How do <code>test.describe</code>, <code>beforeEach</code>/<code>afterEach</code>, and annotations (<code>skip</code>, <code>fixme</code>, <code>slow</code>, <code>fail</code>) organize lifecycle and conditional runs?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>test.describe</code> scopes hooks (<code>beforeEach</code>/<code>afterEach</code>) and <code>test.use(...)</code> overrides (such as resetting cookies with <code>{ cookies: [], origins: [] }</code>) to a logical feature group. Playwright's built-in annotations control conditional execution precisely: <code>test.skip</code> skips an inapplicable environment, <code>test.fixme</code> temporarily disables a known broken test, <code>test.slow()</code> triples the test timeout, and <code>test.fail()</code> asserts a test currently fails and alerts CI as soon as a bug fix makes it pass unexpectedly.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Avoid leaving unconditional <code>test.skip()</code> calls around broken tests for months—prefer <code>test.fixme(condition, 'BUG-142')</code> or <code>test.fail()</code> with an issue ID so broken features remain tracked and auditable.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test.describe('guest checkout flow', () =&gt; {
  // Explicitly clear any project-level storageState for guest tests
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) =&gt; {
    await page.setContent('&lt;h1&gt;Guest Cart&lt;/h1&gt;&lt;span id="cookies"&gt;&lt;/span&gt;');
  });

  test('runs with empty state and supports slow() + annotations', async ({ page, context }, testInfo) =&gt; {
    test.slow(); // triples timeout for heavy PDF/export steps
    testInfo.annotations.push({ type: 'issue', description: 'CHK-204' });

    const cookies = await context.cookies();
    expect(cookies).toHaveLength(0);
    await expect(page.getByRole('heading', { name: 'Guest Cart' })).toBeVisible();
    const issueTag = testInfo.annotations.find((a) =&gt; a.type === 'issue')?.description;
    console.log('guest cookies:', cookies.length, 'annotation:', issueTag);
  });
});

// Expected output:
// guest cookies: 0 annotation: CHK-204</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing <code>fixme</code> vs <code>fail</code> vs <code>skip</code> vs <code>slow</code>, and resetting auth state inside unauthenticated <code>describe</code> scopes.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Using <code>beforeAll</code> hooks to navigate a shared <code>page</code> instance or burying flaky failures silently behind <code>test.skip()</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens in the report if a test marked with <code>test.fail()</code> suddenly passes after someone fixes the underlying bug?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 3: API TESTING, NETWORK INTERCEPTION & CLOCK        -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="api-network-clock" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. API Testing, Network Interception &amp; Clock Control (PW-045–PW-053)
      </h2>

      <!-- PW-045 -->
      <article id="q-pw-045" data-question-id="PW-045" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">api-testing</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-045: How do you use Playwright's <code>request</code> fixture (<code>APIRequestContext</code>) for API testing, and how does it differ from running <code>fetch()</code> inside <code>page.evaluate()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright's <code>request</code> fixture executes HTTP calls directly from Node.js without booting or driving a browser DOM tab, meaning it runs in milliseconds and bypasses browser CORS restrictions. By contrast, <code>page.evaluate(() =&gt; fetch(...))</code> runs inside a browser page's origin sandbox, enforces preflight CORS checks, and fails if the tab has not navigated yet or triggers a redirect mid-call.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Even better: <code>page.request</code> and the test <code>{ request }</code> fixture automatically attach to the same <code>BrowserContext</code> cookie jar, giving you direct API seeding/cleanup alongside browser UI assertions without extra HTTP clients.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('request runs from Node bypassing browser CORS unlike page.evaluate fetch', async ({ page, request }) =&gt; {
  const apiServer = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ service: 'orders', status: 'healthy' }));
  });
  await new Promise&lt;void&gt;((r) =&gt; apiServer.listen(0, '127.0.0.1', r));
  const { port } = apiServer.address() as { port: number };
  const apiUrl = \`http://127.0.0.1:\${port}/health\`;

  try {
    // 1. Node-side APIRequestContext succeeds regardless of page origin/CORS headers
    const apiRes = await request.get(apiUrl);
    expect(apiRes.status()).toBe(200);
    const body = await apiRes.json();

    // 2. Cross-origin fetch from inside page DOM fails without Access-Control-Allow-Origin
    await page.setContent('&lt;p&gt;origin-a&lt;/p&gt;');
    const corsBlocked = await page.evaluate(async (target) =&gt; {
      try {
        await fetch(target);
        return false;
      } catch {
        return true;
      }
    }, apiUrl);

    console.log('request status:', apiRes.status(), 'body:', body.status, 'page cors blocked:', corsBlocked);
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; apiServer.close(() =&gt; r()));
  }
});

// Expected output:
// request status: 200 body: healthy page cors blocked: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding Node-side <code>APIRequestContext</code> execution speed, CORS bypass, and cookie sharing vs browser-sandboxed <code>fetch()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Loading <code>about:blank</code> in a page and calling <code>page.evaluate(() =&gt; fetch(...))</code> just to test a backend endpoint.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens if a route handler intercepts <code>**/api/*</code> via <code>page.route()</code>—does calling <code>await request.get('/api/users')</code> hit your browser mock or the real network? (Real network, because <code>APIRequestContext</code> bypasses page route mocks.)
        </p>
      </article>

      <!-- PW-046 -->
      <article id="q-pw-046" data-question-id="PW-046" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">api-testing</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-046: Demonstrate sharing authentication cookies created via <code>page.request</code> directly into <code>page.goto()</code> in a single test.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>page.request</code> is a direct handle to the active <code>BrowserContext</code>'s <code>APIRequestContext</code>, so any <code>Set-Cookie</code> header returned by <code>page.request.post('/api/session')</code> is written immediately into the browser context's cookie store. Subsequent <code>page.goto()</code> navigations inside that context automatically send those cookies (including <code>HttpOnly</code> session cookies) without manually parsing headers or calling <code>context.addCookies()</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The inverse works too: after logging in or clicking through a checkout flow in the browser, calling <code>await page.request.get('/api/orders')</code> automatically carries the browser's live authenticated session cookie so you can assert backend JSON directly.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('page.request shares HttpOnly cookies seamlessly with page.goto', async ({ page }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    if (req.method === 'POST' &amp;&amp; req.url === '/api/session') {
      res.setHeader('Set-Cookie', 'auth=valid_jwt; HttpOnly; Path=/');
      res.end('signed-in');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    const isAuthed = (req.headers.cookie || '').includes('auth=valid_jwt');
    res.end(isAuthed ? '&lt;h1&gt;Private Workspace&lt;/h1&gt;' : '&lt;h1&gt;401 Guest&lt;/h1&gt;');
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };
  const base = \`http://127.0.0.1:\${port}\`;

  try {
    const res = await page.request.post(\`\${base}/api/session\`);
    expect(res.ok()).toBeTruthy();

    // No context.addCookies() needed — cookie jar is already shared
    await page.goto(\`\${base}/workspace\`);
    await expect(page.getByRole('heading', { name: 'Private Workspace' })).toBeVisible();
    console.log('page loaded:', await page.getByRole('heading').textContent());
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// page loaded: Private Workspace</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>page.request</code> and <code>{ request }</code> share the <code>BrowserContext</code> cookie jar cleanly across HTTP and UI layers.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing custom regex parsers to pull <code>set-cookie</code> strings out of <code>res.headers()</code> before calling <code>context.addCookies()</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does cookie sharing behave differently if you call <code>playwright.request.newContext()</code> instead of using <code>page.request</code>?
        </p>
      </article>

      <!-- PW-047 -->
      <article id="q-pw-047" data-question-id="PW-047" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">network-mocking</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-047: Explain <code>page.route()</code> actions (<code>fulfill</code>, <code>continue</code>, <code>abort</code>, <code>fetch</code>) and show how to patch a real JSON response safely before the UI sees it.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Inside a <code>page.route(url, handler)</code> callback, <code>route.fulfill()</code> returns a synthetic response directly without hitting the server, <code>route.continue()</code> forwards the (optionally modified) request to the server, <code>route.abort()</code> blocks the request (handy for third-party trackers or error states), and <code>await route.fetch()</code> executes the real backend call so you can parse and patch JSON fields cleanly with <code>route.fulfill({ response, json })</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Modifying a real server payload via <code>route.fetch()</code> + <code>route.fulfill({ response, json })</code> preserves original HTTP status codes and response headers while letting you inject edge-case states (like a <code>VIP</code> flag or empty list) without faking an entire API schema from scratch.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('route.fetch patches live backend JSON and route.abort blocks assets', async ({ page }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    if (req.url === '/api/account') {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ user: 'Neha', features: ['Search'] }));
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;div id="features"&gt;&lt;/div&gt;
      &lt;script&gt;
        fetch('/api/account').then((r) =&gt; r.json()).then((d) =&gt; {
          document.getElementById('features').textContent = d.user + ': ' + d.features.join(', ');
        });
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };

  try {
    await page.route('**/*.woff2', (route) =&gt; route.abort());
    await page.route('**/api/account', async (route) =&gt; {
      const response = await route.fetch();
      const json = await response.json();
      json.features.push('ExportCSV');
      await route.fulfill({ response, json });
    });

    await page.goto(\`http://127.0.0.1:\${port}\`);
    await expect(page.locator('#features')).toHaveText('Neha: Search, ExportCSV');
    console.log('patched ui:', await page.locator('#features').textContent());
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// patched ui: Neha: Search, ExportCSV</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing all 4 route actions and using <code>route.fetch()</code> + <code>route.fulfill({ response, json })</code> to override fields safely without hanging routes.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Leaving a matched route handler without calling any action (<code>fulfill</code>/<code>continue</code>/<code>abort</code>/<code>fallback</code>), hanging the request until test timeout.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When do you use <code>page.unrouteAll({ behavior: 'wait' })</code> during test teardown?
        </p>
      </article>

      <!-- PW-048 -->
      <article id="q-pw-048" data-question-id="PW-048" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">network-mocking</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-048: Why must <code>const resPromise = page.waitForResponse(...)</code> be registered <em>before</em> <code>await button.click()</code> (and never awaited before the click)?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> On localhost or fast mocked routes, the network response often finishes <em>before</em> <code>await button.click()</code> returns—so registering <code>waitForResponse()</code> after the click misses the event and times out. Conversely, writing <code>await page.waitForResponse(...)</code> before clicking deadlocks because the button that triggers the request has not been clicked yet. Create the promise first, run the click, then await the response promise (or wrap both in <code>Promise.all</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice the predicate callback in <code>page.waitForResponse((res) =&gt; res.url().includes('/api/save') &amp;&amp; res.request().method() === 'POST')</code> keeps you from accidentally matching an unrelated pre-fetch GET request to the same path.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('registers waitForResponse before click without racing or deadlocking', async ({ page }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    if (req.method === 'POST' &amp;&amp; req.url === '/api/save') {
      res.setHeader('Content-Type', 'application/json');
      res.statusCode = 201;
      res.end(JSON.stringify({ id: 42 }));
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;button id="save"&gt;Save&lt;/button&gt;&lt;span id="msg"&gt;&lt;/span&gt;
      &lt;script&gt;
        document.getElementById('save').onclick = async () =&gt; {
          const r = await fetch('/api/save', { method: 'POST' });
          const d = await r.json();
          document.getElementById('msg').textContent = 'Created #' + d.id;
        };
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };

  try {
    await page.goto(\`http://127.0.0.1:\${port}\`);

    const responsePromise = page.waitForResponse(
      (res) =&gt; res.url().endsWith('/api/save') &amp;&amp; res.request().method() === 'POST'
    );
    await page.getByRole('button', { name: 'Save' }).click();
    const res = await responsePromise;

    expect(res.status()).toBe(201);
    await expect(page.locator('#msg')).toHaveText('Created #42');
    console.log('captured status:', res.status(), 'msg:', await page.locator('#msg').textContent());
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// captured status: 201 msg: Created #42</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preventing async event race conditions while avoiding the deadlock of awaiting a network listener before the triggering action runs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>await button.click(); await page.waitForResponse('/api/save');</code> and flaking whenever the local response arrives before line 2 runs.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Between <code>Promise.all([page.waitForResponse(...), button.click()])</code> and saving <code>const p = page.waitForResponse(...)</code> before <code>await button.click()</code>, how does error reporting behave if <code>click()</code> fails immediately?
        </p>
      </article>

      <!-- PW-049 -->
      <article id="q-pw-049" data-question-id="PW-049" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">network-mocking</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-049: When multiple <code>page.route()</code> and <code>context.route()</code> handlers match the same URL, in what order do they run, and how does <code>route.fallback()</code> interact with them?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright evaluates matching route handlers in <strong>reverse registration order (LIFO)</strong>—the most recently registered matching handler runs first, and <code>page.route()</code> overrides earlier <code>context.route()</code> handlers. Calling <code>await route.fallback(...)</code> delegates the (optionally modified) request to the next lower matching route handler, whereas <code>route.continue(...)</code> bypasses all remaining mock handlers and sends the request straight to the real network.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Using <code>route.fallback()</code> is the standard way to layer a global baseline auth-header injector in a fixture while letting individual tests override or assert specific API endpoints without wiping out the shared headers.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('LIFO route evaluation with route.fallback chaining', async ({ page, context }) =&gt; {
  const order: string[] = [];
  const server = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'text/html');
    res.end('&lt;div id="out"&gt;&lt;/div&gt;&lt;script&gt;fetch("/api/items").then(r=&gt;r.text()).then(t=&gt;{document.getElementById("out").textContent=t})&lt;/script&gt;');
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };

  try {
    // Handler 1 (context-level base mock)
    await context.route('**/api/items', async (route) =&gt; {
      order.push('1:context-base');
      const hdr = route.request().headers()['x-trace'] || 'none';
      await route.fulfill({ body: \`items-with-\${hdr}\` });
    });

    // Handler 2 (later page-level modifier runs FIRST via LIFO and passes down with fallback)
    await page.route('**/api/items', async (route) =&gt; {
      order.push('2:page-header');
      await route.fallback({ headers: { ...route.request().headers(), 'x-trace': 'pw-99' } });
    });

    await page.goto(\`http://127.0.0.1:\${port}\`);
    await expect(page.locator('#out')).toHaveText('items-with-pw-99');
    console.log('order:', order.join(' -&gt; '), 'text:', await page.locator('#out').textContent());
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// order: 2:page-header -&gt; 1:context-base text: items-with-pw-99</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact LIFO execution precedence and knowing the critical difference between <code>route.fallback()</code> and <code>route.continue()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>route.continue()</code> expecting an earlier registered mock handler to catch it, or assuming FIFO handler execution.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If an outer handler registers <code>{ times: 1 }</code>, what happens on the second matching fetch?
        </p>
      </article>

      <!-- PW-050 -->
      <article id="q-pw-050" data-question-id="PW-050" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">network-mocking</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-050: How does HAR recording and playback (<code>page.routeFromHAR</code>) speed up frontend tests, and what breaks when query params or POST bodies vary?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>page.routeFromHAR(harPath, { update: true })</code> records real HTTP traffic into a standardized JSON <code>.har</code> archive once; re-running with <code>update: false</code> replays saved responses offline cleanly without needing a live backend. However, HAR matching checks exact URL, query string, HTTP method, and POST payload—so volatile timestamps, correlation IDs, or dynamic GraphQL variables miss the match unless scoped with a <code>url</code> filter and <code>notFound: 'fallback'</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Filter recordings strictly using <code>url: '**/api/**'</code> so static JS bundles or analytics don't bloat the HAR file, and scrub session secrets/cookies before committing HAR fixtures to Git.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { test, expect } from '@playwright/test';

test('routeFromHAR replays recorded API response and supports notFound fallback', async ({ browser }) =&gt; {
  let apiHits = 0;
  const server = http.createServer((req, res) =&gt; {
    if (req.url === '/api/catalog') {
      apiHits += 1;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ source: 'live-server', count: 3 }));
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end('&lt;div id="cat"&gt;&lt;/div&gt;&lt;script&gt;fetch("/api/catalog").then(r=&gt;r.json()).then(d=&gt;{document.getElementById("cat").textContent=d.source+":"+d.count})&lt;/script&gt;');
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-har-'));
  const harPath = path.join(tmpDir, 'catalog.har');

  try {
    // Pass 1: record /api/** and close context so Playwright writes catalog.har to disk
    const recCtx = await browser.newContext();
    const recPage = await recCtx.newPage();
    await recPage.routeFromHAR(harPath, { url: '**/api/**', update: true });
    await recPage.goto(\`http://127.0.0.1:\${port}\`);
    await expect(recPage.locator('#cat')).toHaveText('live-server:3');
    await recCtx.close();

    // Pass 2: replay strictly from HAR (hits server 0 extra times for /api/catalog)
    const playCtx = await browser.newContext();
    const playPage = await playCtx.newPage();
    await playPage.routeFromHAR(harPath, { url: '**/api/**', notFound: 'fallback' });
    await playPage.goto(\`http://127.0.0.1:\${port}\`);
    await expect(playPage.locator('#cat')).toHaveText('live-server:3');
    const finalText = await playPage.locator('#cat').textContent();
    await playCtx.close();

    console.log('server api hits across 2 loads:', apiHits, 'text:', finalText);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// server api hits across 2 loads: 1 text: live-server:3</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding scoped HAR recording (<code>url</code> filter), strict payload matching pitfalls, and safe fallback vs <code>abort</code> modes.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Recording every asset into HAR without <code>url</code> filtering and committing raw auth cookies or unstable timestamps to source control.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When would you rewrite a HAR entry inside a lightweight custom <code>page.route()</code> instead of keeping raw HAR playback?
        </p>
      </article>

      <!-- PW-051 -->
      <article id="q-pw-051" data-question-id="PW-051" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">clock-determinism</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-051: How does <code>page.clock</code> (<code>install</code>, <code>fastForward</code>, <code>runFor</code>, <code>pauseAt</code>) replace flaky sleeps when testing countdowns, expiry, or debounces?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>await page.clock.install(...)</code> replaces the page's built-in <code>Date</code>, <code>setTimeout</code>, <code>setInterval</code>, <code>performance.now</code>, and <code>requestAnimationFrame</code> with a deterministic virtual clock controlled by your test. Calling <code>page.clock.runFor(ms)</code> fires every scheduled interval tick in sequence, whereas <code>fastForward(ms)</code> jumps <code>Date.now()</code> forward cleanly—letting a 15-minute session timeout execute in under 10 milliseconds.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Remember to install <code>page.clock.install()</code> <em>before</em> your page code registers timers or renders initial timestamps, or pause at a known instant via <code>pauseAt(...)</code> so your initial DOM assertion never races past a fast timer.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> <code>page.clock</code> API introduced in Playwright <code>1.45</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-145</code>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('page.clock executes 10-minute session expiry deterministically in ms', async ({ page }) =&gt; {
  await page.clock.install({ time: new Date('2027-01-01T12:00:00Z') });

  await page.setContent(\`
    &lt;div id="session"&gt;Active&lt;/div&gt;
    &lt;button id="check"&gt;Check Expiry&lt;/button&gt;
    &lt;script&gt;
      const expiresAt = Date.now() + 10 * 60 * 1000;
      setTimeout(() =&gt; {
        document.getElementById('session').textContent = 'Expired';
      }, 10 * 60 * 1000);
      document.getElementById('check').onclick = () =&gt; {
        document.getElementById('check').dataset.valid = String(Date.now() &lt; expiresAt);
      };
    &lt;/script&gt;
  \`);

  await page.clock.pauseAt('2027-01-01T12:05:00Z');
  await page.getByRole('button', { name: 'Check Expiry' }).click();
  await expect(page.locator('#session')).toHaveText('Active');
  await expect(page.getByRole('button')).toHaveAttribute('data-valid', 'true');

  // Advance virtual clock across the 10-minute mark
  await page.clock.fastForward('05:01');
  await page.getByRole('button', { name: 'Check Expiry' }).click();
  await expect(page.locator('#session')).toHaveText('Expired');
  await expect(page.getByRole('button')).toHaveAttribute('data-valid', 'false');

  console.log('session state:', await page.locator('#session').textContent());
});

// Expected output:
// session state: Expired</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing <code>fastForward</code> vs <code>runFor</code> vs <code>pauseAt</code> and eliminating arbitrary wall-clock sleeps on timer features.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Monkey-patching only <code>Date.now</code> inside <code>addInitScript</code> while forgetting <code>setTimeout</code> and <code>requestAnimationFrame</code> keep real wall-clock schedules.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Between <code>page.clock.runFor(5000)</code> and <code>page.clock.fastForward(5000)</code>, which one executes every single intermediate <code>1000ms</code> tick of a <code>setInterval</code> countdown? (<code>runFor</code>.)
        </p>
      </article>

      <!-- PW-052 -->
      <article id="q-pw-052" data-question-id="PW-052" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">network-mocking</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-052: How do you intercept or verify WebSocket frames (<code>page.routeWebSocket</code> / <code>page.on('websocket')</code>) deterministically?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Register <code>await page.routeWebSocket(urlPattern, (ws) =&gt; ...)</code> to intercept browser WebSocket connections cleanly—you can either handle frames fully inside the mock (<code>ws.onMessage</code> + <code>ws.send</code>) or proxy them via <code>const server = ws.connectToServer()</code> to inspect or alter live frames. For passive observation against a real WebSocket server without interception, listen on <code>page.on('websocket')</code> and assert pushed DOM updates with web-first locators.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Mocking chat, ticker prices, or collaboration cursors via <code>page.routeWebSocket</code> eliminates brittle backend timing windows: your test pushes the exact server frame on demand and asserts the UI immediately.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> <code>page.routeWebSocket()</code> and <code>browserContext.routeWebSocket()</code> introduced in Playwright <code>1.48</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-148</code>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('page.routeWebSocket mocks bidirectional socket messages locally', async ({ page }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;button id="ping"&gt;Send Ping&lt;/button&gt;&lt;div id="feed"&gt;&lt;/div&gt;
      &lt;script&gt;
        const sock = new WebSocket('ws://' + location.host + '/live');
        sock.onmessage = (e) =&gt; { document.getElementById('feed').textContent = e.data; };
        document.getElementById('ping').onclick = () =&gt; sock.send('client-ping');
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };

  try {
    await page.routeWebSocket('**/live', (ws) =&gt; {
      ws.onMessage((message) =&gt; {
        ws.send(\`server-ack:\${message}\`);
      });
    });

    await page.goto(\`http://127.0.0.1:\${port}\`);
    await page.getByRole('button', { name: 'Send Ping' }).click();
    await expect(page.locator('#feed')).toHaveText('server-ack:client-ping');
    console.log('ws feed:', await page.locator('#feed').textContent());
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// ws feed: server-ack:client-ping</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding deterministic bidirectional WebSocket mocking with <code>routeWebSocket()</code> and server passthrough via <code>ws.connectToServer()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming Playwright cannot intercept or mock WebSocket messages and can only handle REST/GraphQL HTTP routes.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When using <code>ws.connectToServer()</code> to proxy a real socket, what happens if you forget to forward <code>ws.onMessage</code> and <code>server.onMessage</code> frames?
        </p>
      </article>

      <!-- PW-053 -->
      <article id="q-pw-053" data-question-id="PW-053" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">browser-apis</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-053: How do you grant permissions (<code>clipboard-read</code>, <code>geolocation</code>, <code>notifications</code>) or automate WebAuthn authenticators cleanly?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Browser native permission prompts cannot be clicked with DOM locators—instead configure permissions programmatically on the <code>BrowserContext</code> via <code>await context.grantPermissions(['clipboard-read', 'clipboard-write', 'geolocation'], { origin })</code> and set deterministic coordinates with <code>context.setGeolocation({ latitude, longitude })</code>. For passkey / WebAuthn flows, use Playwright's virtual authenticator API (<code>browserContext.credentials</code>) or Chromium CDP sessions rather than physical OS dialogs.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep in mind that browser APIs like <code>navigator.clipboard</code> and <code>navigator.geolocation</code> require a <strong>Secure Context</strong> (<code>https://</code> or <code>http://localhost</code> / <code>http://127.0.0.1</code>)—using <code>data:</code> URLs or plain HTTP LAN hostnames will fail browser security gates regardless of permissions.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> <code>browserContext.credentials</code> virtual WebAuthn passkeys added in Playwright <code>1.61</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-161</code>); CDP <code>newCDPSession</code> helpers remain Chromium-only.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('grants clipboard and geolocation permissions on secure local origin', async ({ page, context }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;button id="loc"&gt;Detect&lt;/button&gt;&lt;span id="coords"&gt;&lt;/span&gt;
      &lt;script&gt;
        document.getElementById('loc').onclick = () =&gt; {
          navigator.geolocation.getCurrentPosition((pos) =&gt; {
            document.getElementById('coords').textContent = pos.coords.latitude + ',' + pos.coords.longitude;
          });
        };
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };
  const origin = \`http://127.0.0.1:\${port}\`;

  try {
    await context.grantPermissions(['clipboard-read', 'clipboard-write', 'geolocation'], { origin });
    await context.setGeolocation({ latitude: 18.52, longitude: 73.85 });

    await page.goto(origin);
    await page.getByRole('button', { name: 'Detect' }).click();
    await expect(page.locator('#coords')).toHaveText('18.52,73.85');

    const clip = await page.evaluate(async () =&gt; {
      await navigator.clipboard.writeText('TOKEN-123');
      return navigator.clipboard.readText();
    });
    expect(clip).toBe('TOKEN-123');
    console.log('coords:', await page.locator('#coords').textContent(), 'clip:', clip);
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// coords: 18.52,73.85 clip: TOKEN-123</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Programmatic permission control via <code>BrowserContext</code>, understanding Secure Context constraints, and virtual WebAuthn passkeys.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Trying to click native browser Allow/Block popups using <code>page.getByRole('button', { name: 'Allow' })</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How can one test verify the denial UX branch after permissions were previously granted on that context? (Call <code>await context.clearPermissions()</code>.)
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 4: FRAMES, SHADOW DOM, POPUPS & DOWNLOADS           -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="frames-shadow-popups-downloads" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Frames, Shadow DOM, Multi-Tab Popups &amp; Downloads (PW-054–PW-060)
      </h2>

      <!-- PW-054 -->
      <article id="q-pw-054" data-question-id="PW-054" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">frames</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-054: How does <code>page.frameLocator()</code> handle nested iframes cleanly compared to <code>page.frame()</code>, and what changes for third-party payment iframes?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>page.frameLocator()</code> creates a lazy, auto-retrying handle to an iframe that chains effortlessly (<code>page.frameLocator('#outer').frameLocator('#inner').getByRole(...)</code>), re-evaluating automatically if an iframe loads asynchronously or remounts. By contrast, <code>page.frame({ name / url })</code> snaps immediately once and returns <code>null</code> if the frame has not attached yet.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Playwright interacts seamlessly with cross-origin iframes (like hosted Stripe card fields) via its out-of-process browser protocol, whereas regular page JavaScript cannot inspect their DOM. In real test suites, use Stripe's official sandbox test cards or intercept/stub checkout session endpoints in staging rather than mocking third-party encrypted tokenization scripts.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('chains nested frameLocator cleanly without null frame checks', async ({ page }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'text/html');
    if (req.url === '/inner') {
      res.end('&lt;button onclick="this.textContent=this.dataset.done" data-done="Paid"&gt;Confirm Pay&lt;/button&gt;');
      return;
    }
    if (req.url === '/outer') {
      res.end('&lt;iframe id="inner" src="/inner"&gt;&lt;/iframe&gt;');
      return;
    }
    res.end('&lt;iframe id="outer" src="/outer"&gt;&lt;/iframe&gt;');
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };

  try {
    await page.goto(\`http://127.0.0.1:\${port}\`);
    const innerFrame = page.frameLocator('#outer').frameLocator('#inner');
    await innerFrame.getByRole('button', { name: 'Confirm Pay' }).click();
    await expect(innerFrame.getByRole('button', { name: 'Paid' })).toBeVisible();
    console.log('nested frame btn:', await innerFrame.getByRole('button').textContent());
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// nested frame btn: Paid</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Choosing lazy auto-retrying <code>frameLocator</code> (or <code>locator.contentFrame()</code>) over brittle <code>page.frame()</code> snapshots, plus third-party payment isolation awareness.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Trying CSS descendant selectors like <code>page.locator('#outer button')</code> expecting them to cross an <code>&lt;iframe&gt;</code> document boundary.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When you already have an iframe <code>Locator</code>, how does <code>iframeLocator.contentFrame()</code> simplify scoping into its contents?
        </p>
      </article>

      <!-- PW-055 -->
      <article id="q-pw-055" data-question-id="PW-055" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">shadow-dom</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-055: How do Playwright locators handle open Shadow DOM vs closed Shadow DOM inside Web Components?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright CSS and user-facing locators (<code>getByRole</code>, <code>getByText</code>, <code>getByTestId</code>) pierce <strong>open Shadow DOM roots automatically</strong>—no special combinators required—while XPath selectors never pierce shadow boundaries. By design, <strong>closed Shadow DOM roots</strong> (<code>mode: 'closed'</code>) hide internal nodes from external selector engines, meaning tests interact with the host component's exposed ARIA role/slots or properties instead.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Do not chain non-standard <code>&gt;&gt;&gt;</code> shadow selectors—simply chain cleanly from the custom host element (e.g., <code>page.locator('user-card').getByRole('button', { name: 'Follow' })</code>) to stay immune to shadow wrapper refactors.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('locators pierce open shadow roots automatically while respecting closed isolation', async ({ page }) =&gt; {
  await page.setContent(\`
    &lt;open-widget&gt;&lt;/open-widget&gt;
    &lt;closed-widget&gt;&lt;/closed-widget&gt;
    &lt;script&gt;
      const openRoot = document.querySelector('open-widget').attachShadow({ mode: 'open' });
      openRoot.innerHTML = '&lt;button&gt;Open Action&lt;/button&gt;';

      const closedRoot = document.querySelector('closed-widget').attachShadow({ mode: 'closed' });
      closedRoot.innerHTML = '&lt;button&gt;Closed Internal&lt;/button&gt;';
    &lt;/script&gt;
  \`);

  // Automatically pierces open shadow root without custom combinators
  const openBtn = page.getByRole('button', { name: 'Open Action' });
  await expect(openBtn).toBeVisible();

  // Closed shadow root encapsulates internal DOM away from selector engines
  const closedCount = await page.getByRole('button', { name: 'Closed Internal' }).count();
  expect(closedCount).toBe(0);

  console.log('open visible:', await openBtn.isVisible(), 'closed matches:', closedCount);
});

// Expected output:
// open visible: true closed matches: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing open shadow roots pierce seamlessly with CSS/<code>getBy*</code> (never XPath), and knowing closed shadow encapsulation boundaries.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing raw XPath <code>//open-widget//button</code> or assuming every Shadow DOM requires <code>locator.evaluate(el =&gt; el.shadowRoot)</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens to <code>:nth-match()</code> or layout pseudo-classes when a component projects light-DOM children via <code>&lt;slot&gt;</code> inside an open shadow root?
        </p>
      </article>

      <!-- PW-056 -->
      <article id="q-pw-056" data-question-id="PW-056" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">multi-tab</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-056: How do you capture and assert on a newly opened tab or popup triggered by clicking a link with <code>target="_blank"</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright does <strong>not</strong> switch the original <code>page</code> variable to new tabs automatically. Register <code>const popupPromise = page.waitForEvent('popup')</code> (or <code>context.waitForEvent('page')</code> when the tab is opened indirectly) <em>before</em> triggering the click, await the returned <code>Page</code> handle, call <code>await popup.waitForLoadState()</code>, and run assertions directly on <code>popup</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Use <code>page.waitForEvent('popup')</code> when the popup is directly opened by that tab (like <code>target="_blank"</code> or <code>window.open</code>), and <code>context.waitForEvent('page')</code> if an external script or background event opens a page inside the context. Close <code>popup</code> cleanly when returning focus to the opener tab.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('captures target=_blank tab via waitForEvent(popup) cleanly', async ({ page }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'text/html');
    res.end(
      req.url === '/receipt'
        ? '&lt;h1&gt;Receipt #884&lt;/h1&gt;'
        : '&lt;h1&gt;Orders&lt;/h1&gt;&lt;a href="/receipt" target="_blank"&gt;View Receipt&lt;/a&gt;'
    );
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };

  try {
    await page.goto(\`http://127.0.0.1:\${port}\`);

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'View Receipt' }).click();
    const popup = await popupPromise;
    await popup.waitForLoadState();

    await expect(popup.getByRole('heading', { name: 'Receipt #884' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Orders' })).toBeVisible();
    console.log('popup heading:', await popup.getByRole('heading').textContent());
    await popup.close();
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// popup heading: Receipt #884</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Registering the popup listener before the click, distinguishing <code>page</code> vs <code>popup</code> handles, and knowing tabs remain independent objects.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Asserting selectors on the original <code>page</code> expecting Playwright to switch active tab focus automatically.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When testing an OAuth popup that closes itself automatically after posting a token back to <code>window.opener</code>, how do you await completion without hanging? (Register <code>popup.waitForEvent('close')</code>.)
        </p>
      </article>

      <!-- PW-057 -->
      <article id="q-pw-057" data-question-id="PW-057" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">files</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-057: How do you await a browser file download deterministically and inspect its filename and contents without relying on <code>~/Downloads</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Register <code>const downloadPromise = page.waitForEvent('download')</code> before clicking the trigger (which must have a <code>download</code> link attribute or <code>Content-Disposition: attachment</code> header so the browser downloads instead of rendering inline). Playwright saves the file into an isolated temp artifacts path returned by <code>await download.path()</code>, letting you verify <code>download.suggestedFilename()</code> and read contents in parallel workers cleanly without polluting user folders.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Wait for <code>await download.path()</code> (or call <code>await download.saveAs(targetPath)</code>) before reading—never inspect the file path immediately before the download stream finishes flushing to disk.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import fs from 'node:fs';
import { test, expect } from '@playwright/test';

test('waits for download and asserts suggestedFilename plus temp file body', async ({ page }) =&gt; {
  await page.setContent('&lt;a href="data:text/csv,id%2Ctotal%0A1%2C420" download="invoice-2027.csv"&gt;Export CSV&lt;/a&gt;');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Export CSV' }).click();
  const download = await downloadPromise;

  const tempPath = await download.path();
  expect(tempPath).toBeTruthy();
  const body = fs.readFileSync(tempPath!, 'utf8').trim();

  expect(download.suggestedFilename()).toBe('invoice-2027.csv');
  expect(body).toContain('1,420');
  console.log('file:', download.suggestedFilename(), 'rows:', body.replace(/\\r?\\n/g, ' | '));
});

// Expected output:
// file: invoice-2027.csv rows: id,total | 1,420</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding isolated Playwright download management, <code>Content-Disposition: attachment</code> vs inline previews, and zero dependency on host <code>~/Downloads</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Hardcoding <code>fs.readFileSync(os.homedir() + '/Downloads/invoice.csv')</code> which breaks in headless mode and parallel CI workers.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does clicking a link to a PDF served without <code>Content-Disposition: attachment</code> or a <code>download</code> attribute fail <code>waitForEvent('download')</code>?
        </p>
      </article>

      <!-- PW-058 -->
      <article id="q-pw-058" data-question-id="PW-058" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">component-testing</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-058: How has Playwright Component Testing evolved (the stories/galleries model and core <code>mount()</code> replacing removed <code>@playwright/experimental-ct-*</code> packages), and when should you pick it over RTL or E2E?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright replaced the legacy bundler-coupled <code>@playwright/experimental-ct-*</code> packages with a framework-agnostic <strong>stories/galleries component model</strong> built directly into core via a typed <code>mount()</code> fixture targeting your app's own Vite/Next dev server or Storybook build. Choose real-browser component tests over React Testing Library (<code>jsdom</code>) when layout, CSS media queries, portals, focus trapping, or canvas behavior matter, while reserving RTL for pure logic/state and full E2E specs for critical backend journeys.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because the stories model lets your app's own bundler compile components natively instead of maintaining separate experimental bundler plugins inside Playwright, framework upgrades (React 19, Vite, Next.js) no longer break component harness compatibility.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> Stories/galleries component testing model with typed <code>mount()</code> introduced in Playwright <code>1.62</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-162</code>).
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Layer</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">RTL + Vitest / Jest (<code>jsdom</code>)</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Playwright Stories <code>mount()</code></th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Full Playwright E2E</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Rendering Engine</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Simulated JS DOM (no layout/CSS)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Real Chromium/Firefox/WebKit</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Real browsers + full app stack</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Best Fit</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">State reducers, conditional text, forms</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Responsive grids, sticky headers, modals, drag/keyboard UX</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Auth cookies, SSR, DB persistence, payment/checkout</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Mock Scope</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Module mocks / MSW</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Story props + <code>page.route()</code></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Staging/seed backend (targeted mocks only)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Awareness of modern Playwright architecture (stories/<code>mount()</code> replacing legacy <code>experimental-ct</code> packages) and picking the right test layer for cost vs fidelity.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Treating Playwright component tests as identical to <code>jsdom</code>, or testing every tiny badge permutation through slow full-stack E2E suites.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why do CSS layout, <code>getBoundingClientRect()</code>, and sticky overflow bugs silently pass in <code>jsdom</code> yet fail in Playwright?
        </p>
      </article>

      <!-- PW-059 -->
      <article id="q-pw-059" data-question-id="PW-059" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">browser-apis</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-059: How do <code>page.evaluate()</code> and <code>page.waitForFunction()</code> serialize data across Node and browser contexts, and when should you avoid them?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Callbacks passed to <code>page.evaluate()</code> and <code>page.waitForFunction()</code> are serialized as strings and executed inside the browser sandbox—so they <strong>cannot capture Node closures</strong>, and arguments/return values must be JSON-serializable primitives/objects (or explicit <code>JSHandle</code>s). Use <code>page.evaluate()</code> for legitimate browser-side measurements (<code>localStorage</code>, scroll offsets, computed styles), and avoid <code>waitForFunction()</code> whenever a built-in web-first locator or assertion (<code>toHaveText</code>, <code>toHaveJSProperty</code>) works directly.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Passing a single object parameter <code>({ prefix, minLength })</code> to <code>page.evaluate((arg) =&gt; ..., arg)</code> handles multiple inputs cleanly because both <code>evaluate</code> and <code>waitForFunction</code> accept exactly one argument object after the callback.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

declare global {
  interface Window {
    __releaseChart?: () =&gt; void;
  }
}

test('passes serializable object into page.evaluate and waits on page-controlled state', async ({ page }) =&gt; {
  await page.setContent(\`
    &lt;div id="chart" data-points="0"&gt;Pending&lt;/div&gt;
    &lt;button id="load"&gt;Load&lt;/button&gt;
    &lt;script&gt;
      document.getElementById('load').onclick = async () =&gt; {
        await new Promise((resolve) =&gt; { window.__releaseChart = resolve; });
        const el = document.getElementById('chart');
        el.dataset.points = '4';
        el.textContent = 'Ready';
      };
    &lt;/script&gt;
  \`);

  // Must pass Node values explicitly as the serializable arg parameter
  const targetMin = 3;
  const initialCount = await page.evaluate((min) =&gt; {
    return Number(document.getElementById('chart')?.getAttribute('data-points')) &gt;= min;
  }, targetMin);
  expect(initialCount).toBe(false);

  // Trigger controlled async completion and synchronize on custom DOM invariant
  await page.getByRole('button', { name: 'Load' }).click();
  const waitDone = page.waitForFunction(
    (min) =&gt; Number(document.getElementById('chart')?.getAttribute('data-points')) &gt;= min,
    targetMin
  );
  await page.evaluate(() =&gt; window.__releaseChart?.());
  await waitDone;

  console.log('chart text:', await page.locator('#chart').textContent());
});

// Expected output:
// chart text: Ready</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding Node-to-browser serialization rules (no closed-over Node variables) and reserving <code>waitForFunction</code> only for non-locator state.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Referencing outer Node variables directly inside <code>page.evaluate(() =&gt; expectedList.includes(...))</code> or replacing <code>expect(loc).toBeVisible()</code> with raw polling scripts.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does <code>locator.evaluate((el) =&gt; ...)</code> differ from <code>page.evaluate()</code> if the target element is temporarily detached or animated?
        </p>
      </article>

      <!-- PW-060 -->
      <article id="q-pw-060" data-question-id="PW-060" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">multi-language</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-060: Why does sharing a single <code>Playwright</code> instance across parallel JUnit 5 threads in Java crash, while <code>@playwright/test</code> runs parallel workers safely?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright's Java objects (<code>Playwright</code>, <code>Browser</code>, <code>BrowserContext</code>, <code>Page</code>) are <strong>not thread-safe</strong> because they dispatch messages over a single-threaded channel owned by the creating JVM thread; sharing one static instance across parallel JUnit 5 threads triggers concurrency exceptions. In Java, create one isolated <code>Playwright.create()</code> + <code>BrowserContext</code> per thread (via <code>ThreadLocal</code> or JUnit <code>@TestInstance(PER_METHOD)</code>), whereas TypeScript <code>@playwright/test</code> runs every parallel worker inside its own isolated OS Node process.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Closing every thread's <code>Playwright</code> instance cleanly in JUnit <code>@AfterEach</code> / <code>@AfterAll</code> prevents leaked headless browser processes during Maven Surefire builds. For deeper Selenium-to-Playwright Java migration patterns, check our <a href="/training/playwright-java-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright Java Training track</a>.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Aspect</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Java (JUnit 5 + Maven Surefire)</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">TypeScript (<code>@playwright/test</code>)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Concurrency Boundary</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">JVM threads inside one JVM process</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Separate OS worker processes</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Safe Instance Rule</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">One <code>Playwright.create()</code> + <code>Browser</code> per thread (<code>ThreadLocal</code>)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Built-in <code>browser</code> (worker) + isolated <code>BrowserContext</code>/<code>page</code> per test</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Cross-Thread Risk</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Static singleton crashes under parallel methods</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">None at JS/protocol level (external DB rows only)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Thread-affinity rules of Playwright Java vs multi-process worker isolation in Node.js <code>@playwright/test</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Sharing one <code>public static final Playwright</code> or <code>static Page</code> field across JUnit 5 parallel execution threads.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> In Java JUnit 5, should you call <code>browser.newContext()</code> once per thread or once per test method? (Once per test method on that thread's <code>Browser</code> for cookie/storage isolation, then close the <code>BrowserContext</code> in <code>@AfterEach</code>.)
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 5: SERIES NAVIGATION, TRAINING & MENTORS            -->
    <!-- ========================================================= -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        5. Series Navigation, Training &amp; 1-on-1 Mentors
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Practice Playwright Architecture &amp; Framework Design 1-on-1</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Level up from individual locator tests into production-ready custom fixtures, parallel <code>storageState</code> authentication, API mocking, and CI pipelines with live pull-request reviews from senior test automation engineers.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm pt-2">
          <a href="/blogs/playwright-interview-questions-fundamentals" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-200 transition">
            ← Part 1: Fundamentals
          </a>
          <a href="/blogs/playwright-interview-questions-advanced" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-200 transition">
            Next: Part 3 (Advanced) →
          </a>
          <a href="/training/playwright-typescript-training" class="block p-3.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 font-semibold text-emerald-200 transition">
            Playwright TypeScript Training →
          </a>
          <a href="/training/playwright-java-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-300 transition">
            Playwright Java Training →
          </a>
        </div>
        <div class="pt-2 text-xs">
          <a href="/blogs/javascript-interview-questions" class="underline text-cyan-300 hover:text-white">Related: 100 JavaScript Interview Questions &amp; Top 20 Hub →</a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Practice Playwright mock interviews &amp; test architecture reviews 1-on-1:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/playwright-mentors-in-online" class="underline text-emerald-200 hover:text-white">Online Playwright Mentors</a>
            <a href="/mentors/playwright-mentors-in-india" class="underline text-emerald-200 hover:text-white">Playwright Mentors in India</a>
            <a href="/mentors/playwright-mentors-in-usa" class="underline text-emerald-200 hover:text-white">Playwright Mentors in USA</a>
          </div>
          <p class="text-slate-400 m-0 pt-1">
            Part 2 of the Playwright Interview Question Bank (<code>PW-031</code>–<code>PW-060</code>) • Verified with <code>@playwright/test 1.66.1</code>.
          </p>
        </div>
      </div>
    </section>
  </div>
`,
};
