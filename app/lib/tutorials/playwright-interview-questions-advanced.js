const LAST_UPDATED = "January 2, 2027";
const PUBLISHED_AT = "2027-01-02T16:25:00+05:30";

export const playwrightInterviewQuestionsAdvanced = {
  title: "30 Advanced Playwright Interview Questions (Part 3)",
  description:
    "30 senior Playwright questions on Trace Viewer, retry strategies, worker sharding, visual diffs, axe a11y, CI Docker, and flaky debugging.",
  slug: "playwright-interview-questions-advanced",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "38 min read",
  difficulty: "Advanced",
  image:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "Playwright",
    "Trace Viewer",
    "CI Sharding",
    "Accessibility",
    "Visual Testing",
    "Senior SDET",
  ],
  keywords: [
    "advanced playwright interview questions",
    "playwright trace viewer retry strategy interview",
    "playwright ci sharding blob reporter merge reports",
    "playwright flaky test debugging scenarios",
    "playwright aria snapshot axe core docker",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/playwright-interview-questions-advanced#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/playwright-interview-questions-advanced",
        },
        headline: "30 Advanced Playwright Interview Questions (Part 3)",
        description:
          "30 senior Playwright questions on Trace Viewer, retry strategies, worker sharding, visual diffs, axe a11y, CI Docker, and flaky debugging.",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2564&auto=format&fit=crop",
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
            name: "30 Advanced Playwright Interview Questions (Part 3)",
            item: "https://www.outlinedev.com/blogs/playwright-interview-questions-advanced",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "debugging-timeouts-retries",
      label: "1. Debugging, Tracing, Timeouts & Retries (PW-061–PW-068)",
    },
    {
      id: "parallelism-sharding-visual-a11y",
      label: "2. Parallelism, Sharding, Visual Diffs, A11y & CI (PW-069–PW-078)",
    },
    {
      id: "real-world-debugging-scenarios",
      label: "3. Real-World Debugging Scenarios & Exercises (PW-079–PW-090)",
    },
    {
      id: "next-steps-and-mentors",
      label: "4. Series Navigation, Training & Mentors",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 38 min</span>
        <span>•</span>
        <span>Verified with @playwright/test 1.66.1 &amp; Node v22.13.1</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        30 Advanced Playwright Interview Questions (Part 3)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> Senior SDETs, staff frontend engineers, and QA platform architects interviewing on CI scale, Trace Viewer forensics, deterministic flaky-test diagnosis, worker sharding, visual regressions, accessibility automation, and production-grade TypeScript fixture patterns.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
        <strong>How to use it:</strong> Walk through the architecture trade-offs aloud from each <em>Short answer</em>, step through the locally executed scenario proofs, and review the <strong>Common wrong answer</strong> box before live system design rounds. Need earlier topics? Revisit <a href="/blogs/playwright-interview-questions-fundamentals" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Part 1 (Fundamentals)</a> or <a href="/blogs/playwright-interview-questions-intermediate" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Part 2 (Fixtures, Auth, API &amp; Mocking)</a>.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white/80 dark:bg-slate-900/70 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Part of the Playwright Interview Bank:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <strong>Series Hub:</strong> <a href="/blogs/playwright-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">90 Playwright Interview Questions &amp; Top 20</a></li>
            <li>• <strong>Part 1:</strong> <a href="/blogs/playwright-interview-questions-fundamentals" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">30 Fundamentals (PW-001–PW-030)</a></li>
            <li>• <strong>Previous (Part 2):</strong> <a href="/blogs/playwright-interview-questions-intermediate" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">30 Intermediate Questions (PW-031–PW-060)</a></li>
            <li>• <strong>Part 3 (This Page):</strong> Advanced Debugging, CI &amp; Scenarios (<code>PW-061</code>–<code>PW-090</code>)</li>
            <li>• <strong>JavaScript Companion:</strong> <a href="/blogs/javascript-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">100 JavaScript Interview Questions</a></li>
          </ul>
        </div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Hands-On Tracks &amp; Markers:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <a href="/training/playwright-typescript-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright TypeScript Training (1:1 &amp; Group)</a></li>
            <li>• <a href="/training/playwright-java-training" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Playwright Java Training (Selenium Migration)</a></li>
            <li>• <strong>Top 4 Most Asked in Part 3:</strong> Badged inline below</li>
          </ul>
        </div>
      </div>
    </header>

    <!-- Collapsible Mobile TOC -->
    <details class="lg:hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
      <summary class="font-bold text-slate-900 dark:text-white cursor-pointer select-none flex items-center justify-between text-base">
        <span>Table of Contents (PW-061 to PW-090)</span>
        <span class="text-xs font-mono text-slate-500">Tap to expand</span>
      </summary>
      <div class="mt-4 space-y-4 text-sm">
        <div>
          <a href="#debugging-timeouts-retries" class="font-bold text-slate-900 dark:text-white block mb-1">1. Debugging, Timeouts &amp; Retries</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-061" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-061 (Trace Viewer)</a>
            <a href="#q-pw-062" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-062 (UI/Codegen)</a>
            <a href="#q-pw-063" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-063 (Timeouts)</a>
            <a href="#q-pw-064" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-064 (Retry Modes)</a>
            <a href="#q-pw-065" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-065 (500/pageerror)</a>
            <a href="#q-pw-066" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-066 (CDP)</a>
            <a href="#q-pw-067" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-067 (pytest-xdist)</a>
            <a href="#q-pw-068" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-068 (Flaky Triage)</a>
          </div>
        </div>
        <div>
          <a href="#parallelism-sharding-visual-a11y" class="font-bold text-slate-900 dark:text-white block mb-1">2. Sharding, Visual, A11y &amp; CI</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-069" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-069 (fullyParallel)</a>
            <a href="#q-pw-070" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-070 (Sharding/Blob)</a>
            <a href="#q-pw-071" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-071 (shuffle/lock)</a>
            <a href="#q-pw-072" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-072 (Projects)</a>
            <a href="#q-pw-073" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-073 (Visual Diffs)</a>
            <a href="#q-pw-074" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-074 (Parameterized)</a>
            <a href="#q-pw-075" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-075 (axe WCAG)</a>
            <a href="#q-pw-076" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-076 (ARIA Snapshot)</a>
            <a href="#q-pw-077" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-077 (GitHub Actions)</a>
            <a href="#q-pw-078" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-078 (Docker SHM)</a>
          </div>
        </div>
        <div>
          <a href="#real-world-debugging-scenarios" class="font-bold text-slate-900 dark:text-white block mb-1">3. Scenarios &amp; Exercises</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-pw-079" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-079 (SSR Hydration)</a>
            <a href="#q-pw-080" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-080 (Worker Race)</a>
            <a href="#q-pw-081" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-081 (Service Worker)</a>
            <a href="#q-pw-082" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-082 (409 Conflicts)</a>
            <a href="#q-pw-083" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-083 (Route Preflight)</a>
            <a href="#q-pw-084" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-084 (Missing await)</a>
            <a href="#q-pw-085" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-085 (parallelIndex)</a>
            <a href="#q-pw-086" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-086 (Shared page)</a>
            <a href="#q-pw-087" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-087 (Fast Popup)</a>
            <a href="#q-pw-088" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-088 (Animations)</a>
            <a href="#q-pw-089" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-089 (CSV Poll Export)</a>
            <a href="#q-pw-090" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">PW-090 (Full Fixture)</a>
          </div>
        </div>
      </div>
    </details>

    <!-- Desktop Quick Question Index -->
    <nav aria-label="Question jump links by topic" class="hidden lg:block bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div class="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Jump Index (PW-061 to PW-090)</div>
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 text-xs">
        <div>
          <a href="#debugging-timeouts-retries" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">1. Debugging, Timeouts &amp; Retries</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-061" class="underline decoration-slate-300 hover:text-emerald-600">061</a>
            <a href="#q-pw-062" class="underline decoration-slate-300 hover:text-emerald-600">062</a>
            <a href="#q-pw-063" class="underline decoration-slate-300 hover:text-emerald-600">063</a>
            <a href="#q-pw-064" class="underline decoration-slate-300 hover:text-emerald-600">064</a>
            <a href="#q-pw-065" class="underline decoration-slate-300 hover:text-emerald-600">065</a>
            <a href="#q-pw-066" class="underline decoration-slate-300 hover:text-emerald-600">066</a>
            <a href="#q-pw-067" class="underline decoration-slate-300 hover:text-emerald-600">067</a>
            <a href="#q-pw-068" class="underline decoration-slate-300 hover:text-emerald-600">068</a>
          </div>
        </div>
        <div>
          <a href="#parallelism-sharding-visual-a11y" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">2. Sharding, Visual, A11y &amp; CI</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-069" class="underline decoration-slate-300 hover:text-emerald-600">069</a>
            <a href="#q-pw-070" class="underline decoration-slate-300 hover:text-emerald-600">070</a>
            <a href="#q-pw-071" class="underline decoration-slate-300 hover:text-emerald-600">071</a>
            <a href="#q-pw-072" class="underline decoration-slate-300 hover:text-emerald-600">072</a>
            <a href="#q-pw-073" class="underline decoration-slate-300 hover:text-emerald-600">073</a>
            <a href="#q-pw-074" class="underline decoration-slate-300 hover:text-emerald-600">074</a>
            <a href="#q-pw-075" class="underline decoration-slate-300 hover:text-emerald-600">075</a>
            <a href="#q-pw-076" class="underline decoration-slate-300 hover:text-emerald-600">076</a>
            <a href="#q-pw-077" class="underline decoration-slate-300 hover:text-emerald-600">077</a>
            <a href="#q-pw-078" class="underline decoration-slate-300 hover:text-emerald-600">078</a>
          </div>
        </div>
        <div>
          <a href="#real-world-debugging-scenarios" class="font-bold text-slate-900 dark:text-white hover:text-emerald-600 block mb-1">3. Scenarios &amp; Implementation</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-pw-079" class="underline decoration-slate-300 hover:text-emerald-600">079</a>
            <a href="#q-pw-080" class="underline decoration-slate-300 hover:text-emerald-600">080</a>
            <a href="#q-pw-081" class="underline decoration-slate-300 hover:text-emerald-600">081</a>
            <a href="#q-pw-082" class="underline decoration-slate-300 hover:text-emerald-600">082</a>
            <a href="#q-pw-083" class="underline decoration-slate-300 hover:text-emerald-600">083</a>
            <a href="#q-pw-084" class="underline decoration-slate-300 hover:text-emerald-600">084</a>
            <a href="#q-pw-085" class="underline decoration-slate-300 hover:text-emerald-600">085</a>
            <a href="#q-pw-086" class="underline decoration-slate-300 hover:text-emerald-600">086</a>
            <a href="#q-pw-087" class="underline decoration-slate-300 hover:text-emerald-600">087</a>
            <a href="#q-pw-088" class="underline decoration-slate-300 hover:text-emerald-600">088</a>
            <a href="#q-pw-089" class="underline decoration-slate-300 hover:text-emerald-600">089</a>
            <a href="#q-pw-090" class="underline decoration-slate-300 hover:text-emerald-600">090</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- ========================================================= -->
    <!-- TOPIC 1: DEBUGGING, TRACING, TIMEOUTS & RETRIES           -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="debugging-timeouts-retries" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Debugging, Tracing, Timeouts &amp; Retries (PW-061–PW-068)
      </h2>

      <!-- PW-061 -->
      <article id="q-pw-061" data-question-id="PW-061" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-061: What data does Playwright Trace Viewer record, and why is <code>trace: 'on-first-retry'</code> the standard CI default?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright Trace Viewer records an interactive time-travel ZIP archive containing live inspectable <strong>DOM snapshots</strong> (Before / Action / After every step), a full <strong>network waterfall</strong> with headers/bodies, browser <strong>console</strong> &amp; <code>pageerror</code> logs, TypeScript <strong>source snippets</strong>, and action metadata. Setting <code>trace: 'on-first-retry'</code> avoids trace recording overhead when tests pass on the first run while automatically capturing a complete forensic trace the moment a test flakes and enters retry #1.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Unlike plain video, you can click into the center snapshot panel inside Trace Viewer and test new <code>Pick locator</code> expressions directly against the frozen DOM of that exact failure millisecond—and open traces safely via <code>npx playwright show-trace trace.zip</code>.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Config Setting</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">When Trace Is Saved</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Recommended Usage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">'on-first-retry'</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Recorded only on retry #1 (requires <code>retries &gt;= 1</code>)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Standard CI default (zero tax on healthy green runs)</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">'retain-on-failure'</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Recorded every run; deleted if test passes</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Debugging CI runs with <code>retries: 0</code> (higher CPU cost)</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">'on'</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Kept for all passing and failing tests</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Targeted local investigation or compliance audits</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing traces hold interactive DOM snapshots + network/source timelines and why <code>on-first-retry</code> balances CI performance with forensic visibility.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming Playwright traces are just MP4 video recordings where DOM nodes and network headers cannot be inspected, or forgetting that <code>on-first-retry</code> records nothing if <code>retries: 0</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why must you scrub sensitive authorization tokens if public contributors can download trace ZIP artifacts from an open-source CI job?
        </p>
      </article>

      <!-- PW-062 -->
      <article id="q-pw-062" data-question-id="PW-062" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-062: Contrast Playwright UI Mode (<code>--ui</code>), Inspector (<code>PWDEBUG=1</code>), and Codegen—and what raw Codegen output must you refactor?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Run <code>npx playwright test --ui</code> during development for watch-mode re-execution with a live timeline and DOM picker; launch <code>PWDEBUG=1</code> (Playwright Inspector) to pause and step line-by-line while mutating code or inspecting selectors interactively; and use <code>npx playwright codegen</code> to generate starter user-facing locators quickly. Never commit raw Codegen transcripts untouched—always extract Page Objects/fixtures, replace hardcoded clicks with domain helpers, strip redundant navigations, and add explicit assertions.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Codegen shines at surfacing WAI-ARIA role hierarchy quickly on unfamiliar enterprise UIs, especially when combined with <code>--save-storage=auth.json</code> to skip manual login steps during recording.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Tool / Mode</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Command</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">When to Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">UI Mode</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">npx playwright test --ui</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Local watch-mode TDD, time-travel inspection, locator experimentation</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Inspector</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">PWDEBUG=1 npx playwright test</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Stepping over async actions one call at a time in headed mode</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Codegen</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">npx playwright codegen &lt;url&gt;</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Discovering initial <code>getByRole</code> / <code>getByLabel</code> skeletons (then refactor!)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Workflow maturity: picking UI Mode over blind <code>console.log</code> runs and refactoring generated locator recordings into maintainable fixtures/POMs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Pasting raw recorded scripts with hardcoded test IDs, repetitive clicks, and zero web-first outcome assertions straight into main.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When debugging inside UI Mode, how does filter-by-watch keep feedback loops fast on a 500-test suite?
        </p>
      </article>

      <!-- PW-063 -->
      <article id="q-pw-063" data-question-id="PW-063" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">timeouts</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-063: Explain the Playwright timeout hierarchy (<code>globalTimeout</code>, <code>timeout</code>, <code>expect.timeout</code>, <code>actionTimeout</code>, <code>navigationTimeout</code>).
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>globalTimeout</code> caps the whole test-suite run; test <code>timeout</code> (default <code>30s</code>) bounds each individual test + hooks/fixtures; <code>expect.timeout</code> (default <code>5000ms</code>) bounds each web-first assertion independently; and <code>actionTimeout</code> / <code>navigationTimeout</code> both default to <code>0</code> (no separate sub-cap—bounded by remaining test budget). Setting a finite <code>actionTimeout</code> (for example <code>10s</code> inside a <code>30s</code> test) fails missing-element clicks quickly instead of stalling the entire <code>30s</code> test budget on one broken selector.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep this bug prevention tip in mind: raising the test <code>timeout</code> to <code>120_000</code> does <strong>not</strong> extend <code>await expect(locator).toBeVisible()</code> beyond <code>5000ms</code> unless you explicitly raise <code>expect.timeout</code> or pass <code>{ timeout }</code> directly to that specific assertion.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('actionTimeout fails missing action fast inside a larger test timeout budget', async ({ page }) =&gt; {
  test.setTimeout(10_000);
  await page.setContent('&lt;h1&gt;Ready&lt;/h1&gt;');
  page.setDefaultTimeout(120); // fail individual actions after 120ms, not 10s

  let actionTimedOut = false;
  try {
    await page.getByRole('button', { name: 'NonExistent' }).click();
  } catch (err) {
    actionTimedOut = String(err).includes('120ms');
  }

  let expectTimedOut = false;
  try {
    await expect(page.getByText('Missing')).toBeVisible({ timeout: 100 });
  } catch (err) {
    expectTimedOut = String(err).includes('100ms');
  }

  expect(actionTimedOut && expectTimedOut).toBe(true);
  console.log('actionTimedOut:', actionTimedOut, 'expectTimedOut:', expectTimedOut);
});

// Expected output:
// actionTimedOut: true expectTimedOut: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing suite, test, assertion, action, and navigation timeout layers so diagnostics surface fast without wasting teardown time.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Cranking global test <code>timeout</code> to 120 seconds when a slow report takes 8 seconds to render and <code>expect.timeout</code> still cuts off at 5 seconds.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When one action hangs for the full <code>30s</code> test <code>timeout</code>, why might teardown screenshots or database cleanup fail right afterward?
        </p>
      </article>

      <!-- PW-064 -->
      <article id="q-pw-064" data-question-id="PW-064" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">retries</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-064: Compare Playwright retry modes: standard retries, <code>retryStrategy: 'isolated'</code>, conditional regex <code>retries</code>, and <code>retryStrategy: 'deferred'</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Default immediate retries re-run a failed test right away on the next free worker. <code>retryStrategy: 'isolated'</code> holds retries until the main run finishes and executes them <strong>sequentially in a single dedicated worker</strong> to eliminate concurrent noise; <code>retryStrategy: 'deferred'</code> queues retries until after untouched tests finish and runs them <strong>in parallel</strong> across available workers; and conditional array <code>retries: [{ count, condition }]</code> applies extra retries only when an error matches specific infrastructure/crash regex patterns.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Using conditional regex rules keeps assertion regressions failing fast (say max <code>1</code> retry) while allowing genuine transient network resets (<code>ECONNRESET</code> / <code>Target crashed</code>) to recover cleanly.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> <code>retryStrategy: 'isolated'</code> added in <code>1.62</code> <code>[NEW &lt;1yr]</code>; conditional regex <code>retries</code> array and <code>retryStrategy: 'deferred'</code> added in <code>1.66</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/api/class-testconfig#test-config-retry-strategy</code> and <code>https://playwright.dev/docs/release-notes#version-166</code>).
        </p>
        <pre data-run="no-run" data-skip-reason="Retry strategy playwright.config.ts reference covering isolated, deferred, and conditional regex retries" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">// playwright.config.ts (Playwright 1.66+)
import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Re-run failed tests after untouched specs finish, across parallel workers
  retryStrategy: process.env.CI ? 'deferred' : 'isolated',
  retries: process.env.CI
    ? [
        { count: 2, condition: /ECONNRESET|Target crashed/i },
        { count: 1 },
      ]
    : 0,
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact behavior of <code>'isolated'</code> (sequential single-worker) vs <code>'deferred'</code> (parallel post-run) plus targeted regex retries.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Setting <code>retries: 5</code> blindly on everything or assuming <code>'isolated'</code> executes retries concurrently across multiple workers.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When would <code>retryStrategy: 'isolated'</code> make a persistent CI flake suddenly turn green—and why does that prove you have a cross-worker data leak?
        </p>
      </article>

      <!-- PW-065 -->
      <article id="q-pw-065" data-question-id="PW-065" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-065: How can you fail tests automatically on uncaught browser <code>pageerror</code> or HTTP 500 server responses, even when the DOM stays valid?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Register <code>page.on('pageerror', ...)</code> and <code>page.on('response', (res) =&gt; res.status() &gt;= 500)</code> inside an <code>{ auto: true }</code> base fixture, record matching URLs or stack traces during the test, and assert empty collections in fixture teardown after <code>await use(...)</code>. This catches background hydration crashes and silent 500 telemetry calls that wouldn't necessarily fail visible UI checks.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always pair global guards with a clean opt-out fixture or option flag (like <code>allowHttp500Routes: string[]</code>) so negative tests asserting degraded-service error banners can still intentionally verify 500 error UIs.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test as base, expect } from '@playwright/test';

const test = base.extend&lt;{ runtimeMonitor: { errors: string[]; http500s: string[] } }&gt;({
  runtimeMonitor: [
    async ({ page }, use) =&gt; {
      const state = { errors: [] as string[], http500s: [] as string[] };
      const onError = (err: Error) =&gt; state.errors.push(err.message);
      const onResp = (res: { status: () =&gt; number; url: () =&gt; string }) =&gt; {
        if (res.status() &gt;= 500) state.http500s.push(\`\${res.status()}:\${new URL(res.url()).pathname}\`);
      };
      page.on('pageerror', onError);
      page.on('response', onResp);

      await use(state);

      page.off('pageerror', onError);
      page.off('response', onResp);
    },
    { auto: true },
  ],
});

test('runtimeMonitor captures HTTP 500 and uncaught pageerror deterministically', async ({ page, runtimeMonitor }) =&gt; {
  const srv = http.createServer((req, res) =&gt; {
    if (req.url === '/api/fail') {
      res.statusCode = 500;
      res.end('db error');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;button id="go"&gt;Trigger&lt;/button&gt;&lt;span id="done"&gt;&lt;/span&gt;
      &lt;script&gt;
        document.getElementById('go').onclick = async () =&gt; {
          await fetch('/api/fail');
          document.getElementById('done').textContent = 'handled';
          setTimeout(() =&gt; { throw new Error('uncaught widget boom'); }, 0);
        };
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((r) =&gt; srv.listen(0, '127.0.0.1', r));
  const { port } = srv.address() as { port: number };

  try {
    await page.goto(\`http://127.0.0.1:\${port}\`);
    await page.getByRole('button', { name: 'Trigger' }).click();
    await expect.poll(() =&gt; runtimeMonitor.errors.length).toBe(1);
    expect(runtimeMonitor.http500s).toEqual(['500:/api/fail']);
    console.log('500s:', runtimeMonitor.http500s.join(','), 'errors:', runtimeMonitor.errors[0]);
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; srv.close(() =&gt; r()));
  }
});

// Expected output:
// 500s: 500:/api/fail errors: uncaught widget boom</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Attaching per-test listeners inside an auto-fixture, cleaning listeners cleanly in teardown, and providing opt-outs for negative specs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Ignoring silent background 500 API telemetry errors or console exceptions as long as the main heading stayed visible.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why should you avoid blindly failing on every <code>console.error</code> if third-party marketing pixels log noisy console warnings? (Track uncaught <code>pageerror</code> and first-party origin 5xx routes strictly, and allowlist known noisy endpoints.)
        </p>
      </article>

      <!-- PW-066 -->
      <article id="q-pw-066" data-question-id="PW-066" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">browser-apis</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-066: When is direct Chrome DevTools Protocol access (<code>newCDPSession</code> or <code>connectOverCDP</code>) appropriate, and what portability trade-off does it carry?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Reach for CDP via <code>page.context().newCDPSession(page)</code> or <code>chromium.connectOverCDP(...)</code> only when you need Chromium-specific internals that high-level cross-browser Playwright APIs do not expose—such as CPU throttling (<code>Emulation.setCPUThrottlingRate</code>), network bandwidth shaping, memory heap metrics, or attaching to an active extension endpoint via <code>extension://</code> URLs. Because CDP is Chromium-only, every CDP call forfeits Firefox and WebKit portability unless wrapped behind a project capability guard.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Never use raw CDP commands (like <code>Network.enable</code> or DOM queries) for tasks where cross-browser APIs (<code>page.route</code>, <code>page.clock</code>, <code>page.locator</code>) already exist cleanly.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> Chromium-only; <code>browserType.connectOverCDP()</code> support for <code>extension://</code> URLs added in Playwright <code>1.66</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-166</code>).
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Task</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Use Cross-Browser Playwright API</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Needs Chromium CDP (Only Chromium)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Network Mocking / Throttling</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>page.route()</code> / <code>page.routeFromHAR()</code></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>Network.emulateNetworkConditions</code> (kbps limits)</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">CPU / Performance Metrics</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>performance.mark()</code> in <code>evaluate</code></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>Emulation.setCPUThrottlingRate</code> / Coverage API</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Browser Extensions / Profiles</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>launchPersistentContext</code></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>connectOverCDP('extension://...')</code> (<code>1.66+</code>)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing CDP powers Chromium internals cleanly while preserving WebKit/Firefox portability everywhere cross-browser Playwright APIs suffice.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing raw CDP commands everywhere (<code>client.send('Input.dispatchMouseEvent')</code>) instead of Playwright locators and route APIs.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How should you guard a CPU-throttling performance check inside a multi-browser CI project matrix so Firefox/WebKit runs skip cleanly? (<code>test.skip(browserName !== 'chromium', 'CDP only');</code>)
        </p>
      </article>

      <!-- PW-067 -->
      <article id="q-pw-067" data-question-id="PW-067" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">multi-language</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-067: How do <code>pytest-playwright</code> built-in fixtures work in Python, and how do you parallelize cleanly with <code>pytest-xdist</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>pytest-playwright</code> provides session/function fixtures (<code>browser</code>, <code>context</code>, <code>page</code>, <code>browser_context_args</code>) automatically into Python tests, isolating cookies and storage per test inside a fresh <code>BrowserContext</code>. To run suites in parallel across CPU cores, install <code>pytest-xdist</code> and invoke <code>pytest -n auto --tracing=retain-on-failure</code>: each xdist worker spawns in its own Python OS process with an independent Playwright instance, avoiding thread-safety bugs.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Override <code>browser_context_args</code> in <code>conftest.py</code> to attach saved <code>storage_state</code> JSON or custom viewport/locale defaults, and use <code>worker_id</code> (from xdist) when provisioning per-worker accounts so parallel Python workers never overwrite shared DB records.
        </p>
        <pre data-run="no-run" data-skip-reason="Python pytest-playwright and pytest-xdist snippet (non-Node toolchain)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-python"># conftest.py + test_dashboard.py — run with: pytest -n auto --tracing=retain-on-failure
import pytest
from playwright.sync_api import Page, expect

@pytest.fixture(scope="session")
def browser_context_args(browser_context_args, worker_id):
    return {
        **browser_context_args,
        "viewport": {"width": 1280, "height": 720},
        "storage_state": f"auth_{worker_id}.json" if worker_id != "master" else "auth_default.json",
    }

def test_profile_loads(page: Page):
    page.goto("/dashboard")
    expect(page.get_by_role("heading", name="Overview")).to_be_visible()</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding <code>pytest-playwright</code> fixture overrides (<code>browser_context_args</code>), xdist process isolation (<code>-n auto</code>), and <code>worker_id</code> data partitioning.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Caching a single global <code>page</code> object at module import time or mixing Node <code>@playwright/test</code> configs into Python pytest flags.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> In Python, why does passing <code>--browser chromium --browser firefox</code> work seamlessly alongside <code>pytest -n auto</code>?
        </p>
      </article>

      <!-- PW-068 -->
      <article id="q-pw-068" data-question-id="PW-068" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">retries</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-068: Explain <code>--fail-on-flaky-tests</code>, <code>--last-failed</code>, the <code>failures</code> reporter, and <code>onlyFailures</code> in a flaky-test triage workflow.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Teams mask subtle races when retried tests report green without alarm. Passing <code>--fail-on-flaky-tests</code> turns any "passed-on-retry" result into a hard CI gate (or separate nightly flake-check job); <code>npx playwright test --last-failed</code> locally re-runs only tests that failed in the prior run; and Playwright <code>1.65+</code> adds a focused <code>failures</code> live reporter plus an <code>onlyFailures: true</code> option on HTML/JSON/JUnit reporters to cut noisy passing logs down to actionable failures.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Combining <code>--repeat-each=10 --workers=4</code> locally lets you stress-test suspected flaky specs before merging a root-cause fix.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> <code>--last-failed</code> added in <code>1.44</code>; <code>--fail-on-flaky-tests</code> added in <code>1.45</code>; <code>failures</code> reporter and <code>onlyFailures</code> reporter option added in <code>1.65</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-165</code> and <code>https://playwright.dev/docs/release-notes#version-144</code>).
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Flag / Reporter Option</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Purpose in Triage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">--fail-on-flaky-tests</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Exits non-zero whenever any test needed a retry to pass</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">--last-failed</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Re-executes only previously failed tests from <code>.last-run.json</code></td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">failures / onlyFailures: true</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Surfaces failing tests live or trims large JSON/HTML reports strictly to failures</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preventing retry-masking rot and narrowing feedback loops rapidly during incident triage.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Treating a green build with 14 "flaky (passed on retry #2)" warnings every day as a healthy test suite.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why might a team enforce <code>--fail-on-flaky-tests</code> on a dedicated main-branch soak job rather than on every developer PR?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 2: PARALLELISM, SHARDING, VISUAL DIFFS, A11Y & CI   -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="parallelism-sharding-visual-a11y" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. Parallelism, Sharding, Visual Diffs, Accessibility &amp; CI (PW-069–PW-078)
      </h2>

      <!-- PW-069 -->
      <article id="q-pw-069" data-question-id="PW-069" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">parallelism</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-069: Explain how Playwright schedules workers across files vs inside a single file (<code>fullyParallel</code>), and what breaks in <code>serial</code> mode?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> By default, Playwright runs separate test <em>files</em> in parallel across OS workers while executing tests <em>inside a single file</em> sequentially on one worker. Enabling <code>fullyParallel: true</code> (or <code>test.describe.configure({ mode: 'parallel' })</code>) dispatches individual tests in the same file concurrently across workers. Conversely, <code>mode: 'serial'</code> couples tests together: if Test #1 fails, Playwright skips Tests #2..#N in that describe block and retries the entire serial group from Test #1.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep tests independent so <code>fullyParallel: true</code> scales cleanly—use <code>mode: 'serial'</code> only for rare tightly linked workflows where repeating setup across each test is genuinely prohibitive.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test.describe('independent parallel specs', () =&gt; {
  test.describe.configure({ mode: 'parallel' });

  test('spec A is self-contained with its own page state', async ({ page }) =&gt; {
    await page.setContent('&lt;h2&gt;Invoice #101&lt;/h2&gt;');
    await expect(page.getByRole('heading', { name: 'Invoice #101' })).toBeVisible();
    console.log('parallel A ok');
  });

  test('spec B is self-contained without depending on spec A', async ({ page }) =&gt; {
    await page.setContent('&lt;h2&gt;Invoice #102&lt;/h2&gt;');
    await expect(page.getByRole('heading', { name: 'Invoice #102' })).toBeVisible();
    console.log('parallel B ok');
  });
});

// Expected output:
// parallel A ok
// parallel B ok</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact scheduling unit (files vs tests under <code>fullyParallel</code>) and the blast radius of <code>mode: 'serial'</code> failures.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Wrapping 12 independent tests inside <code>mode: 'serial'</code> to skip writing fixtures, causing test 2's failure to hide results for tests 3–12.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When <code>fullyParallel: true</code> is enabled globally, can one specific multi-file run still contain a single <code>mode: 'default'</code> or <code>'serial'</code> block? (Yes—<code>test.describe.configure</code> overrides file scope.)
        </p>
      </article>

      <!-- PW-070 -->
      <article id="q-pw-070" data-question-id="PW-070" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">ci-sharding</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-070: How do <code>--shard=1/4</code>, the <code>blob</code> reporter, and <code>npx playwright merge-reports</code> unify distributed CI shards into one report?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Passing <code>--shard=N/Total</code> splits test execution deterministically across N parallel CI machines while outputting compact <code>blob-report/*.zip</code> artifacts via <code>--reporter=blob</code>. Once every shard completes, a downstream fan-in CI job downloads all blob artifacts and runs <code>npx playwright merge-reports --reporter html ./all-blob-reports</code> to synthesize one unified HTML/JUnit/trace report. Note that in Playwright <code>1.65+</code>, a shard receiving zero tests fails unless <code>--pass-with-no-tests</code> is passed.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          By default Playwright shards at file granularity (or test granularity with <code>fullyParallel</code>), so splitting one giant 200-test file across 4 shards without <code>fullyParallel: true</code> would put all 200 tests on shard 1 and leave shards 2–4 idle.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> Empty-shard failure behavior unless <code>--pass-with-no-tests</code> is passed added in Playwright <code>1.65</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-165</code>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { test, expect } from '@playwright/test';

test('demonstrates deterministic --shard=1/2 --list partitioning on a dummy project', async () =&gt; {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-shard-demo-'));
  const pwImport = JSON.stringify(path.resolve('node_modules/@playwright/test'));
  try {
    fs.writeFileSync(path.join(dir, 'alpha.spec.js'), \`const { test } = require(\${pwImport}); test('a1', () =&gt; {}); test('a2', () =&gt; {});\`);
    fs.writeFileSync(path.join(dir, 'beta.spec.js'), \`const { test } = require(\${pwImport}); test('b1', () =&gt; {}); test('b2', () =&gt; {});\`);

    const cli = path.resolve('node_modules/@playwright/test/cli.js');
    const out = execFileSync(process.execPath, [cli, 'test', '--shard=1/2', '--list'], { cwd: dir, encoding: 'utf8' });
    expect(out).toContain('Total: 2 tests in 1 file');
    console.log('shard 1/2 summary:', out.trim().split(/\\r?\\n/).pop());
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// Expected output:
// shard 1/2 summary: Total: 2 tests in 1 file</code></pre>
        <pre data-run="no-run" data-skip-reason="GitHub Actions workflow YAML for --shard, --reporter=blob, and merge-reports" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-yaml"># Matrix shards emit blob zips; merge-reports combines them after all shards finish
- run: npx playwright test --shard=\${{ matrix.shardIndex }}/\${{ matrix.shardTotal }} --reporter=blob --pass-with-no-tests
# Merge job:
- run: npx playwright merge-reports --reporter html ./all-blob-reports</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding blob reporter + <code>merge-reports</code> fan-in architecture, balanced shard granularity, and <code>--pass-with-no-tests</code> on filtered runs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Generating normal <code>html</code> reports directly on 4 parallel CI runners and overwriting the same artifact directory.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why must the fan-in job pass <code>if: \${{ !cancelled() }}</code> before running <code>merge-reports</code>?
        </p>
      </article>

      <!-- PW-071 -->
      <article id="q-pw-071" data-question-id="PW-071" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">parallelism</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-071: How do <code>--shuffle</code> and named Playwright test <code>lock</code>s uncover hidden test coupling vs coordinating intentionally shared resources?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Running suites with <code>--shuffle</code> randomizes execution order (with reproducible seed values printed in output) to flush out hidden test dependencies where Test B quietly relies on leftovers from Test A. When tests genuinely must serialize access to a scarce un-partitionable external service (such as one shared hardware payment terminal or billing sandbox), configure a named lock via <code>test.describe.configure({ lock: 'billing-gateway' })</code> (or <code>-exclusive-</code> naming) so only matching lock groups serialize while unrelated tests stay parallel.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice how named locks preserve 95% of suite concurrency compared to dialing global <code>workers: 1</code> just because two specs touch one non-cloneable integration endpoint.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> Named test <code>lock</code> (<code>-exclusive-</code>) added in <code>1.63</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-163</code>); <code>--shuffle</code> CLI flag and <code>test.describe.configure({ lock })</code> added in <code>1.64</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-164</code>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test.describe('shared billing sandbox queue', () =&gt; {
  // Serializes ONLY tests sharing this named lock across all workers
  test.describe.configure({ lock: 'billing-sandbox' });

  test('charges sandbox account sequentially cleanly', async ({ page }) =&gt; {
    await page.setContent('&lt;p id="tx"&gt;Settled&lt;/p&gt;');
    await expect(page.locator('#tx')).toHaveText('Settled');
    console.log('lock group completed:', await page.locator('#tx').textContent());
  });
});

// Expected output:
// lock group completed: Settled</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Proactively surfacing hidden order coupling with <code>--shuffle</code> and isolating scarce shared gateways via named locks instead of killing parallelism.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Prefixing test filenames <code>01_create.spec.ts</code>, <code>02_edit.spec.ts</code> to lock execution order instead of isolating each test.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When <code>--shuffle</code> reproduces a flaky failure locally, what CLI flag reproduces that exact shuffled ordering again? (<code>--shuffle=&lt;seed&gt;</code> using the seed printed in test output.)
        </p>
      </article>

      <!-- PW-072 -->
      <article id="q-pw-072" data-question-id="PW-072" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">projects-config</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-072: How do Playwright <code>projects</code> model cross-browser matrices, mobile emulation (<code>devices['iPhone 15']</code>), and scoped filtering cleanly?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> One <code>playwright.config.ts</code> defines a <code>projects</code> array where each entry spreads a Playwright preset (such as <code>...devices['Desktop Chrome']</code> or <code>...devices['iPhone 15']</code>), applies per-project overrides (<code>viewport</code>, <code>storageState</code>, option fixtures), and narrows execution via <code>testMatch</code>, <code>testIgnore</code>, or <code>grep: /@mobile/</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Running a fast Chromium-only + Mobile-Viewport matrix on PRs and full Desktop Safari (WebKit) / Firefox nightly avoids slow PR queues while still catching WebKit-specific layout or date-picker bugs before release.
        </p>
        <pre data-run="no-run" data-skip-reason="Multi-project playwright.config.ts reference targeting chromium, firefox, webkit, and device profiles" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 15'] }, grep: /@responsive/ },
  ],
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Using declarative <code>projects</code> + built-in <code>devices</code> profiles and tags instead of forked configs or raw mobile pixel overrides.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Duplicating 4 separate config files or thinking <code>page.setViewportSize({ width: 390, height: 844 })</code> alone enables mobile touch events and WebKit user-agent behavior.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Remember Safari on iOS runs WebKit; does <code>devices['iPhone 15']</code> emulate desktop Chromium's blink renderer or real WebKit rendering? (When paired with <code>defaultBrowserType: 'webkit'</code> built into Playwright's device descriptor, it launches real WebKit!)
        </p>
      </article>

      <!-- PW-073 -->
      <article id="q-pw-073" data-question-id="PW-073" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">visual-testing</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-073: Show how visual assertions (<code>toHaveScreenshot</code>) avoid flakiness, and why macOS baselines fail in Linux Docker CI.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>await expect(page).toHaveScreenshot(...)</code> compares live browser renders pixel-by-pixel against committed baselines, so font rasterization, subpixel anti-aliasing, and scrollbar differences between macOS Retina and headless Linux break assertions immediately. Generate visual baselines inside the matching official Linux Docker image (<code>mcr.microsoft.com/playwright:v1.66.x-noble</code>), freeze motion with <code>animations: 'disabled'</code>, and hide volatile clocks or counters via <code>mask: [...]</code> instead of inflating <code>maxDiffPixelRatio</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Playwright's built-in <code>animations: 'disabled'</code> fast-forwards finite CSS transitions/animations cleanly and masks specified locators with a solid colored box before computing the diff buffer (and supports WebP via snapshot options in <code>1.64+</code>).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('screenshot stabilizes dynamic timestamps via mask and disabled animations', async ({ page }) =&gt; {
  await page.setContent(\`
    &lt;style&gt;.card { padding: 16px; transition: opacity 200ms; }&lt;/style&gt;
    &lt;section class="card"&gt;
      &lt;h2&gt;Monthly Report&lt;/h2&gt;
      &lt;time class="clock"&gt;12:04:55 UTC&lt;/time&gt;
    &lt;/section&gt;
  \`);

  // Mask volatile timestamps + pause CSS transitions cleanly before comparing/capturing
  const buf = await page.locator('.card').screenshot({
    animations: 'disabled',
    mask: [page.locator('.clock')],
  });

  expect(buf.byteLength).toBeGreaterThan(200);
  console.log('masked PNG captured:', buf.byteLength &gt; 200);
});

// Expected output:
// masked PNG captured: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Cross-OS font rendering awareness (Linux Docker parity), targeted <code>mask</code> usage, and disabling animations cleanly rather than masking bugs with high tolerances.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Updating snapshots on a MacBook Pro and setting <code>maxDiffPixelRatio: 0.20</code> so Linux CI stops failing (missing real regressions!).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How can a team regenerate Linux visual baselines on PRs cleanly without requiring every macOS developer to run Docker locally? (A GitHub Actions manual/comment workflow running inside Playwright's Docker image commits updated snapshots back to the PR branch.)
        </p>
      </article>

      <!-- PW-074 -->
      <article id="q-pw-074" data-question-id="PW-074" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">parameterized-tests</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-074: How do you structure data-driven / parameterized tests in Playwright (unique titles, isolation, and avoiding loop pitfalls)?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Loop over a synchronous dataset table at module collection time to register one separate <code>test(\`...\${caseName}\`, ...)</code> per case with a guaranteed <strong>unique test title</strong>. Registering each dataset entry as its own Playwright test gives independent retries, isolated cookies/pages, and clear individual failure lines in HTML reports—unlike packing 15 assertions inside one giant <code>for</code> loop inside a single <code>test()</code> where row #2 throws and aborts rows #3–#15.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Never try to load asynchronous DB datasets dynamically <em>inside</em> a loop that calls <code>test()</code>, because Playwright requires all test definitions to register synchronously during file discovery before fixtures run.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

const PLAN_CASES = [
  { role: 'viewer', expectedBadge: 'Read-only' },
  { role: 'editor', expectedBadge: 'Can edit' },
  { role: 'admin', expectedBadge: 'Full access' },
] as const;

for (const { role, expectedBadge } of PLAN_CASES) {
  test(\`renders exact capability badge for role: \${role}\`, async ({ page }) =&gt; {
    await page.setContent(\`&lt;span data-role="\${role}"&gt;\${expectedBadge}&lt;/span&gt;\`);
    await expect(page.locator(\`[data-role="\${role}"]\`)).toHaveText(expectedBadge);
    console.log(\`\${role} -&gt; \${expectedBadge}\`);
  });
}

// Expected output:
// viewer -&gt; Read-only
// editor -&gt; Can edit
// admin -&gt; Full access</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Per-case test isolation, guaranteed unique parameterized titles, and understanding synchronous registration vs async fixture setup.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Generating duplicate test titles (Playwright throws a duplicate title error) or running all matrix inputs sequentially inside one fragile <code>test()</code> body.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When testing 40 nearly identical rows where launching 40 fresh browser pages is too slow, how does grouping assertions with <code>expect.soft()</code> inside one loop mitigate early exit—and when is API/unit testing a better fit anyway?
        </p>
      </article>

      <!-- PW-075 -->
      <article id="q-pw-075" data-question-id="PW-075" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">accessibility</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-075: How do you run automated WCAG audits with <code>@axe-core/playwright</code>, and what accessibility bugs can automated rules <em>never</em> catch?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Inject <code>new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()</code> after reaching meaningful UI states (like opened modals, populated tables, or validation-error states) and assert <code>expect(results.violations).toEqual([])</code>. However, automated axe rules typically catch structural issues (contrast, missing <code>label</code>s, bad ARIA attributes) and can <strong>never</strong> verify whether a tab order makes logical sense, whether keyboard traps break Esc navigation, or whether an image's <code>alt</code> description actually conveys useful meaning.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Combine <code>AxeBuilder</code> scans inside a clean shared test fixture with explicit Playwright keyboard tests (<code>page.keyboard.press('Tab')</code>, <code>Escape</code> returning focus to trigger buttons, and <code>toBeFocused()</code> assertions).
        </p>
        <pre data-run="no-run" data-skip-reason="Requires optional @axe-core/playwright dependency not installed in repo package.json" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('checkout modal satisfies WCAG 2.1 AA automated scan', async ({ page }) =&gt; {
  await page.goto('/checkout');
  await page.getByRole('button', { name: 'Apply Coupon' }).click();

  const results = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Scoped WCAG scans after dynamic transitions plus realistic limits of automated static/DOM accessibility audits vs keyboard UX tests.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming zero violations from <code>AxeBuilder</code> guarantees full WCAG compliance without manual screen-reader or keyboard focus checks.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When auditing a legacy dashboard while fixing issues gradually, how does fingerprinting violations cleanly avoid breaking new PRs silently? (Assert known violation rules explicitly or inspect diff via test attachments while blocking new violations.)
        </p>
      </article>

      <!-- PW-076 -->
      <article id="q-pw-076" data-question-id="PW-076" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">accessibility</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-076: How does <code>await expect(locator).toMatchAriaSnapshot(...)</code> test accessibility trees without brittle HTML snapshot churn?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>toMatchAriaSnapshot()</code> serializes an element's live WAI-ARIA semantic tree into concise YAML lines (roles, headings, levels, links, buttons, and accessible names) and asserts against it with full web-first auto-retrying. Unlike fragile <code>.innerHTML</code> snapshots that break whenever a Tailwind class or wrapper <code>&lt;div&gt;</code> changes, ARIA snapshots pass across pure styling refactors and fail immediately if semantic roles or heading levels regress.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Inline YAML templates also support regex matchers (like <code>/\\d+ items/</code>) for dynamic counters and partial subtree matching.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> <code>toMatchAriaSnapshot()</code> added in Playwright <code>1.49</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-149</code>); external <code>.aria.yml</code> template matching added in <code>1.50</code>, and <code>AbortSignal</code> option in <code>1.62</code>.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('toMatchAriaSnapshot validates semantic structure cleanly across CSS changes', async ({ page }) =&gt; {
  await page.setContent(\`
    &lt;nav aria-label="Account Menu" class="flex gap-4 p-2 rounded"&gt;
      &lt;h2&gt;Workspace&lt;/h2&gt;
      &lt;ul&gt;
        &lt;li&gt;&lt;a href="/billing"&gt;Billing&lt;/a&gt;&lt;/li&gt;
        &lt;li&gt;&lt;button&gt;Sign out&lt;/button&gt;&lt;/li&gt;
      &lt;/ul&gt;
    &lt;/nav&gt;
  \`);

  await expect(page.getByRole('navigation', { name: 'Account Menu' })).toMatchAriaSnapshot(\`
    - navigation "Account Menu":
      - heading "Workspace" [level=2]
      - list:
        - listitem:
          - link "Billing"
        - listitem:
          - button "Sign out"
  \`);

  console.log('aria snapshot matched: true');
});

// Expected output:
// aria snapshot matched: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Testing semantic accessibility structure resiliently while ignoring CSS wrapper noise, using inline YAML and regex support.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Snapshotting raw <code>expect(await el.innerHTML()).toMatchSnapshot()</code>, creating noise on every UI styling tweak.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How can a team generate the initial YAML baseline quickly for an existing complex navigation bar without writing every line by hand? (<code>await locator.ariaSnapshot()</code> or Codegen / Trace Viewer snapshot generator.)
        </p>
      </article>

      <!-- PW-077 -->
      <article id="q-pw-077" data-question-id="PW-077" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">ci-sharding</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-077: In GitHub Actions CI, how should you configure Playwright workers, browser installation, Node versions, and HTML/trace artifacts?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Install only the browsers your PR job runs (e.g., <code>npx playwright install --with-deps chromium</code> instead of all 3 engines), skip caching Playwright's multi-hundred-MB browser cache across runners (downloading clean binaries is usually faster than GitHub cache unzip), size CI <code>workers</code> realistically to runner vCPUs (such as <code>2</code>–<code>4</code>), pin Node <code>22</code>/<code>24</code>/<code>26</code> (Playwright <code>1.65+</code> floor), and upload <code>playwright-report/</code> with <code>if: \${{ !cancelled() }}</code> so failing runs still upload debug traces!
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also configure <code>forbidOnly: !!process.env.CI</code> in <code>playwright.config.ts</code> so someone accidentally committing <code>test.only(...)</code> fails CI loudly instead of silently skipping 99% of your suite.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200">
          <strong>Compatibility:</strong> Playwright <code>1.65+</code> dropped Node.js 20 support and requires Node.js <code>22</code>, <code>24</code>, or <code>26</code> (verified 2027-01-01 via <code>https://playwright.dev/docs/release-notes#version-165</code>).
        </p>
        <pre data-run="no-run" data-skip-reason="GitHub Actions CI workflow YAML configuration" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-yaml">steps:
  - uses: actions/setup-node@v4
    with: { node-version: '22', cache: 'npm' }
  - run: npm ci
  - run: npx playwright install --with-deps chromium
  - run: npx playwright test
  - uses: actions/upload-artifact@v4
    if: \${{ !cancelled() }}
    with: { name: playwright-report, path: playwright-report/, retention-days: 7 }</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Practical CI runtime tuning, <code>!cancelled()</code> artifact collection on failure, targeted browser downloads, and Node version compatibility.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Downloading WebKit + Firefox in Chromium-only PR jobs, omitting <code>if: \${{ !cancelled() }}</code> (uploading reports only when green!), or leaving Node 20 pinned on Playwright <code>1.65+</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is Playwright's official Docker container image often faster in CI than running <code>install --with-deps</code> on bare Ubuntu runners?
        </p>
      </article>

      <!-- PW-078 -->
      <article id="q-pw-078" data-question-id="PW-078" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">ci-docker</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-078: Inside Docker (<code>mcr.microsoft.com/playwright</code>), why must <code>--ipc=host</code> (or <code>--shm-size</code>) and matched npm/Docker image versions be configured?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Docker limits container <code>/dev/shm</code> (shared memory) to <code>64MB</code> by default—causing Chromium renderer tabs to crash unpredictably under heavy SPAs or multi-tab runs with <code>Target crashed</code> unless you pass <code>--ipc=host</code> (recommended) or enlarge shared memory (e.g., <code>--shm-size=1gb</code>). Additionally, the Docker image tag (such as <code>v1.66.1-noble</code>) must match your project's exact <code>@playwright/test</code> package version so preinstalled system browser binaries align without redownloading mismatches at runtime.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Running Playwright containers with <code>--init</code> also cleans up zombie Chrome subprocesses reliably if a container or job step cancels mid-execution.
        </p>
        <pre data-run="no-run" data-skip-reason="Docker container CLI invocation requiring Linux host runtime" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-bash">docker run --rm --init --ipc=host -v "\$(pwd)":/work -w /work \\
  mcr.microsoft.com/playwright:v1.66.1-noble npx playwright test</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing Docker's 64MB <code>/dev/shm</code> renderer crash trap and pinning exact Playwright npm vs container binary tags.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Raising Playwright timeouts or shrinking CI workers to 1 when Chromium throws <code>Target page, context or browser has been closed</code> due to shared memory exhaustion.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> In security-hardened Kubernetes clusters where <code>hostIPC</code> is banned by pod security policies, how do you enlarge shared memory cleanly? (Mount an <code>emptyDir</code> volume backed by <code>medium: Memory</code> at <code>/dev/shm</code>.)
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 3: REAL-WORLD DEBUGGING SCENARIOS & EXERCISES       -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="real-world-debugging-scenarios" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Real-World Debugging Scenarios &amp; Implementation Exercises (PW-079–PW-090)
      </h2>

      <!-- PW-079 -->
      <article id="q-pw-079" data-question-id="PW-079" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-079: Scenario: A test clicks "Add to Cart" right after <code>page.goto()</code> on a React/Next.js SSR page; the click succeeds, yet nothing happens. Diagnose and fix.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Server-side rendering streams the raw HTML <code>&lt;button&gt;</code> immediately, so Playwright sees it visible, stable, and enabled—and clicks it <em>before</em> the client JS bundle finishes executing and attaching React's event listeners (hydration mismatch / pre-hydration click). Fix it by disabling the button until hydrated (or exposing an observable readiness attribute like <code>data-hydrated="true"</code>) OR retrying the click/outcome pair cleanly with <code>toPass()</code>—never with blind <code>waitForTimeout()</code> sleeps.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Disabling interactive controls until hydration or awaiting an observable app readiness signal makes both real slow-3G users and Playwright tests immune to dropped clicks.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

declare global {
  interface Window {
    __hydrateApp?: () =&gt; void;
  }
}

test('waits for hydration readiness instead of clicking dead SSR HTML', async ({ page }) =&gt; {
  await page.setContent(\`
    &lt;!-- SSR outputs button immediately before JS bundle wires listeners --&gt;
    &lt;button id="add" data-hydrated="false"&gt;Add to Cart&lt;/button&gt;
    &lt;span id="cart"&gt;0&lt;/span&gt;
    &lt;script&gt;
      window.__hydrateApp = () =&gt; {
        const btn = document.getElementById('add');
        btn.onclick = () =&gt; {
          document.getElementById('cart').textContent = '1';
        };
        btn.dataset.hydrated = 'true';
      };
    &lt;/script&gt;
  \`);

  const addBtn = page.getByRole('button', { name: 'Add to Cart' });
  // Trigger controlled client hydration (simulating bundle finish)
  await page.evaluate(() =&gt; window.__hydrateApp?.());

  // Wait for observable hydration readiness rather than guessing a timeout
  await expect(addBtn).toHaveAttribute('data-hydrated', 'true');
  await addBtn.click();
  await expect(page.locator('#cart')).toHaveText('1');

  console.log('cart after hydration:', await page.locator('#cart').textContent());
});

// Expected output:
// cart after hydration: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing HTML visibility from JS listener attachment in SSR apps and eliminating dropped clicks cleanly without arbitrary sleeps.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Blaming Playwright's actionability checks or adding <code>await page.waitForTimeout(2000)</code> after every <code>goto()</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If you cannot modify the app's source HTML to add <code>data-hydrated</code>, how does wrapping <code>click()</code> + <code>expect(cart).toHaveText('1')</code> inside <code>expect(...).toPass()</code> help—and when is clicking an idempotent action safe to retry?
        </p>
      </article>

      <!-- PW-080 -->
      <article id="q-pw-080" data-question-id="PW-080" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-080: Scenario: A test suite passes locally with <code>--workers=1</code> yet flakes intermittently under CI <code>--workers=4</code> on a shared search/delete dashboard. Diagnose and isolate.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> When two concurrent workers query and delete shared records (such as clicking "Delete" on the top row titled <code>"Test Item"</code>), Worker 2 deletes or hides the row right before Worker 1 asserts it exists. Isolate every test with unique seeded records (e.g., <code>crypto.randomUUID()</code> prefixes or <code>testInfo.parallelIndex</code> namespaces), scope searches/locators strictly to that test's own record name, and verify concurrency resilience locally with <code>--repeat-each=10 --workers=4 --shuffle</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Never resort to permanently hardcoding <code>workers: 1</code> in <code>playwright.config.ts</code>—that hides concurrency bugs in staging and quadruples CI execution time.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import crypto from 'node:crypto';
import { test, expect } from '@playwright/test';

test('isolates CRUD records by unique prefix instead of mutating shared rows', async ({ page, request }) =&gt; {
  const store = new Set(['Shared Legacy Row']);
  const server = http.createServer((req, res) =&gt; {
    const u = new URL(req.url!, 'http://127.0.0.1');
    if (req.method === 'POST' &amp;&amp; u.pathname === '/api/items') {
      store.add(u.searchParams.get('name')!);
      res.end('ok');
      return;
    }
    if (req.method === 'DELETE' &amp;&amp; u.pathname === '/api/items') {
      store.delete(u.searchParams.get('name')!);
      res.end('deleted');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`&lt;ul&gt;\${[...store].map((n) =&gt; \`&lt;li&gt;\${n}&lt;/li&gt;\`).join('')}&lt;/ul&gt;\`);
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };
  const base = \`http://127.0.0.1:\${port}\`;
  const uniqueName = \`Order-\${crypto.randomUUID().slice(0, 8)}\`;

  try {
    await request.post(\`\${base}/api/items?name=\${encodeURIComponent(uniqueName)}\`);
    await page.goto(base);
    await expect(page.getByRole('listitem').filter({ hasText: uniqueName })).toBeVisible();

    await request.delete(\`\${base}/api/items?name=\${encodeURIComponent(uniqueName)}\`);
    await page.reload();
    await expect(page.getByRole('listitem').filter({ hasText: uniqueName })).toHaveCount(0);
    await expect(page.getByRole('listitem').filter({ hasText: 'Shared Legacy Row' })).toBeVisible();

    console.log('isolated cleanup preserved siblings:', await page.getByRole('listitem').textContent());
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// isolated cleanup preserved siblings: Shared Legacy Row</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Designing parallel-safe synthetic entity isolation and proving fixes systematically with high-repeat multi-worker runs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Locking <code>workers: 1</code> permanently in CI instead of giving each test its own uniquely scoped records.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When one worker crashes halfway through a test before cleanup runs, how do you prevent orphaned UUID test rows from piling up in staging databases over weeks? (Tag created entities with timestamps or run a periodic sweep / teardown cleanup.)
        </p>
      </article>

      <!-- PW-081 -->
      <article id="q-pw-081" data-question-id="PW-081" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-081: Scenario: You register <code>page.route('**/api/catalog', ...)</code> before <code>page.goto()</code>, yet an offline Service Worker serves cached responses and your mock never fires. Diagnose and fix.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Registered Service Workers run inside the browser origin and intercept <code>fetch()</code> events <em>before</em> requests leave for Playwright's network interception layer when cached offline (or unless routed via experimental context service-worker settings). Setting <code>serviceWorkers: 'block'</code> inside <code>test.use(...)</code> or <code>browser.newContext({ serviceWorkers: 'block' })</code> stops Service Workers from registering during tests so every <code>page.route()</code> mock intercepts traffic reliably.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Use <code>serviceWorkers: 'block'</code> across general feature tests and reserve a dedicated offline/PWA test suite with default <code>'allow'</code> when deliberately testing Service Worker caching behavior itself.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('blocking serviceWorkers guarantees page.route intercepts cleanly', async ({ browser }) =&gt; {
  const server = http.createServer((req, res) =&gt; {
    if (req.url === '/sw.js') {
      res.setHeader('Content-Type', 'application/javascript');
      res.end('self.addEventListener("fetch", (e) =&gt; e.respondWith(new Response("from-sw")));');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;div id="data"&gt;&lt;/div&gt;
      &lt;script&gt;
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.register('/sw.js').catch(() =&gt; {});
        }
        fetch('/api/catalog').then((r) =&gt; r.text()).then((t) =&gt; {
          document.getElementById('data').textContent = t;
        });
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };

  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  try {
    const page = await ctx.newPage();
    await page.route('**/api/catalog', (route) =&gt; route.fulfill({ body: 'from-playwright-route' }));
    await page.goto(\`http://127.0.0.1:\${port}\`);

    await expect(page.locator('#data')).toHaveText('from-playwright-route');
    console.log('intercepted text:', await page.locator('#data').textContent());
  } finally {
    await ctx.close();
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// intercepted text: from-playwright-route</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding Service Worker fetch interception ordering vs CDP/Playwright routing and solving cleanly with <code>serviceWorkers: 'block'</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Disabling PWA Service Workers in production builds just so E2E mocks run cleanly, or assuming <code>page.route</code> always overrides SW cache hits.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When testing a PWA offline banner directly, why does Playwright expose <code>context.setOffline(true)</code> while keeping <code>serviceWorkers: 'allow'</code>?
        </p>
      </article>

      <!-- PW-082 -->
      <article id="q-pw-082" data-question-id="PW-082" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">test-data</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-082: Scenario: A signup suite fails intermittently with <code>409 Conflict</code> duplicate-email errors when PR previews share one staging DB. Design a resilient test-data factory &amp; cleanup strategy.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Replace hardcoded emails like <code>test@example.com</code> with a deterministic synthetic data factory combining <code>crypto.randomUUID()</code> + environment/worker prefixes inside a Playwright fixture, and register guaranteed cleanup in a <code>finally</code> block (calling an admin cleanup endpoint) after <code>await use(user)</code>. Never run global <code>DELETE FROM users</code> sweeps across a shared staging DB while sibling PR previews are running simultaneously.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Tagging synthetic accounts with a recognizable domain or prefix (such as <code>+e2e-&lt;uuid&gt;@test.example</code>) also allows safe nightly garbage-collection scripts to prune leftover records older than 24 hours without risking seeded demo accounts.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import crypto from 'node:crypto';
import { test as base, expect } from '@playwright/test';

const dbUsers = new Set&lt;string&gt;();

const test = base.extend&lt;{ apiServerUrl: string; uniqueUserEmail: string }&gt;({
  apiServerUrl: async ({}, use) =&gt; {
    const srv = http.createServer((req, res) =&gt; {
      const u = new URL(req.url!, 'http://127.0.0.1');
      const em = u.searchParams.get('email') || '';
      if (req.method === 'POST') {
        res.statusCode = dbUsers.has(em) ? 409 : 201;
        dbUsers.add(em);
        res.end(res.statusCode === 201 ? 'created' : 'conflict');
        return;
      }
      if (req.method === 'DELETE') {
        dbUsers.delete(em);
        res.end('deleted');
      }
    });
    await new Promise&lt;void&gt;((r) =&gt; srv.listen(0, '127.0.0.1', r));
    const { port } = srv.address() as { port: number };
    try {
      await use(\`http://127.0.0.1:\${port}\`);
    } finally {
      await new Promise&lt;void&gt;((r) =&gt; srv.close(() =&gt; r()));
    }
  },
  uniqueUserEmail: async ({ request, apiServerUrl }, use) =&gt; {
    const email = \`e2e-\${crypto.randomUUID().slice(0, 8)}@staging.test\`;
    try {
      await use(email);
    } finally {
      await request.delete(\`\${apiServerUrl}/api/users?email=\${encodeURIComponent(email)}\`);
      console.log('teardown cleaned db size:', dbUsers.size);
    }
  },
});

test('prevents 409 collisions across concurrent runs and cleans up in teardown', async ({
  request,
  apiServerUrl,
  uniqueUserEmail,
}) =&gt; {
  const res = await request.post(\`\${apiServerUrl}/api/users?email=\${encodeURIComponent(uniqueUserEmail)}\`);
  expect(res.status()).toBe(201);
  console.log('signup status:', res.status(), 'active db count:', dbUsers.size);
});

// Expected output:
// signup status: 201 active db count: 1
// teardown cleaned db size: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Stateless parallel-safe synthetic factories, fixture teardown cleanup, and zero destructive global DB truncation on shared environments.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Reusing static <code>"qa@example.com"</code> everywhere or deleting all rows in <code>globalSetup</code> while multiple PR builds run against the same staging database.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When testing duplicate-email validation error UI directly, how do you trigger a reliable <code>409</code> without depending on another unrelated test? (Create your own two unique accounts cleanly inside that test!)
        </p>
      </article>

      <!-- PW-083 -->
      <article id="q-pw-083" data-question-id="PW-083" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-083: Scenario: After adding <code>page.route('**/api/profile', ...)</code>, a cross-origin API call crashes with CORS preflight errors. Diagnose why.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>page.route(pattern, ...)</code> intercepts <strong>every HTTP method</strong> matching that URL pattern—including browser-emitted <code>OPTIONS</code> CORS preflight requests! If your handler fulfills <code>OPTIONS</code> with <code>200 JSON</code> missing <code>Access-Control-Allow-Origin</code> / <code>Access-Control-Allow-Headers</code> (or passes a custom mocked response without CORS headers to a cross-origin page), Chromium blocks the real <code>GET</code>/<code>POST</code> call with a CORS error. Guard methods explicitly inside your handler (handling <code>OPTIONS</code> cleanly or adding matching CORS headers).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep the same precaution in mind when mocking GraphQL/JSON errors so browser JavaScript still receives readable status payloads instead of opaque network CORS aborts.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import { test, expect } from '@playwright/test';

test('handles CORS preflight OPTIONS properly inside cross-origin page.route mock', async ({ page }) =&gt; {
  const uiServer = http.createServer((req, res) =&gt; {
    res.setHeader('Content-Type', 'text/html');
    res.end('&lt;div id="profile"&gt;&lt;/div&gt;');
  });
  await new Promise&lt;void&gt;((r) =&gt; uiServer.listen(0, '127.0.0.1', r));
  const { port: uiPort } = uiServer.address() as { port: number };
  const apiOrigin = \`http://localhost:\${uiPort + 1}\`; // distinct cross-origin target

  try {
    await page.route(\`\${apiOrigin}/api/profile\`, async (route) =&gt; {
      const cors = {
        'access-control-allow-origin': \`http://127.0.0.1:\${uiPort}\`,
        'access-control-allow-headers': 'x-role',
      };
      if (route.request().method() === 'OPTIONS') {
        await route.fulfill({ status: 204, headers: cors });
        return;
      }
      await route.fulfill({ status: 200, headers: cors, json: { role: 'staff' } });
    });

    await page.goto(\`http://127.0.0.1:\${uiPort}\`);
    const role = await page.evaluate(async (target) =&gt; {
      const r = await fetch(target, { headers: { 'x-role': 'check' } });
      return (await r.json()).role;
    }, \`\${apiOrigin}/api/profile\`);

    expect(role).toBe('staff');
    console.log('cross-origin mocked role:', role);
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; uiServer.close(() =&gt; r()));
  }
});

// Expected output:
// cross-origin mocked role: staff</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding that Playwright mocks see preflight <code>OPTIONS</code> calls and must return matching CORS headers on cross-origin routes.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Launching Chromium with insecure <code>--disable-web-security</code> flags rather than returning proper <code>OPTIONS</code> / CORS response headers.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When mocking a response with <code>credentials: 'include'</code>, why does returning <code>Access-Control-Allow-Origin: *</code> still fail CORS checks? (Browsers require the exact origin string plus <code>Access-Control-Allow-Credentials: true</code>.)
        </p>
      </article>

      <!-- PW-084 -->
      <article id="q-pw-084" data-question-id="PW-084" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-084: Scenario: Tests pass all assertions and then crash during teardown with <code>Target page, context or browser has been closed</code>. Trace the un-awaited async bug.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Missing an <code>await</code> on a Playwright action, web-first assertion, or async <code>page.route()</code> fulfillment lets that Promise stay pending in the background after the test function returns. Playwright immediately closes the test's <code>BrowserContext</code>/<code>Page</code> on return, causing the dangling command to reject with <code>Target page, context or browser has been closed</code>. Enforce <code>@typescript-eslint/no-floating-promises</code> in ESLint to catch every missing <code>await</code> at compile/lint time.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A particularly sneaky culprit is writing <code>page.on('request', async () =&gt; ...)</code> or triggering an async cleanup inside <code>forEach(async (...) =&gt; ...)</code> (which fires promises sequentially/concurrently without awaiting any of them—always use <code>for..of</code> with <code>await</code>!).
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('awaits every async step cleanly with for..of instead of floating async forEach', async ({ page }) =&gt; {
  await page.setContent('&lt;input id="a" /&gt;&lt;input id="b" /&gt;');

  // Safe: for..of awaits every fill before test exits and closes page context
  // Anti-pattern: ['#a', '#b'].forEach(async (sel) =&gt; page.locator(sel).fill('done'))
  for (const [id, val] of [['#a', 'first'], ['#b', 'second']] as const) {
    await page.locator(id).fill(val);
  }

  await expect(page.locator('#a')).toHaveValue('first');
  await expect(page.locator('#b')).toHaveValue('second');
  console.log('awaited values:', await page.locator('#a').inputValue(), await page.locator('#b').inputValue());
});

// Expected output:
// awaited values: first second</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Spotting floating promises (<code>forEach(async ...)</code>, un-awaited <code>expect(...)</code>, background route fulfillment) and automating prevention with TypeScript lint rules.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Blaming Chromium stability or dropping <code>waitForTimeout(500)</code> at the bottom of tests instead of hunting down missing <code>await</code> keywords.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How can a slow-resolving background XHR inside <code>route.fulfill()</code> reject mid-teardown even when all assertions used <code>await</code>?
        </p>
      </article>

      <!-- PW-085 -->
      <article id="q-pw-085" data-question-id="PW-085" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-085: Scenario: A suite selects login accounts using <code>users[testInfo.workerIndex]</code>; clean runs pass, yet one earlier failure makes all later tests throw <code>undefined</code>. Diagnose and fix.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>testInfo.workerIndex</code> is a <strong>monotonically increasing counter</strong> of total worker processes ever spawned in the run—so when Worker 1 fails a test on <code>workers: 4</code>, Playwright tears down Worker 1 and spawns replacement Worker 4, Worker 5, and beyond, causing <code>users[testInfo.workerIndex]</code> to index past the end of your 4-user array! Use <code>testInfo.parallelIndex</code> instead, which stays strictly bounded between <code>0</code> and <code>workers - 1</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Pairing <code>testInfo.parallelIndex % POOL.length</code> adds a defensive safety net even when CI overrides <code>--workers</code> to a higher value temporarily.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

const ACCOUNT_POOL = ['qa-slot-0@app.test', 'qa-slot-1@app.test', 'qa-slot-2@app.test', 'qa-slot-3@app.test'];

test('indexes account pools strictly by parallelIndex instead of unbounded workerIndex', async ({}, testInfo) =&gt; {
  // workerIndex grows monotonically after restarts; parallelIndex is always 0 .. workers-1
  const slot = testInfo.parallelIndex;
  const selected = ACCOUNT_POOL[slot % ACCOUNT_POOL.length];

  expect(slot).toBeGreaterThanOrEqual(0);
  expect(slot).toBeLessThan(testInfo.config.workers);
  expect(selected).toBeTruthy();

  console.log('bounded parallelIndex in pool:', slot &lt; ACCOUNT_POOL.length, 'has account:', Boolean(selected));
});

// Expected output:
// bounded parallelIndex in pool: true has account: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing exact difference between unbounded <code>workerIndex</code> vs concurrency-slot <code>parallelIndex</code> after failure-induced worker respawns.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Hardcoding 50 spare test accounts hoping <code>workerIndex</code> never climbs past 50 in a bad run.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When naming per-worker trace files or temporary directories for post-mortem debugging, which index keeps filenames unique without overwriting? (<code>workerIndex</code>!)
        </p>
      </article>

      <!-- PW-086 -->
      <article id="q-pw-086" data-question-id="PW-086" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-086: Scenario: A suite shares one manual <code>let page</code> in <code>test.beforeAll</code> to "save login time"; Test #3 leaves a modal open, breaking Tests #4–#6. Fix it properly.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Storing a shared <code>page</code> inside <code>beforeAll</code> destroys Playwright's automatic per-test <code>BrowserContext</code> isolation: cookies, URL paths, half-filled inputs, and leftover modals leak directly between specs. Delete the shared <code>beforeAll</code> page entirely, request Playwright's built-in per-test <code>{ page }</code> fixture so every test gets a fresh clean tab in milliseconds, and save login time via <code>storageState</code> setup authentication instead.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Per-test contexts also let tests run under <code>fullyParallel: true</code> later without rewriting the entire suite.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

const UI = '&lt;button onclick="document.getElementById(\\'m\\').showModal()"&gt;Open Modal&lt;/button&gt;&lt;dialog id="m"&gt;Settings&lt;/dialog&gt;';

// Safe: storageState carries fast auth while each test receives a fresh isolated page
test('test 1 opens modal cleanly without leaking DOM state', async ({ page }) =&gt; {
  await page.setContent(UI);
  await page.getByRole('button', { name: 'Open Modal' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  console.log('t1 dialog visible:', await page.getByRole('dialog').isVisible());
});

test('test 2 starts with fresh clean page (zero leaked modals)', async ({ page }) =&gt; {
  await page.setContent(UI);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  console.log('t2 clean modal count:', await page.getByRole('dialog').count());
});

// Expected output:
// t1 dialog visible: true
// t2 clean modal count: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Refusing brittle <code>beforeAll</code> page sharing and replacing it properly with <code>storageState</code> + isolated per-test <code>{ page }</code> contexts.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Keeping the shared <code>beforeAll</code> tab and adding fragile <code>page.keyboard.press('Escape')</code> cleanup loops in <code>afterEach</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How long does creating a fresh <code>BrowserContext</code> inside an already-running browser typically take compared to navigating back and cleaning UI state? (Roughly a few milliseconds!)
        </p>
      </article>

      <!-- PW-087 -->
      <article id="q-pw-087" data-question-id="PW-087" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-087: Scenario: Clicking "Pay Now" opens a third-party popup that redirects and closes faster than <code>popup.waitForLoadState()</code> completes, throwing <code>Target closed</code>. How do you make it resilient?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> External OAuth/SSO or payment callbacks often verify an existing session cookie, post a message back to <code>window.opener</code>, and call <code>window.close()</code> immediately—so awaiting <code>popup.waitForLoadState()</code> races against popup destruction. Instead of inspecting transient DOM inside a self-closing popup, register the <code>popup</code> / <code>close</code> listeners defensively before clicking and assert the real outcome on the <strong>opener <code>page</code></strong> (redirect URL, callback API response, or updated balance).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          If you must interact inside a multi-step checkout popup, wait explicitly for <code>await popup.waitForEvent('close')</code> <em>when</em> clicking its final Confirm button rather than calling assertions on <code>popup</code> afterwards.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Flow Type</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Resilient Synchronization Pattern</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Auto-Closing SSO Popup</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Skip <code>popup.waitForLoadState()</code>; register <code>popup</code> safely (optional close wait) and assert authenticated state on opener <code>page</code></td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Interactive Card/Consent Popup</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Click inside <code>popup</code>, await <code>popup.waitForEvent('close')</code> during final submit, then assert opener UI updates</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Synchronizing on the durable parent-window callback result and anticipating browser window destruction cleanly.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Asserting <code>popup.getByText('Redirecting...')</code> unconditionally on a popup that closes itself in 20ms.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When third-party payment popups rely on external CAPTCHAs or 3DS challenges, how do teams isolate them cleanly in CI? (Use provider sandbox keys/webhooks or contract tests for E2E while running full gateway flows against official test cards only.)
        </p>
      </article>

      <!-- PW-088 -->
      <article id="q-pw-088" data-question-id="PW-088" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-088: Scenario: A button inside a sliding CSS drawer fails with <code>element is not stable</code> or gets clicked mid-slide. Compare fixing animations cleanly vs <code>force: true</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Playwright checks element stability by waiting for two consecutive browser animation frames at identical bounding coordinates before dispatching a click; long slow CI transitions can exceed tight timeouts or hit targets cleanly only after completion. Configure <code>reducedMotion: 'reduce'</code> inside <code>use</code> / <code>newContext()</code> (pair with <code>@media (prefers-reduced-motion: reduce)</code> CSS), or await the drawer's settled post-transition attribute/state—never slap <code>{ force: true }</code> onto moving targets, which clicks the wrong coordinates mid-flight!
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Bonus win: honoring <code>prefers-reduced-motion: reduce</code> simultaneously improves real-world vestibular accessibility for users in production.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import { test, expect } from '@playwright/test';

test('reducedMotion eliminates sliding drawer instability without force: true', async ({ browser }) =&gt; {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  try {
    const page = await ctx.newPage();
    await page.setContent(\`
      &lt;style&gt;
        .drawer { transform: translateX(-200px); transition: transform 800ms linear; }
        .drawer.open { transform: translateX(0); }
        @media (prefers-reduced-motion: reduce) {
          .drawer { transition: none; }
        }
      &lt;/style&gt;
      &lt;button onclick="document.querySelector('.drawer').classList.add('open')"&gt;Open Drawer&lt;/button&gt;
      &lt;div class="drawer"&gt;&lt;button id="confirm" onclick="this.textContent='Confirmed'"&gt;Confirm&lt;/button&gt;&lt;/div&gt;
    \`);

    await page.getByRole('button', { name: 'Open Drawer' }).click();
    // Clicks accurately at final coordinates immediately with zero 800ms animation slide
    await page.getByRole('button', { name: 'Confirm' }).click();
    await expect(page.locator('#confirm')).toHaveText('Confirmed');
    console.log('drawer button:', await page.locator('#confirm').textContent());
  } finally {
    await ctx.close();
  }
});

// Expected output:
// drawer button: Confirmed</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding Playwright's 2-rAF stability check, using <code>reducedMotion: 'reduce'</code> cleanly, and explaining why <code>force: true</code> backfires on animated widgets.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Adding <code>{ force: true }</code> to clicks inside animated drawers or dropping fixed 1-second sleeps after clicking open.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When CSS relies on third-party JS animations that ignore <code>prefers-reduced-motion</code>, how do you verify stability safely before interacting?
        </p>
      </article>

      <!-- PW-089 -->
      <article id="q-pw-089" data-question-id="PW-089" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-089: Implementation exercise: Trigger an async CSV export from UI, poll <code>GET /api/exports/:id</code> with <code>expect.poll()</code> until ready, and assert downloaded file contents.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Trigger the export job via the UI button and capture the returned job ID cleanly, synchronize non-DOM background completion using <code>await expect.poll(async () =&gt; (await request.get(...)).json())</code> until <code>status === 'ready'</code> (never <code>waitForTimeout()</code>!), then capture the download deterministically with <code>Promise.all([page.waitForEvent('download'), downloadBtn.click()])</code> and inspect the temp file contents.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice how polling the real job status endpoint decouples test runtime from variable server export processing speeds without fixed waits.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import fs from 'node:fs';
import http from 'node:http';
import { test, expect } from '@playwright/test';

test('async CSV export polled via expect.poll and verified via download stream', async ({ page, request }) =&gt; {
  let pollCount = 0;
  const server = http.createServer((req, res) =&gt; {
    if (req.method === 'POST' &amp;&amp; req.url === '/api/exports') {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ id: 'exp-7' }));
      return;
    }
    if (req.url === '/api/exports/exp-7') {
      pollCount += 1;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ status: pollCount &gt;= 2 ? 'ready' : 'pending' }));
      return;
    }
    if (req.url === '/exports/exp-7.csv') {
      res.setHeader('Content-Disposition', 'attachment; filename="orders-exp-7.csv"');
      res.end('orderId,status\\n101,paid\\n');
      return;
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(\`
      &lt;button id="start"&gt;Export CSV&lt;/button&gt;&lt;span id="job"&gt;&lt;/span&gt;
      &lt;a id="dl" href="/exports/exp-7.csv"&gt;Download Ready&lt;/a&gt;
      &lt;script&gt;
        document.getElementById('start').onclick = async () =&gt; {
          const r = await fetch('/api/exports', { method: 'POST' });
          const d = await r.json();
          document.getElementById('job').textContent = d.id;
        };
      &lt;/script&gt;
    \`);
  });
  await new Promise&lt;void&gt;((r) =&gt; server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as { port: number };
  const base = \`http://127.0.0.1:\${port}\`;

  try {
    await page.goto(base);
    await page.getByRole('button', { name: 'Export CSV' }).click();
    await expect(page.locator('#job')).toHaveText('exp-7');

    await expect.poll(async () =&gt; {
      const r = await request.get(\`\${base}/api/exports/exp-7\`);
      return (await r.json()).status;
    }, { intervals: [10, 20] }).toBe('ready');

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('link', { name: 'Download Ready' }).click(),
    ]);
    const csv = fs.readFileSync((await download.path())!, 'utf8').trim();
    expect(download.suggestedFilename()).toBe('orders-exp-7.csv');
    expect(csv).toContain('101,paid');
    console.log('polls:', pollCount, 'file:', download.suggestedFilename(), 'has row:', csv.includes('101,paid'));
  } finally {
    await new Promise&lt;void&gt;((r) =&gt; server.close(() =&gt; r()));
  }
});

// Expected output:
// polls: 2 file: orders-exp-7.csv has row: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Combining UI triggers, retrying API polling (<code>expect.poll</code>), and race-free stream inspection cleanly with zero sleeps.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Sleeping <code>waitForTimeout(10_000)</code> after triggering the export and guessing filenames inside <code>~/Downloads</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When would polling <code>expect.poll</code> inside the browser via <code>page.request</code> matter instead of the standalone <code>request</code> fixture? (When cookies set during UI login are needed for <code>/api/exports/:id</code> authorization!)
        </p>
      </article>

      <!-- PW-090 -->
      <article id="q-pw-090" data-question-id="PW-090" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          PW-090: Implementation exercise: Build a reusable TypeScript <code>test.extend()</code> fixture pairing a <code>CheckoutPage</code> POM, API seeding with guaranteed <code>finally</code> cleanup, and uncaught error reporting.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Compose a lean <code>CheckoutPage</code> POM fixture that seeds its own isolated order entity via <code>request.post</code> before <code>await use(pom)</code>, wraps <code>await use(pom)</code> inside <code>try ... finally</code> so API cleanup runs even when assertions throw, and pairs an <code>{ auto: true }</code> error listener to guarantee zero silent runtime exceptions. Notice every resource scope stays isolated per test, keeping parallel runs clean.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          This capstone architecture combines the four pillars tested across senior interviews: semantic Page Objects, lazy DI fixtures, fast API test-data setup/teardown, and passive failure detection.
        </p>
        <pre data-runner="playwright-test" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-typescript">import http from 'node:http';
import crypto from 'node:crypto';
import { test as base, expect, type Page } from '@playwright/test';

class CheckoutPage {
  constructor(private readonly page: Page, readonly orderId: string) {}
  async confirmOrder() {
    await this.page.getByRole('button', { name: 'Complete Order' }).click();
  }
  async statusText() {
    return this.page.getByRole('status').textContent();
  }
}

const orders = new Map&lt;string, string&gt;();

const test = base.extend&lt;{ appServerUrl: string; checkoutPage: CheckoutPage; pageErrors: string[] }&gt;({
  appServerUrl: async ({}, use) =&gt; {
    const srv = http.createServer((req, res) =&gt; {
      const u = new URL(req.url!, 'http://127.0.0.1');
      if (req.method === 'POST' &amp;&amp; u.pathname === '/api/orders') {
        const id = \`ord-\${crypto.randomUUID().slice(0, 6)}\`;
        orders.set(id, 'draft');
        res.end(id);
        return;
      }
      if (req.method === 'DELETE' &amp;&amp; u.pathname.startsWith('/api/orders/')) {
        orders.delete(u.pathname.split('/').pop()!);
        res.end('cleaned');
        return;
      }
      res.setHeader('Content-Type', 'text/html');
      res.end(\`
        &lt;button onclick="document.getElementById('st').textContent='Confirmed'"&gt;Complete Order&lt;/button&gt;
        &lt;div id="st" role="status"&gt;Draft&lt;/div&gt;
      \`);
    });
    await new Promise&lt;void&gt;((r) =&gt; srv.listen(0, '127.0.0.1', r));
    const { port } = srv.address() as { port: number };
    try {
      await use(\`http://127.0.0.1:\${port}\`);
    } finally {
      await new Promise&lt;void&gt;((r) =&gt; srv.close(() =&gt; r()));
    }
  },
  pageErrors: [
    async ({ page }, use) =&gt; {
      const errs: string[] = [];
      const h = (e: Error) =&gt; errs.push(e.message);
      page.on('pageerror', h);
      await use(errs);
      page.off('pageerror', h);
      expect(errs).toEqual([]);
    },
    { auto: true },
  ],
  checkoutPage: async ({ page, request, appServerUrl }, use) =&gt; {
    const orderId = await (await request.post(\`\${appServerUrl}/api/orders\`)).text();
    try {
      await page.goto(appServerUrl);
      await use(new CheckoutPage(page, orderId));
    } finally {
      await request.delete(\`\${appServerUrl}/api/orders/\${orderId}\`);
      console.log('cleaned order:', Boolean(orderId), 'remaining store size:', orders.size);
    }
  },
});

test('capstone fixture seeds order, drives CheckoutPage POM, and cleans up via finally', async ({ checkoutPage }) =&gt; {
  await checkoutPage.confirmOrder();
  expect(await checkoutPage.statusText()).toBe('Confirmed');
  console.log('order confirmed:', await checkoutPage.statusText());
});

// Expected output:
// order confirmed: Confirmed
// cleaned order: true remaining store size: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Full-stack framework composition: dependency-injected fixtures, <code>try/finally</code> API cleanup guarantees, clean POM methods, and runtime error guards.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Deleting seeded API orders on the last line of the test body (never reached when any earlier assertion throws!).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How would you expose an <code>attachDiagnostics</code> step inside <code>testInfo.attach(...)</code> if cleanup ever catches an unexpected backend error?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 4: SERIES NAVIGATION, TRAINING & MENTORS            -->
    <!-- ========================================================= -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Series Navigation, Training &amp; 1-on-1 Mentors
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Review Senior Playwright Architecture &amp; CI Pipelines 1-on-1</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Work through real-world flaky test audits, CI sharding speedups, custom fixture design, and interview mock rounds directly with staff test automation engineers.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm pt-2">
          <a href="/blogs/playwright-interview-questions-intermediate" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-200 transition">
            ← Part 2: Intermediate Playwright
          </a>
          <a href="/training/playwright-typescript-training" class="block p-3.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 font-semibold text-emerald-200 transition">
            Playwright TypeScript Training →
          </a>
          <a href="/training/playwright-java-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-300 transition">
            Playwright Java Training →
          </a>
        </div>
        <div class="flex flex-wrap gap-4 pt-2 text-xs">
          <a href="/blogs/playwright-interview-questions-fundamentals" class="underline text-emerald-200 hover:text-white">Part 1: Fundamentals (PW-001–PW-030)</a>
          <a href="/blogs/javascript-interview-questions" class="underline text-cyan-300 hover:text-white">100 JavaScript Interview Questions Hub →</a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Practice Playwright mock interviews &amp; test architecture reviews 1-on-1:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/playwright-mentors-in-online" class="underline text-emerald-200 hover:text-white">Online Playwright Mentors</a>
            <a href="/mentors/playwright-mentors-in-india" class="underline text-emerald-200 hover:text-white">Playwright Mentors in India</a>
            <a href="/mentors/playwright-mentors-in-usa" class="underline text-emerald-200 hover:text-white">Playwright Mentors in USA</a>
          </div>
          <p class="text-slate-400 m-0 pt-1">
            Part 3 of the Playwright Interview Question Bank (<code>PW-061</code>–<code>PW-090</code>) • Verified with <code>@playwright/test 1.66.1</code>.
          </p>
        </div>
      </div>
    </section>
  </div>
`,
};
