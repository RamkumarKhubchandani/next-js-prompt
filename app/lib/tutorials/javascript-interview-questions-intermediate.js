const LAST_UPDATED = "December 28, 2026";
const PUBLISHED_AT = "2026-12-28T19:00:00+05:30";

export const javascriptInterviewQuestionsIntermediate = {
  title: "35 Intermediate JavaScript Interview Questions (Part 2)",
  description:
    "35 intermediate JavaScript interview questions covering the event loop, promises, modules, generators, fetch, Intl, and testing.",
  slug: "javascript-interview-questions-intermediate",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "34 min read",
  difficulty: "Intermediate",
  image:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "JavaScript",
    "Event Loop",
    "Promises",
    "ES Modules",
    "Generators",
    "Fetch API",
  ],
  keywords: [
    "intermediate javascript interview questions",
    "javascript event loop microtasks interview",
    "javascript promises async await interview questions",
    "es modules vs commonjs interview",
    "javascript generators fetch intl testing",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/javascript-interview-questions-intermediate#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/javascript-interview-questions-intermediate",
        },
        headline: "35 Intermediate JavaScript Interview Questions (Part 2)",
        description:
          "35 intermediate JavaScript interview questions covering the event loop, promises, modules, generators, fetch, Intl, and testing.",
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
            name: "35 Intermediate JavaScript Interview Questions (Part 2)",
            item: "https://www.outlinedev.com/blogs/javascript-interview-questions-intermediate",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "event-loop-tasks-microtasks",
      label: "1. Event Loop, Tasks & Microtasks (JS-031–JS-035)",
    },
    {
      id: "promises-async-error-handling",
      label: "2. Promises & async/await Error Handling (JS-037–JS-045)",
    },
    {
      id: "modules-esm-vs-cjs",
      label: "3. Modules: ESM vs CommonJS (JS-046–JS-051)",
    },
    {
      id: "prototypes-descriptors",
      label: "4. Prototypes & Property Descriptors (JS-052)",
    },
    {
      id: "functional-patterns-utilities",
      label: "5. Functional Patterns, Symbols & Precision (JS-036, JS-053–JS-055)",
    },
    {
      id: "iterators-and-generators",
      label: "6. Iterators, Generators & Async Iteration (JS-056–JS-060)",
    },
    {
      id: "fetch-intl-testing",
      label: "7. Fetch, AbortController, Intl & Testing (JS-061–JS-065)",
    },
    {
      id: "next-steps-and-mentors",
      label: "8. Series Navigation & 1-on-1 Practice",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 34 min</span>
        <span>•</span>
        <span>Verified with Node v22.13.1 &amp; ECMAScript 2025</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        35 Intermediate JavaScript Interview Questions (Part 2)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> Developers moving past syntax basics into production concurrency, module graphs, streams, runtime scheduling, and defensive testing—where intermediate and senior interviews focus hardest.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
        <strong>How to use it:</strong> Practice tracing async output line by line before looking at the printed log, and treat every <strong>Common wrong answer</strong> box as a live code-review checklist. Where Part 2 builds on closures, <code>this</code> binding, or prototypes, follow the back-links into Part 1 so you connect the underlying mechanics rather than re-reading basics.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white/80 dark:bg-slate-900/70 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800/50">
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Part of the JavaScript Interview Bank:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <strong>Series Hub:</strong> <a href="/blogs/javascript-interview-questions" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">100 JavaScript Interview Questions &amp; Top 20</a></li>
            <li>• <strong>Previous (Part 1):</strong> <a href="/blogs/javascript-interview-questions-fundamentals" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">30 JavaScript Fundamentals (JS-001–JS-030)</a></li>
            <li>• <strong>Part 2 (This Page):</strong> Intermediate JavaScript (<code>JS-031</code>–<code>JS-065</code>)</li>
            <li>• <strong>Next (Part 3):</strong> <a href="/blogs/javascript-interview-questions-advanced" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">35 Advanced &amp; Debugging Questions (JS-066–JS-100)</a></li>
          </ul>
        </div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Related Hubs &amp; Markers:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <a href="/interview/javascript" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Interactive JavaScript Interview Hub (/interview/javascript)</a></li>
            <li>• <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">2026 Frontend Interview Prep Strategy</a></li>
            <li>• <strong>Top 6 Most Asked in Part 2:</strong> Badged inline below</li>
          </ul>
        </div>
      </div>
    </header>

    <!-- Collapsible Mobile TOC -->
    <details class="lg:hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
      <summary class="font-bold text-slate-900 dark:text-white cursor-pointer select-none flex items-center justify-between text-base">
        <span>Table of Contents (35 Questions by Topic)</span>
        <span class="text-xs font-mono text-slate-500">Tap to expand</span>
      </summary>
      <div class="mt-4 space-y-4 text-sm">
        <div>
          <a href="#event-loop-tasks-microtasks" class="font-bold text-slate-900 dark:text-white block mb-1">1. Event Loop, Tasks &amp; Microtasks</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-031" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-031 (Queues)</a>
            <a href="#q-js-032" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-032 (Starvation)</a>
            <a href="#q-js-033" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-033 (async/await Order)</a>
            <a href="#q-js-034" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-034 (Node.js Phases)</a>
            <a href="#q-js-035" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-035 (rAF &amp; Paint)</a>
          </div>
        </div>
        <div>
          <a href="#promises-async-error-handling" class="font-bold text-slate-900 dark:text-white block mb-1">2. Promises &amp; Async Error Handling</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-037" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-037 (Combinators)</a>
            <a href="#q-js-038" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-038 (return await)</a>
            <a href="#q-js-039" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-039 (forEach async)</a>
            <a href="#q-js-040" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-040 (Concurrency Pool)</a>
            <a href="#q-js-041" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-041 (withResolvers)</a>
            <a href="#q-js-042" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-042 (.then vs .catch)</a>
            <a href="#q-js-043" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-043 (Unhandled Rejections)</a>
            <a href="#q-js-044" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-044 (Retry &amp; Backoff)</a>
            <a href="#q-js-045" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-045 (Executor Sync)</a>
          </div>
        </div>
        <div>
          <a href="#modules-esm-vs-cjs" class="font-bold text-slate-900 dark:text-white block mb-1">3. Modules: ESM vs CommonJS</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-046" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-046 (ESM vs CJS)</a>
            <a href="#q-js-047" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-047 (Live Bindings)</a>
            <a href="#q-js-048" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-048 (Circular Deps)</a>
            <a href="#q-js-049" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-049 (Top-Level Await)</a>
            <a href="#q-js-050" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-050 (Tree-Shaking Interop)</a>
            <a href="#q-js-051" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-051 (pkg exports)</a>
          </div>
        </div>
        <div>
          <a href="#prototypes-descriptors" class="font-bold text-slate-900 dark:text-white block mb-1">4. Prototypes &amp; Property Descriptors</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-052" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-052 (defineProperty &amp; seal)</a>
          </div>
        </div>
        <div>
          <a href="#functional-patterns-utilities" class="font-bold text-slate-900 dark:text-white block mb-1">5. Functional Patterns, Symbols &amp; Precision</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-036" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-036 (bind Polyfill)</a>
            <a href="#q-js-053" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-053 (Symbols)</a>
            <a href="#q-js-054" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-054 (Rest vs arguments)</a>
            <a href="#q-js-055" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-055 (Float &amp; BigInt)</a>
          </div>
        </div>
        <div>
          <a href="#iterators-and-generators" class="font-bold text-slate-900 dark:text-white block mb-1">6. Iterators &amp; Generators</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-056" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-056 (Iterable Protocol)</a>
            <a href="#q-js-057" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-057 (Iterator.from ES2025)</a>
            <a href="#q-js-058" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-058 (.next(val)/.return)</a>
            <a href="#q-js-059" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-059 (Async Generators)</a>
            <a href="#q-js-060" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-060 (Early Break Cleanup)</a>
          </div>
        </div>
        <div>
          <a href="#fetch-intl-testing" class="font-bold text-slate-900 dark:text-white block mb-1">7. Fetch, AbortController, Intl &amp; Testing</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-061" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-061 (fetch ok &amp; timeout)</a>
            <a href="#q-js-062" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-062 (AbortSignal.any)</a>
            <a href="#q-js-063" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-063 (Stream Decode)</a>
            <a href="#q-js-064" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-064 (Intl APIs)</a>
            <a href="#q-js-065" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-065 (mock.timers)</a>
          </div>
        </div>
      </div>
    </details>

    <!-- Desktop Quick Jump Index -->
    <nav aria-label="Question jump links by topic" class="hidden lg:block bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div class="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Jump Index (JS-031 to JS-065)</div>
      <div class="grid grid-cols-2 xl:grid-cols-4 gap-4 text-xs">
        <div>
          <a href="#event-loop-tasks-microtasks" class="font-bold text-slate-900 dark:text-white hover:text-indigo-600 block mb-1">1. Event Loop</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-031" class="underline decoration-slate-300 hover:text-indigo-600">031</a>
            <a href="#q-js-032" class="underline decoration-slate-300 hover:text-indigo-600">032</a>
            <a href="#q-js-033" class="underline decoration-slate-300 hover:text-indigo-600">033</a>
            <a href="#q-js-034" class="underline decoration-slate-300 hover:text-indigo-600">034</a>
            <a href="#q-js-035" class="underline decoration-slate-300 hover:text-indigo-600">035</a>
          </div>
        </div>
        <div>
          <a href="#promises-async-error-handling" class="font-bold text-slate-900 dark:text-white hover:text-indigo-600 block mb-1">2. Promises &amp; Async</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-037" class="underline decoration-slate-300 hover:text-indigo-600">037</a>
            <a href="#q-js-038" class="underline decoration-slate-300 hover:text-indigo-600">038</a>
            <a href="#q-js-039" class="underline decoration-slate-300 hover:text-indigo-600">039</a>
            <a href="#q-js-040" class="underline decoration-slate-300 hover:text-indigo-600">040</a>
            <a href="#q-js-041" class="underline decoration-slate-300 hover:text-indigo-600">041</a>
            <a href="#q-js-042" class="underline decoration-slate-300 hover:text-indigo-600">042</a>
            <a href="#q-js-043" class="underline decoration-slate-300 hover:text-indigo-600">043</a>
            <a href="#q-js-044" class="underline decoration-slate-300 hover:text-indigo-600">044</a>
            <a href="#q-js-045" class="underline decoration-slate-300 hover:text-indigo-600">045</a>
          </div>
        </div>
        <div>
          <a href="#modules-esm-vs-cjs" class="font-bold text-slate-900 dark:text-white hover:text-indigo-600 block mb-1">3. ESM vs CJS</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-046" class="underline decoration-slate-300 hover:text-indigo-600">046</a>
            <a href="#q-js-047" class="underline decoration-slate-300 hover:text-indigo-600">047</a>
            <a href="#q-js-048" class="underline decoration-slate-300 hover:text-indigo-600">048</a>
            <a href="#q-js-049" class="underline decoration-slate-300 hover:text-indigo-600">049</a>
            <a href="#q-js-050" class="underline decoration-slate-300 hover:text-indigo-600">050</a>
            <a href="#q-js-051" class="underline decoration-slate-300 hover:text-indigo-600">051</a>
          </div>
        </div>
        <div>
          <a href="#prototypes-descriptors" class="font-bold text-slate-900 dark:text-white hover:text-indigo-600 block mb-1">4. Prototypes / Descriptors</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-052" class="underline decoration-slate-300 hover:text-indigo-600">052</a>
          </div>
        </div>
        <div>
          <a href="#functional-patterns-utilities" class="font-bold text-slate-900 dark:text-white hover:text-indigo-600 block mb-1">5. Functional &amp; Utilities</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-036" class="underline decoration-slate-300 hover:text-indigo-600">036</a>
            <a href="#q-js-053" class="underline decoration-slate-300 hover:text-indigo-600">053</a>
            <a href="#q-js-054" class="underline decoration-slate-300 hover:text-indigo-600">054</a>
            <a href="#q-js-055" class="underline decoration-slate-300 hover:text-indigo-600">055</a>
          </div>
        </div>
        <div>
          <a href="#iterators-and-generators" class="font-bold text-slate-900 dark:text-white hover:text-indigo-600 block mb-1">6. Iterators &amp; Generators</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-056" class="underline decoration-slate-300 hover:text-indigo-600">056</a>
            <a href="#q-js-057" class="underline decoration-slate-300 hover:text-indigo-600">057</a>
            <a href="#q-js-058" class="underline decoration-slate-300 hover:text-indigo-600">058</a>
            <a href="#q-js-059" class="underline decoration-slate-300 hover:text-indigo-600">059</a>
            <a href="#q-js-060" class="underline decoration-slate-300 hover:text-indigo-600">060</a>
          </div>
        </div>
        <div>
          <a href="#fetch-intl-testing" class="font-bold text-slate-900 dark:text-white hover:text-indigo-600 block mb-1">7. Fetch, Intl &amp; Testing</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-061" class="underline decoration-slate-300 hover:text-indigo-600">061</a>
            <a href="#q-js-062" class="underline decoration-slate-300 hover:text-indigo-600">062</a>
            <a href="#q-js-063" class="underline decoration-slate-300 hover:text-indigo-600">063</a>
            <a href="#q-js-064" class="underline decoration-slate-300 hover:text-indigo-600">064</a>
            <a href="#q-js-065" class="underline decoration-slate-300 hover:text-indigo-600">065</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- ========================================================= -->
    <!-- TOPIC 1: EVENT LOOP, TASKS & MICROTASKS                   -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="event-loop-tasks-microtasks" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Event Loop, Tasks &amp; Microtasks (JS-031–JS-035)
      </h2>

      <!-- JS-031 -->
      <article id="q-js-031" data-question-id="JS-031" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">event-loop</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-031: How do the call stack, task (macrotask) queue, and microtask queue schedule synchronous code, timers, and Promises?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JavaScript executes all synchronous frames on the call stack until the stack empties. Before pulling the next single task (such as <code>setTimeout</code> or a DOM event callback) from the task queue—and before browsers perform a render paint—the runtime performs a microtask checkpoint, draining every callback in the FIFO microtask queue (<code>Promise.then</code> reactions and <code>queueMicrotask</code> callbacks), including new microtasks scheduled along the way.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because timers are queued onto task sources managed by the host environment (HTML Task Queues in browsers, libuv phases in Node.js), a <code>setTimeout(fn, 0)</code> callback never cuts ahead of already-scheduled microtasks. Furthermore, notice that <code>Promise.resolve().then(...)</code> and <code>queueMicrotask(...)</code> feed the same FIFO microtask queue in registration order.
        </p>
        <pre data-event-loop="true" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const log = [];

log.push('1:sync-start');
setTimeout(() =&gt; {
  log.push('4:timer-macrotask');
  console.log(log.join(' | '));
}, 0);

Promise.resolve().then(() =&gt; log.push('3a:promise-microtask'));
queueMicrotask(() =&gt; log.push('3b:queueMicrotask'));
log.push('2:sync-end');

// Expected output:
// 1:sync-start | 2:sync-end | 3a:promise-microtask | 3b:queueMicrotask | 4:timer-macrotask</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Draining the entire microtask checkpoint between macrotasks, FIFO parity between Promise reactions and <code>queueMicrotask</code>, and zero preemption of running synchronous code.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Expecting <code>setTimeout(fn, 0)</code> to run right after synchronous code or thinking timers alternate one-for-one with <code>.then()</code> callbacks.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>queueMicrotask()</code> — Node &gt;= 11.0.0; Chrome 71+, Edge 79+, Firefox 69+, Safari 14.1+ (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> If a <code>setTimeout</code> callback schedules another <code>Promise.resolve().then()</code> while a second timer is already waiting, which runs next?
        </p>
      </article>

      <!-- JS-032 -->
      <article id="q-js-032" data-question-id="JS-032" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">event-loop</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-032: What is microtask starvation, why does recursive <code>Promise.then()</code> freeze UI rendering or Node I/O, and how do you yield safely?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Because the microtask checkpoint does not finish until the microtask queue is completely empty, any recursive chain of <code>queueMicrotask</code> or <code>Promise.resolve().then(...)</code> starves every queued macrotask, user click event, network callback, and browser paint frame indefinitely. To break up heavy CPU work safely, yield back to a task-level turn via <code>setTimeout(resolve, 0)</code> or, in browsers that support it, <code>scheduler.yield()</code> with feature detection.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In browsers, a classic mistake is inserting <code>await Promise.resolve()</code> inside an expensive data-processing loop hoping to keep animations smooth. That only queues another microtask in the exact same turn, so frame paint remains blocked until every iteration finishes. Yielding through a macrotask boundary (<code>yieldToMain</code>) lets the browser run input handling and paint frames between chunks, and lets Node.js service timers and socket I/O.
        </p>
        <pre data-event-loop="true" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function yieldToEventLoop() {
  // Use Chromium/Firefox scheduler.yield when available; fall back to macrotask
  if (typeof globalThis.scheduler?.yield === 'function') {
    return globalThis.scheduler.yield();
  }
  return new Promise((resolve) =&gt; setTimeout(resolve, 0));
}

const trace = [];
setTimeout(() =&gt; trace.push('queued-timer-ran'), 0);

// Step 1 queues a microtask (still runs BEFORE queued-timer-ran)
queueMicrotask(() =&gt; trace.push('microtask-before-timer'));

// Yielding via macrotask lets queued-timer-ran run before Step 2 continues
await yieldToEventLoop();
trace.push('resumed-after-yield');
console.log(trace.join(' -&gt; '));

// Expected output:
// microtask-before-timer -&gt; queued-timer-ran -&gt; resumed-after-yield</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding why microtask loops starve I/O and rendering, and picking a task-queue yield with progressive enhancement over non-universal APIs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>await Promise.resolve()</code> inside a CPU loop thinking it unblocks the UI renderer between iterations.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>scheduler.yield()</code> is a non-universal browser Web API (Chrome 129+, Edge 129+, Firefox 142+; not supported in Safari or Node.js). Always guard with <code>globalThis.scheduler?.yield</code> and fall back to <code>setTimeout</code> (or <code>MessageChannel</code>) (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> Why do developers sometimes choose <code>MessageChannel</code> instead of <code>setTimeout(fn, 0)</code> when yielding in browsers after nested timers clamp to 4ms?
        </p>
      </article>

      <!-- JS-033 -->
      <article id="q-js-033" data-question-id="JS-033" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">event-loop</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-033: Trace execution across an <code>async</code> function: what runs synchronously before the first <code>await</code>, and why do concurrent calls interleave?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Calling an <code>async</code> function runs its body synchronously right up to the first <code>await</code> expression (including evaluating that awaited expression itself). At <code>await expr</code>, the function pauses, wraps non-Promise values as <code>Promise.resolve(expr)</code>, registers the rest of the function body as a microtask continuation, and immediately returns a pending Promise to the caller—so two concurrent <code>async</code> calls alternate turns at each <code>await</code> microtask tick.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Even when awaiting a plain primitive like <code>await 42</code>, the engine still yields through a microtask turn before resuming the next line of that <code>async</code> function. Understanding this suspension boundary prevents subtle bugs when shared mutable state (or request context) is read before and after an <code>await</code>.
        </p>
        <pre data-event-loop="true" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const events = [];

async function task(label) {
  events.push(\`\${label}:1-sync\`);
  await null;
  events.push(\`\${label}:2-after-first-await\`);
  await null;
  events.push(\`\${label}:3-after-second-await\`);
}

events.push('script:start');
const pA = task('A');
const pB = task('B');
events.push('script:after-calls');

await Promise.all([pA, pB]);
console.log(events.join(' | '));

// Expected output:
// script:start | A:1-sync | B:1-sync | script:after-calls | A:2-after-first-await | B:2-after-first-await | A:3-after-second-await | B:3-after-second-await</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Pinpointing exact synchronous execution up to <code>await</code>, return of the outer pending Promise, and turn-by-turn microtask interleaving across concurrent calls.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming calling <code>task('A')</code> immediately defers its very first statement onto the microtask queue before <code>script:after-calls</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> In older specs vs ES2018+, how many microtask ticks does awaiting an already-fulfilled Promise consume?
        </p>
      </article>

      <!-- JS-034 -->
      <article id="q-js-034" data-question-id="JS-034" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">event-loop</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-034: In Node.js, how do <code>process.nextTick</code>, <code>queueMicrotask</code> / <code>Promise.then</code>, <code>setTimeout(..., 0)</code>, and <code>setImmediate</code> compare?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In Node.js, <code>process.nextTick</code> maintains its own priority queue drained before the Promise/<code>queueMicrotask</code> microtask queue at the end of every C++/JS operation and between libuv phases. Meanwhile, <code>setImmediate</code> runs in libuv's <em>check</em> phase immediately after the I/O <em>poll</em> phase: inside an I/O callback, <code>setImmediate</code> always executes before <code>setTimeout(fn, 0)</code>, whereas top-level script order between those two is non-deterministic because timer resolution depends on process startup jitter.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice that Node.js docs explicitly recommend <code>queueMicrotask()</code> over <code>process.nextTick()</code> for general portable async deferral, because runaway recursive <code>process.nextTick</code> calls block libuv's I/O phase indefinitely (starving sockets and timers just like microtask starvation). Use <code>process.nextTick</code> only in Node-specific APIs where an event emitter or callback must emit after constructor setup yet before I/O resumes.
        </p>
        <pre data-event-loop="true" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import fs from 'node:fs';

// Inside a real Node.js libuv I/O callback, ordering is 100% deterministic:
const order = [];
await new Promise((resolve) =&gt; {
  fs.stat(process.execPath, () =&gt; {
    setTimeout(() =&gt; {
      order.push('4:setTimeout(0)');
      resolve();
    }, 0);
    setImmediate(() =&gt; order.push('3:setImmediate'));
    queueMicrotask(() =&gt; order.push('2:queueMicrotask'));
    process.nextTick(() =&gt; order.push('1:process.nextTick'));
  });
});

console.log(order.join(' -&gt; '));

// Expected output:
// 1:process.nextTick -&gt; 2:queueMicrotask -&gt; 3:setImmediate -&gt; 4:setTimeout(0)</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing Node.js <code>nextTick</code> precedes Promise microtasks, <code>queueMicrotask</code> runs before libuv check/timers, and I/O poll transitions deterministically to <code>setImmediate</code> before <code>setTimeout(0)</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>setImmediate</code> fires before <code>queueMicrotask</code> (despite its name) or claiming <code>setTimeout(0)</code> always beats <code>setImmediate</code> at top level.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Node.js-only runtime APIs (<code>process.nextTick</code> and <code>setImmediate</code> do not exist in standard browsers; <code>queueMicrotask</code> is portable since Node v11.0.0; verified 2026-12-28 via Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> Why did Node.js add <code>queueMicrotask</code> alongside <code>process.nextTick</code> instead of unifying their queues?
        </p>
      </article>

      <!-- JS-035 -->
      <article id="q-js-035" data-question-id="JS-035" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">event-loop</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-035: Compare <code>requestAnimationFrame</code> scheduling against <code>setTimeout</code> and microtasks in browsers—when does it run relative to style, layout, and paint?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In browsers, <code>requestAnimationFrame</code> (<code>rAF</code>) callbacks run inside the rendering step once per display refresh (vsync—typically 60Hz or 120Hz), strictly <em>before</em> the browser calculates styles, layout geometry, and paints pixels to the screen. Unlike <code>setTimeout</code> (which is not display-synchronized and often lands mid-frame or drops visual frames) and microtasks (which drain immediately after every task), <code>rAF</code> batches visual updates smoothly onto the next painted frame and pauses automatically in hidden background tabs.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Remember two important frame-budget details in browsers: any microtask scheduled inside a <code>rAF</code> callback drains before style/layout recalculation runs for that same frame, whereas scheduling another <code>requestAnimationFrame</code> inside a <code>rAF</code> callback defers it cleanly to the <em>next</em> frame's render opportunity. Performing style reads (<code>offsetHeight</code>) <em>after</em> DOM style writes inside the same frame triggers synchronous layout thrashing, so group reads before writes inside <code>rAF</code>.
        </p>
        <pre data-run="no-run" data-skip-reason="Browser Web API (requestAnimationFrame rendering step and DOM style/paint require a browser environment)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Browser-only animation loop (not executed in Node.js)
function animateBox(el, targetX) {
  let start = null;
  function step(timestamp) {
    if (start === null) start = timestamp;
    const progress = Math.min((timestamp - start) / 300, 1);
    // Write phase happens before browser style/layout/paint on this vsync frame:
    el.style.transform = \`translateX(\${progress * targetX}px)\`;
    if (progress &lt; 1) requestAnimationFrame(step);
  }
  return requestAnimationFrame(step);
}</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Placing <code>rAF</code> accurately right before browser style/layout/paint per vsync, vs unaligned <code>setTimeout</code> timers and background-tab throttling.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>requestAnimationFrame</code> executes on a separate compositor thread or fires reliably every 16ms even when a tab is backgrounded.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Browser-only Web API (HTML Living Standard rendering loop; absent in Node.js server runtimes; verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> How can a synchronous microtask queued inside a <code>rAF</code> callback push the frame past its 16.6ms budget on a 60Hz display?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 2: PROMISES & ASYNC/AWAIT ERROR HANDLING            -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="promises-async-error-handling" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. Promises &amp; async/await Error Handling (JS-037–JS-045)
      </h2>

      <!-- JS-037 -->
      <article id="q-js-037" data-question-id="JS-037" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-037: Compare <code>Promise.all</code>, <code>Promise.allSettled</code>, <code>Promise.race</code>, and <code>Promise.any</code>, including short-circuit behavior and <code>AggregateError</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>Promise.all</code> resolves with all values or rejects immediately on the first rejection (fail-fast); <code>Promise.allSettled</code> waits for every Promise and returns status objects (<code>{ status: 'fulfilled' | 'rejected', ... }</code>) without throwing. <code>Promise.race</code> settles with the first Promise to settle (fulfillment <em>or</em> rejection), whereas <code>Promise.any</code> resolves with the first <em>fulfillment</em> and rejects with an <code>AggregateError</code> (wrapping <code>err.errors</code>) only if all inputs reject.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          One critical production detail: when <code>Promise.all</code>, <code>Promise.race</code>, or <code>Promise.any</code> settles early, the remaining underlying operations are <strong>not automatically cancelled</strong>—always pass a shared <code>AbortController.signal</code> if leftover requests should stop consuming bandwidth or database connections. For an empty iterable <code>[]</code>, note that <code>Promise.all([])</code> and <code>Promise.allSettled([])</code> fulfill immediately with <code>[]</code>, <code>Promise.any([])</code> rejects synchronously with an <code>AggregateError</code>, and <code>Promise.race([])</code> stays pending forever.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const fastOk = Promise.resolve('ok');
const fastErr = Promise.reject(new Error('boom'));

const settled = await Promise.allSettled([fastOk, fastErr]);
console.log('allSettled:', settled.map((s) =&gt; s.status).join(','));

console.log('any picks ok:', await Promise.any([fastErr, fastOk]));

try {
  await Promise.any([Promise.reject(new Error('e1')), Promise.reject(new Error('e2'))]);
} catch (err) {
  console.log('all rejected:', err.name, err.errors.map((e) =&gt; e.message).join(','));
}

// Expected output:
// allSettled: fulfilled,rejected
// any picks ok: ok
// all rejected: AggregateError e1,e2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Picking the right combinator for partial-failure dashboards vs timeouts vs redundant mirrors, knowing <code>AggregateError.errors</code>, and knowing none cancel in-flight work natively.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Confusing <code>Promise.race</code> with <code>Promise.any</code>, or expecting <code>Promise.all</code> to cancel sibling <code>fetch()</code> requests on the first failure.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>Promise.allSettled</code> (Node &gt;= 12.9.0; Chrome 76+, Firefox 71+, Safari 13+); <code>Promise.any</code> &amp; <code>AggregateError</code> (Node &gt;= 15.0.0; Chrome 85+, Firefox 79+, Safari 14+; verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Why can calling <code>Promise.race([])</code> with an empty array quietly hang a worker permanently?
        </p>
      </article>

      <!-- JS-038 -->
      <article id="q-js-038" data-question-id="JS-038" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-038: Why does <code>try { return asyncFn(); } catch (e) {}</code> miss rejections, whereas <code>return await asyncFn()</code> catches them?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Returning <code>asyncFn()</code> directly hands its unsettled Promise out of the function immediately; by the time that Promise settles and rejects in a later microtask, the local <code>try / catch</code> stack frame has already exited (see <a href="/blogs/javascript-interview-questions-fundamentals#q-js-028" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-028 try/catch rules</a>). Writing <code>return await asyncFn()</code> suspends inside the <code>try</code> block until settlement, allowing <code>catch</code> to intercept the rejection locally—and in modern V8, it also preserves zero-cost async stack frames for debugging.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice ESLint's <code>no-return-await</code> rule actually made an exception specifically for <code>try / catch / finally</code> blocks before ESLint deprecated the stylistic rule altogether: inside <code>try/finally</code>, omitting <code>await</code> even runs any cleanup in <code>finally</code> <em>before</em> the returned Promise finishes! Outside <code>try/catch</code>, <code>return await promise</code> costs one extra microtask wrapper step unless async stack-trace clarity makes it worthwhile.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">async function failLater() {
  throw new Error('db-timeout');
}

async function brokenWrapper() {
  try {
    return failLater(); // Promise escapes before rejection occurs!
  } catch {
    return 'recovered';
  }
}

async function safeWrapper() {
  try {
    return await failLater(); // suspends inside try so catch runs
  } catch (err) {
    return \`recovered:\${err.message}\`;
  }
}

try {
  await brokenWrapper();
} catch (err) {
  console.log('broken missed catch:', err.message);
}
console.log('safe caught:', await safeWrapper());

// Expected output:
// broken missed catch: db-timeout
// safe caught: recovered:db-timeout</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Recognizing synchronous exit vs <code>await</code> suspension inside <code>try / catch / finally</code>, plus engine async stack frame preservation.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Repeating "<code>return await</code> is always redundant overhead" without checking whether it sits inside <code>try/catch</code> or <code>try/finally</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>try/catch</code> interception is universal ECMAScript; zero-cost async stack frame preservation is a <strong>V8</strong> engine optimization (Chrome / Node.js V8; not required across all engines by spec).<br/>
          <strong>Follow-up they may ask:</strong> If you write <code>try { return asyncOp(); } finally { releaseLock(); }</code> without <code>await</code>, when does <code>releaseLock()</code> execute?
        </p>
      </article>

      <!-- JS-039 -->
      <article id="q-js-039" data-question-id="JS-039" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-039: Why is sequential <code>await</code> inside <code>for...of</code> slow, why does <code>array.forEach(async ...)</code> break control flow, and what works instead?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Using <code>await</code> inside a <code>for...of</code> loop serializes every step so iteration N+1 cannot start until N settles—multiplying total latency across independent network calls. Worse, <code>array.forEach(async cb)</code> invokes every callback at once and silently ignores the Promises they return, finishing before async work completes and letting errors escape into unhandled rejections.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Choose the execution pattern to match your dependency constraint: use <code>for...of</code> with <code>await</code> only when step N+1 genuinely depends on step N's output; use <code>Promise.all(items.map(...))</code> (or <code>allSettled</code>) for small independent sets; and reach for a bounded concurrency worker pool (covered in <a href="#q-js-040" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-040</a>) when scaling to hundreds of items so you do not exhaust sockets or rate limits.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const resultsFromForEach = [];
[1, 2, 3].forEach(async (n) =&gt; {
  await Promise.resolve();
  resultsFromForEach.push(n * 10);
});

// Runs synchronously BEFORE any async forEach callback resumes:
console.log('after forEach (premature!):', resultsFromForEach.length);

// Fix: collect mapped Promises and await them explicitly
const parallel = await Promise.all([1, 2, 3].map(async (n) =&gt; n * 10));
console.log('after Promise.all(map):', parallel.join(','));

// Expected output:
// after forEach (premature!): 0
// after Promise.all(map): 10,20,30</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding <code>Array.prototype.forEach</code> discards callback return values, distinguishing intentional serialization (<code>for...of</code>) from concurrent mapping (<code>Promise.all(map)</code>).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>await items.forEach(async (item) =&gt; save(item))</code> thinking the outer <code>await</code> waits for all callbacks.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens if <code>map(async ...)</code> fires 2,000 database or HTTP requests at once through <code>Promise.all</code>?
        </p>
      </article>

      <!-- JS-040 -->
      <article id="q-js-040" data-question-id="JS-040" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-040: Implement <code>withConcurrencyLimit(tasks, limit)</code> so at most <code>limit</code> async tasks run at once and results preserve input order.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Spawn <code>Math.min(limit, tasks.length)</code> shared async workers pulling from an atomic <code>nextIndex</code> cursor, storing each result at its original index inside a pre-allocated output array, and await all workers via <code>Promise.all</code>. Unlike chunked batches (which stall waiting for the slowest task in a chunk), a sliding worker pool starts the next task immediately whenever any worker frees up.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why <code>tasks</code> must be an array of thunk functions (<code>() =&gt; fetch(...)</code>) rather than already-started Promises: once a Promise is created, its underlying network or I/O call has already started running. Make sure to validate <code>limit &gt;= 1</code>, guard empty arrays cleanly, and understand that an uncaught rejection in one worker rejects <code>Promise.all</code> immediately while setting a shared abort/stop flag lets sibling workers stop pulling new tasks.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">async function withConcurrencyLimit(tasks, limit = 2) {
  if (tasks.length === 0) return [];
  const results = new Array(tasks.length);
  let cursor = 0;
  let active = 0;
  let maxActive = 0;

  async function worker() {
    while (cursor &lt; tasks.length) {
      const idx = cursor++;
      active += 1;
      maxActive = Math.max(maxActive, active);
      try {
        results[idx] = await tasks[idx]();
      } finally {
        active -= 1;
      }
    }
  }

  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return { results, maxActive };
}

const jobOrder = [3, 1, 2, 1].map((ticks, i) =&gt; async () =&gt; {
  for (let k = 0; k &lt; ticks; k++) await Promise.resolve();
  return \`task-\${i}\`;
});

const out = await withConcurrencyLimit(jobOrder, 2);
console.log('results:', out.results.join(','), '| maxActive:', out.maxActive);

// Expected output:
// results: task-0,task-1,task-2,task-3 | maxActive: 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Sliding worker-pool pattern without external deps, capturing <code>idx</code> before <code>await</code> so order stays preserved despite varying completion speeds, and bounded parallelism.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Chunking <code>Promise.all</code> per slice of <code>limit</code> (idle worker waste) or passing pre-created <code>Promise</code> objects instead of lazy task functions.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How would you cancel remaining queued tasks cleanly if task #2 fails fast, instead of letting idle workers keep pulling tasks #4–#50?
        </p>
      </article>

      <!-- JS-041 -->
      <article id="q-js-041" data-question-id="JS-041" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-041: How does <code>Promise.withResolvers()</code> work, and why should manual deferred Promises still be used with caution?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>Promise.withResolvers()</code> (ES2024) returns <code>{ promise, resolve, reject }</code> synchronously in one call, replacing the awkward legacy pattern where you declare <code>let resolve, reject;</code> outside <code>new Promise((res, rej) =&gt; { ... })</code>. However, manually deferred Promises make it dangerously easy to leave a Promise hanging forever—retaining any listeners and captured closures—whenever an event or timeout fails to call <code>resolve</code> or <code>reject</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Reach for <code>Promise.withResolvers()</code> specifically when integrating callback/event-stream APIs where settlement happens across separate lifecycle callbacks (such as WebSocket open/close handlers or stream queues), always pairing it with cleanup or timeout rejection guards. Never wrap a function that <em>already</em> returns a Promise inside <code>new Promise</code> or <code>Promise.withResolvers()</code> (the Promise constructor antipattern).
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function createGate() {
  const { promise, resolve, reject } = Promise.withResolvers();
  return { promise, open: resolve, fail: reject };
}

const gate = createGate();
queueMicrotask(() =&gt; gate.open('ready'));
console.log('gate state:', await gate.promise);

// Expected output:
// gate state: ready</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            ES2024 <code>Promise.withResolvers()</code> fluency alongside awareness of leaked unsettled Promises and avoiding the Promise constructor antipattern.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Wrapping an existing <code>fetch()</code> or <code>async</code> helper inside <code>new Promise(...)</code> unnecessarily, swallowing or delaying errors.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2024 <code>Promise.withResolvers()</code> — Node &gt;= 22.0.0; Chrome 119+, Edge 119+, Firefox 121+, Safari 17.4+ (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> How can a pending Promise kept inside a listener leak a closed-over buffer if its <code>AbortController</code> never rejects it on teardown?
        </p>
      </article>

      <!-- JS-042 -->
      <article id="q-js-042" data-question-id="JS-042" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-042: Compare <code>.then(onSuccess, onError)</code> vs <code>.then(onSuccess).catch(onError)</code> when <code>onSuccess</code> itself throws.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In <code>promise.then(onSuccess, onError)</code>, the second argument handles only rejections coming from the <em>upstream</em> Promise; any exception thrown inside <code>onSuccess</code> bypasses <code>onError</code> completely and rejects the newly returned downstream Promise. Chaining <code>.then(onSuccess).catch(onError)</code> covers both upstream rejections and exceptions thrown inside <code>onSuccess</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Use <code>.then(onSuccess, onError)</code> deliberately only when you want distinct recovery paths—handling upstream transport failure in <code>onError</code> without catching a bug inside your success parser—and prefer downstream <code>.catch()</code> (or <code>try/catch</code> with <code>await</code>) for unified error boundaries. Remember also that unless <code>onError</code> rethrows or returns a rejected Promise, the chain recovers to a fulfilled state for subsequent <code>.then()</code> steps!
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const twoArgLog = [];
await Promise.resolve('data')
  .then(
    () =&gt; {
      throw new Error('parse-fail');
    },
    (err) =&gt; twoArgLog.push('caught-in-2nd-arg:' + err.message)
  )
  .catch((err) =&gt; twoArgLog.push('escaped-to-downstream:' + err.message));

const chainLog = [];
await Promise.resolve('data')
  .then(() =&gt; {
    throw new Error('parse-fail');
  })
  .catch((err) =&gt; chainLog.push('caught-in-catch:' + err.message));

console.log(twoArgLog.join(','));
console.log(chainLog.join(','));

// Expected output:
// escaped-to-downstream:parse-fail
// caught-in-catch:parse-fail</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing sibling <code>.then</code> handlers run at the same chain stage (so <code>onError</code> never catches errors from <code>onSuccess</code>) vs downstream <code>.catch()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying <code>.then(ok, err)</code> is merely shorthand for <code>.then(ok).catch(err)</code> with zero semantic difference.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If <code>.catch(handleErr)</code> returns <code>null</code> instead of rethrowing, what happens to the next <code>.then()</code> handler in the chain?
        </p>
      </article>

      <!-- JS-043 -->
      <article id="q-js-043" data-question-id="JS-043" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-043: How are unhandled Promise rejections handled in browsers vs modern Node.js, and why does attaching <code>.catch()</code> inside <code>setTimeout</code> still fail?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JavaScript runtimes check for rejection handlers when a rejected Promise finishes draining its current turn's microtask checkpoint. In browsers, missing a synchronous-turn handler fires <code>window</code>'s <code>unhandledrejection</code> event (and logs console errors) without crashing the tab; in Node.js (v15+), an unhandled rejection terminates the process by default. Attaching <code>.catch()</code> inside a later macrotask like <code>setTimeout</code> runs too late, triggering unhandled-rejection tracking first.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          If you must construct a failing Promise ahead of when consumers await it (for instance, prefetching data while another step initializes), attach either a reaction synchronously or handle the <code>rejectionHandled</code> follow-up carefully—or far better, keep the task as a lazy function until awaited inside a <code>try/catch</code> block. Never leave floating <code>async</code> calls without <code>await</code> or <code>.catch()</code> in Express handlers or event listeners.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Checkpoint timing (handlers must attach in the same microtask turn, not a later <code>setTimeout</code>) and Node.js crash-by-default vs browser <code>unhandledrejection</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Thinking Node.js merely logs a warning on unhandled Promise rejections or that catching a Promise inside a 50ms timer prevents the unhandled rejection check.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Runtime-specific behavior — Node.js &gt;= 15.0.0 terminates on unhandled rejections by default (<code>--unhandled-rejections=throw</code>); browsers dispatch <code>unhandledrejection</code> and optionally <code>rejectionhandled</code> without terminating the script (verified 2026-12-28 via Node.js docs / MDN).<br/>
          <strong>Follow-up they may ask:</strong> What ESLint rule helps catch un-awaited floating Promises statically before runtime in TypeScript projects?
        </p>
      </article>

      <!-- JS-044 -->
      <article id="q-js-044" data-question-id="JS-044" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-044: Write a <code>retryWithBackoff(fn, options)</code> utility that honors <code>AbortSignal</code>, uses exponential delay, and skips non-retryable errors.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A production retry helper classifies errors via an <code>isRetryable(err)</code> predicate (skipping immediate client/validation errors such as HTTP 400 or 401), checks <code>signal?.aborted</code> before every attempt, and sleeps for an exponential backoff (<code>baseDelayMs * 2 ** attempt</code> plus optional jitter in production) that aborts immediately when <code>signal</code> triggers so cancelled requests never wait out sleeping timers.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always clean up the <code>abort</code> event listener inside the sleep helper once the timer resolves normally; leaking listeners on a long-lived <code>AbortSignal</code> prevents garbage collection cleanly. In unit tests and deterministic verification, keep jitter configurable (<code>jitterMs = 0</code>) and delays small.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function sleep(ms, signal) {
  if (signal?.aborted) return Promise.reject(signal.reason);
  return new Promise((resolve, reject) =&gt; {
    const onAbort = () =&gt; {
      clearTimeout(id);
      reject(signal.reason);
    };
    const id = setTimeout(() =&gt; {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

async function retryWithBackoff(fn, { retries = 2, baseDelayMs = 2, signal, isRetryable = () =&gt; true } = {}) {
  for (let attempt = 0; ; attempt += 1) {
    signal?.throwIfAborted?.();
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt &gt;= retries || signal?.aborted || !isRetryable(err)) throw err;
      await sleep(baseDelayMs * 2 ** attempt, signal);
    }
  }
}

let calls = 0;
const val = await retryWithBackoff(
  async () =&gt; {
    calls += 1;
    if (calls &lt; 3) throw Object.assign(new Error('503'), { status: 503 });
    return 'recovered';
  },
  { retries: 3, baseDelayMs: 1, isRetryable: (e) =&gt; e.status &gt;= 500 }
);

let clientCalls = 0;
try {
  await retryWithBackoff(
    async () =&gt; {
      clientCalls += 1;
      throw Object.assign(new Error('400'), { status: 400 });
    },
    { retries: 3, baseDelayMs: 1, isRetryable: (e) =&gt; e.status &gt;= 500 }
  );
} catch (err) {
  console.log('val:', val, 'calls:', calls, '| non-retryable calls:', clientCalls, err.message);
}

// Expected output:
// val: recovered calls: 3 | non-retryable calls: 1 400</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Guarding non-retryable 4xx/abort errors, cancelling sleep timers immediately via <code>AbortSignal</code>, listener cleanup, and exponential backoff math.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Retrying every thrown error blindly (including <code>AbortError</code> and <code>400 Bad Request</code>), or forgetting to cancel backoff timers when aborted.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>signal.throwIfAborted()</code> — Node &gt;= 17.3.0; Chrome 100+, Firefox 97+, Safari 15.4+ (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Why should production distributed clients add random jitter onto exponential backoff rather than pure powers of 2?
        </p>
      </article>

      <!-- JS-045 -->
      <article id="q-js-045" data-question-id="JS-045" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">promises-async</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-045: Does the executor function passed to <code>new Promise((resolve, reject) =&gt; ...)</code> run synchronously or asynchronously, and what happens if <code>resolve()</code> is called twice?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> The executor callback passed to <code>new Promise(executor)</code> runs <em>synchronously</em> before <code>new Promise</code> even finishes returning the Promise object. Once <code>resolve</code> or <code>reject</code> transitions the Promise out of <code>pending</code>, its state and value are permanently sealed—so subsequent calls to <code>resolve</code>, <code>reject</code>, or thrown errors after settlement are silently ignored.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note one subtle exception inside Promise executors: although throwing synchronously inside the executor <em>before</em> settling automatically rejects the returned Promise (converting sync throw into async rejection), throwing synchronously <em>after</em> calling <code>resolve(val)</code> is silently swallowed rather than overturning the resolved Promise!
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing Promise construction executes synchronously while <code>.then</code> reactions are always deferred to microtasks, plus one-way immutable settlement.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Expecting <code>new Promise(fn)</code> to defer <code>fn</code> until <code>.then()</code> or <code>await</code> runs.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If you call <code>resolve(anotherPromise)</code> with a rejected inner Promise, can a subsequent <code>reject('override')</code> inside the same executor take precedence?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 3: MODULES: ESM VS COMMONJS                         -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="modules-esm-vs-cjs" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Modules: ESM vs CommonJS (JS-046–JS-051)
      </h2>

      <!-- JS-046 -->
      <article id="q-js-046" data-question-id="JS-046" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">modules</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-046: Compare ES Modules (<code>import</code>/<code>export</code>) and CommonJS (<code>require</code>/<code>module.exports</code>) across static analysis, loading, and tree-shaking.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> ES Modules (ESM) declare top-level static <code>import</code> and <code>export</code> bindings analyzed before executing a single line—enabling asynchronous loading, strict mode by default, top-level <code>await</code>, and bundler tree-shaking (dead-code elimination). CommonJS resolves <code>require(expr)</code> synchronously at runtime and allows dynamic arbitrary property mutation on <code>module.exports</code>, which prevents static pruning of unused exports.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because ESM imports are resolved via a three-step lifecycle (construction, instantiation, evaluation), engines and bundlers such as Webpack and Vite/Rollup trace exact symbol references statically—see our deep dives in <a href="/blogs/webpack-interview-questions" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Webpack interview questions</a> and <a href="/blogs/vite-interview-questions" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Vite interview questions</a>. Also remember ESM does not provide CommonJS globals like <code>__dirname</code> or <code>__filename</code> out of the box (Node provides <code>import.meta.dirname</code> / <code>import.meta.url</code>).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Static parse-time graph vs dynamic runtime evaluation, tree-shaking mechanics, sync vs async resolution, and default strict mode in ESM.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying ESM and CommonJS are merely different syntaxes that compile down identically at runtime.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>import.meta.dirname</code> &amp; <code>import.meta.filename</code> added in Node.js v20.11.0 / v21.2.0 (browsers support <code>import.meta.url</code>; verified 2026-12-28 via Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> Why is destructuring <code>import</code> specifiers forbidden syntactically (<code>import { a: { b } } from './x'</code>) whereas <code>const { a: { b } } = require('./x')</code> works?
        </p>
      </article>

      <!-- JS-047 -->
      <article id="q-js-047" data-question-id="JS-047" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">modules</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-047: Explain live bindings in ES Modules vs copied values in CommonJS when an exported <code>let</code> binding changes.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> ES Module imports hold read-only <em>live bindings</em> pointing directly into the exporting module's variable slot: when the source module executes <code>count += 1</code> on an exported <code>let count</code>, importers immediately observe the new value (yet cannot reassign the import themselves). In CommonJS, destructuring <code>const { count } = require(...)</code> copies the primitive value <code>0</code> at require time, so later updates inside the exporter leave the importer's copy stale.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Beware one subtle exception in ESM: exporting <code>export default count</code> evaluates the expression <em>at that line</em> and binds the snapshot value to the default export slot rather than binding to the <code>let count</code> variable itself! Named exports (<code>export { count }</code> or <code>export let count = 0</code>) retain live binding updates cleanly.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'js047-'));
try {
  fs.writeFileSync(
    path.join(tmpDir, 'counter.mjs'),
    'export let count = 0; export function inc() { count += 1; }'
  );
  fs.writeFileSync(
    path.join(tmpDir, 'counter.cjs'),
    'let count = 0; module.exports = { count, inc() { count += 1; } };'
  );

  const esmMod = await import(pathToFileURL(path.join(tmpDir, 'counter.mjs')).href);
  const req = createRequire(os.tmpdir() + '/');
  const cjsMod = req(path.join(tmpDir, 'counter.cjs'));
  const { count: cjsCopied } = cjsMod;

  esmMod.inc();
  cjsMod.inc();
  console.log('ESM live count:', esmMod.count, '| CJS copied count:', cjsCopied);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

// Expected output:
// ESM live count: 1 | CJS copied count: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding indirect live module memory bindings vs CommonJS object-property snapshot copies, plus read-only importer constraints.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>import { count } from './counter.js'</code> snapshots <code>0</code> forever like CommonJS <code>const { count } = require(...)</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What error occurs if an importing ES module attempts <code>count = 5</code> directly on an imported binding?
        </p>
      </article>

      <!-- JS-048 -->
      <article id="q-js-048" data-question-id="JS-048" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">modules</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-048: How do circular dependencies behave in ES Modules vs CommonJS, and what causes a TDZ <code>ReferenceError</code> vs partial <code>exports</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Neither ESM nor CommonJS forbids circular imports—both prevent infinite loops by caching modules as soon as loading starts. In CommonJS, an unfinished cyclic module returns its partially populated <code>exports</code> object (often missing fields assigned later in the file, or broken entirely if <code>module.exports = ...</code> was reassigned at the bottom). In ESM, all live bindings are pre-linked before execution, so reading a cyclic <code>const</code>/<code>let</code> at module top level before its initializer runs throws a TDZ <code>ReferenceError</code>, whereas accessing it later inside an exported function succeeds via live binding.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also remember hoisting from <a href="/blogs/javascript-interview-questions-fundamentals#q-js-002" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-002</a>: in ESM, exported <code>function</code> declarations are initialized during instantiation <em>before</em> module evaluation starts, so circular imports calling hoisted functions work seamlessly while reading top-level <code>const</code> exports throws until initialization finishes. Long term, extract shared types/helpers into a third leaf module to break the cycle.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'js048-'));
try {
  // CJS cycle: b.cjs sees a's partial exports ({ first: true }), misses second: true
  fs.writeFileSync(
    path.join(tmpDir, 'a.cjs'),
    'exports.first = true; const b = require("./b.cjs"); exports.second = true; exports.seenByB = b.sawSecond;'
  );
  fs.writeFileSync(
    path.join(tmpDir, 'b.cjs'),
    'const a = require("./a.cjs"); exports.sawSecond = String(a.second);'
  );

  // ESM cycle: reading ready BEFORE its initializer throws TDZ ReferenceError
  fs.writeFileSync(
    path.join(tmpDir, 'a.mjs'),
    'import { getVal } from "./b.mjs"; export const duringCycle = getVal(); export const ready = "ok";'
  );
  fs.writeFileSync(
    path.join(tmpDir, 'b.mjs'),
    'import { ready } from "./a.mjs"; export function getVal() { try { return ready; } catch (e) { return e.name; } }'
  );

  const req = createRequire(os.tmpdir() + '/');
  const cjsA = req(path.join(tmpDir, 'a.cjs'));
  const esmA = await import(pathToFileURL(path.join(tmpDir, 'a.mjs')).href);
  console.log('CJS sawSecond:', cjsA.seenByB, '| ESM TDZ during cycle:', esmA.duringCycle);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

// Expected output:
// CJS sawSecond: undefined | ESM TDZ during cycle: ReferenceError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Tracing partial-object caching in CJS vs pre-linked uninitialized TDZ slots in ESM, and knowing why <code>export function</code> survives cycles better than top-level <code>export const</code> reads.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming JavaScript throws a parse error on circular imports or thinking ESM caches partial snapshots just like CommonJS.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does rewriting <code>exports.foo = 1</code> to <code>module.exports = { foo: 1 }</code> at the bottom of a file break cyclic CommonJS consumers completely?
        </p>
      </article>

      <!-- JS-049 -->
      <article id="q-js-049" data-question-id="JS-049" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">modules</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-049: When should you use dynamic <code>import()</code> vs static <code>import</code>, and how does top-level <code>await</code> affect downstream importers?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Use dynamic <code>import(specifier)</code> (which returns a Promise for the module namespace object) inside conditional branches, route handlers, or code-split chunks to defer loading heavy dependencies until actually needed. Meanwhile, top-level <code>await</code> (TLA) turns an ES module into an async dependency: every parent module that statically imports it pauses evaluation until that awaited Promise settles—while unrelated sibling modules continue executing concurrently.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Watch out for two traps with top-level <code>await</code>: a slow network call inside one leaf config module blocks downstream app initialization (though independent sibling branches keep running), and under Node.js's <code>require(esm)</code> feature, CommonJS consumers cannot synchronously <code>require()</code> an ESM file whose graph contains TLA (throwing <code>ERR_REQUIRE_ASYNC_MODULE</code>). Read our deeper guide in <a href="/blogs/js-top-level-await" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Top-Level Await in JavaScript</a>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">async function loadFormatter(enabled) {
  if (!enabled) return (s) =&gt; s;
  // Data URL behaves as a real ESM module resolved dynamically via import()
  const mod = await import('data:text/javascript,export const upper = (s) =&gt; s.toUpperCase();');
  return mod.upper;
}

const inactive = await loadFormatter(false);
const active = await loadFormatter(true);
console.log('disabled:', inactive('hi'), '| dynamic ESM:', active('hi'));

// Expected output:
// disabled: hi | dynamic ESM: HI</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Lazy/conditional loading via dynamic <code>import()</code>, knowing TLA suspends dependent parent module evaluation, and CJS <code>require(esm)</code> incompatibility with TLA.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Treating top-level <code>await</code> as isolated to one file without blocking importing parent modules, or forgetting <code>import()</code> always returns a Promise resolving to a Module Namespace Object (<code>mod.default</code> for default exports).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2020 dynamic <code>import()</code> (Node &gt;= 13.2.0; Chrome 63+, Firefox 67+, Safari 11.1+); ES2022 top-level <code>await</code> (Node &gt;= 14.8.0; Chrome 89+, Firefox 89+, Safari 15+; Node 22/23 <code>require(esm)</code> rejects TLA modules with <code>ERR_REQUIRE_ASYNC_MODULE</code>; verified 2026-12-28 via MDN / Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> What happens if two mutually recursive ESM files use top-level <code>await</code> directly inside each other's initialization path?
        </p>
      </article>

      <!-- JS-050 -->
      <article id="q-js-050" data-question-id="JS-050" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">modules</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-050: Why do <code>import * as ns</code> and <code>export default { ... }</code> vs named exports affect tree-shaking and ESM/CommonJS interop?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Exporting an object via <code>export default { foo, bar }</code> bundles every method into one runtime object literal, making it harder for bundlers to drop unused properties safely compared to static named exports (<code>export function foo() {}</code>). Likewise, dynamic bracket access on a namespace import (<code>ns[dynamicName]</code>) forces bundlers to retain every export in the module. In Node.js interop, importing a CommonJS package exposes <code>module.exports</code> as the <code>default</code> import reliably, while named imports rely on static CJS syntactic detection.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because Node's static CJS analyzer cannot see dynamic properties added conditionally (such as inside an <code>if</code> block or loop), destructuring named imports from CJS like <code>import { helper } from 'cjs-lib'</code> can fail unless you import the default object first (<code>import cjsLib from 'cjs-lib'; const { helper } = cjsLib;</code>). For library authors, prefer pure named ESM exports without re-exporting giant default objects.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Connecting named ESM exports to bundler dead-code elimination, knowing dynamic <code>ns[key]</code> defeats tree-shaking, and understanding CJS <code>default</code> interop caveats in Node.js.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Expecting <code>import { foo } from 'cjs-pkg'</code> to work universally regardless of how <code>'cjs-pkg'</code> builds <code>module.exports</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What role does <code>"sideEffects": false</code> in <code>package.json</code> play alongside named exports for bundler tree-shaking?
        </p>
      </article>

      <!-- JS-051 -->
      <article id="q-js-051" data-question-id="JS-051" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">modules</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-051: Explain <code>package.json</code> <code>"exports"</code> conditional exports and why deep-importing private internal paths fails under Node.js ESM.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> When a package defines the <code>"exports"</code> field in <code>package.json</code>, Node.js (and modern bundlers) strictly encapsulate its public surface: any subpath not listed in <code>"exports"</code> throws <code>ERR_PACKAGE_PATH_NOT_EXPORTED</code>, blocking brittle internal imports like <code>pkg/dist/internal</code>. Conditional keys (<code>"types"</code>, <code>"import"</code>, <code>"require"</code>, <code>"default"</code>) route ESM, CJS, and TypeScript consumers cleanly—with order matters since Node evaluates condition keys top-to-bottom.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Watch out for the <strong>dual-package hazard</strong> when shipping both ESM and CJS builds under <code>"exports"</code>: if an app imports <code>import { state } from 'pkg'</code> while another plugin calls <code>require('pkg')</code>, Node loads both <code>.mjs</code> and <code>.cjs</code> into memory, creating two separate singleton instances (breaking shared registries or <code>instanceof</code> checks). Mitigate this either by placing shared state in one CJS file wrapped cleanly by a thin ESM facade or targeting modern Node ESM cleanly.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding encapsulation via <code>"exports"</code>, condition key priority order (<code>types</code> before <code>import</code>/<code>require</code>), and the dual-package hazard.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Confusing legacy <code>"main"</code> / <code>"module"</code> fields with <code>"exports"</code> or believing <code>"exports"</code> is only read by TypeScript.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Node.js <code>package.json</code> <code>"exports"</code> conditional/subpath exports unflagged in Node &gt;= 12.16.0 / 13.7.0 (verified 2026-12-28 via Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> Why must TypeScript place the <code>"types"</code> condition <em>before</em> <code>"import"</code> and <code>"default"</code> inside an <code>"exports"</code> entry?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 4: PROTOTYPES & PROPERTY DESCRIPTORS                -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="prototypes-descriptors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Prototypes &amp; Classes: Property Descriptors (JS-052)
      </h2>

      <!-- JS-052 -->
      <article id="q-js-052" data-question-id="JS-052" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">prototypes-classes</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-052: Explain <code>Object.defineProperty</code> descriptors (<code>writable</code>, <code>enumerable</code>, <code>configurable</code>) vs <code>Object.seal</code> and <code>Object.freeze</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Every JavaScript property carries metadata attributes: <code>writable</code> controls value reassignment (for data descriptors), <code>enumerable</code> controls visibility in <code>Object.keys()</code> / <code>for...in</code> / <code>JSON.stringify()</code>, and <code>configurable</code> locks deletion or attribute changes (note attributes default to <code>false</code> when calling <code>Object.defineProperty</code> vs <code>true</code> on object literals). <code>Object.seal(obj)</code> marks existing own properties non-configurable and blocks additions, yet still permits changing values if <code>writable: true</code>; <code>Object.freeze(obj)</code> additionally sets <code>writable: false</code> (see <a href="/blogs/javascript-interview-questions-fundamentals#q-js-021" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-021 shallow freeze</a>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In strict mode (including ES modules and <code>class</code> methods), attempting to assign to a <code>writable: false</code> property, add a key to a sealed/frozen object, or <code>delete</code> a <code>configurable: false</code> property throws a <code>TypeError</code> instead of failing silently. Understanding descriptors also explains why prototype methods defined inside ES <code>class</code> bodies are non-enumerable (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-014" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-014</a>) and why <code>Error.message</code> disappears under <code>Object.keys(err)</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const record = { host: 'localhost', port: 3000 };
Object.defineProperty(record, 'secret', {
  value: 'key-123',
  enumerable: false,
  writable: false,
  configurable: false,
});

Object.seal(record);
record.port = 8080; // allowed because sealed leaves writable: true!

let deleteErr = 'none';
try {
  delete record.host;
} catch (err) {
  deleteErr = err.name;
}

console.log('keys:', Object.keys(record).join(','), '| port:', record.port, '| delete:', deleteErr);

// Expected output:
// keys: host,port | port: 8080 | delete: TypeError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing data vs accessor descriptors, <code>defineProperty</code> false-by-default flags, <code>seal</code> allowing updates vs <code>freeze</code> locking values, and strict-mode <code>TypeError</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Thinking <code>Object.seal(obj)</code> prevents modifying existing property values, or forgetting <code>Object.defineProperty</code> defaults flags to <code>false</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When is the <em>only</em> transition still permitted on a non-configurable (<code>configurable: false</code>) data property?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 5: FUNCTIONAL PATTERNS, SYMBOLS & UTILITIES         -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="functional-patterns-utilities" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        5. Functional Patterns, Symbols &amp; Precision Utilities (JS-036, JS-053–JS-055)
      </h2>

      <!-- JS-036 -->
      <article id="q-js-036" data-question-id="JS-036" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">this-binding</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-036: Implement <code>Function.prototype.bind</code> (polyfill), including partial application and behaviour with <code>new</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A spec-faithful <code>myBind(thisArg, ...presetArgs)</code> validates that the receiver is callable, captures <code>presetArgs</code> via closure (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-003" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-003</a>), and returns a wrapper function combining <code>[...presetArgs, ...callArgs]</code>. Crucially, if the wrapper is called with <code>new</code> (<code>new.target</code> is defined), <code>new</code> overrides the bound <code>thisArg</code> (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-008" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-008</a>, <a href="/blogs/javascript-interview-questions-fundamentals#q-js-010" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-010</a>) and forwards construction via <code>Reflect.construct(targetFn, args, new.target === boundFn ? targetFn : new.target)</code>—or prototype linking—so prototype methods and subclass inheritance remain intact.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why interviewers watch out for naive <code>boundFn.prototype = Object.create(targetFn.prototype)</code> vs checking <code>new.target</code>: in native ECMAScript, bound functions actually have <code>boundFn.prototype === undefined</code> and delegate <code>[[Construct]]</code> directly to the target constructor (supporting even ES2015 <code>class</code> constructors, which throw on <code>.apply()</code>!). Checking <code>if (new.target)</code> handles both plain constructors and ES classes cleanly without mutating the target prototype.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">Function.prototype.myBind = function myBind(context, ...presetArgs) {
  if (typeof this !== 'function') {
    throw new TypeError('myBind target must be callable');
  }
  const targetFn = this;

  return function boundWrapper(...callArgs) {
    const mergedArgs = [...presetArgs, ...callArgs];
    if (new.target) {
      // Called with new: ignore context and construct from targetFn
      const actualNewTarget = new.target === boundWrapper ? targetFn : new.target;
      return Reflect.construct(targetFn, mergedArgs, actualNewTarget);
    }
    return targetFn.apply(context, mergedArgs);
  };
};

function User(role, name) {
  this.role = role;
  this.name = name;
  return \`\${this?.prefix || ''}\${role}:\${name}\`;
}
User.prototype.describe = function () {
  return \`\${this.name} (\${this.role})\`;
};

const normalBound = User.myBind({ prefix: 'ctx-' }, 'admin');
const NewBound = User.myBind({ prefix: 'ignored-' }, 'editor');
const created = new NewBound('Kiran');

console.log('normal:', normalBound('Mia'));
console.log('new instance:', created.describe(), created instanceof User, created.prefix);

// Expected output:
// normal: ctx-admin:Mia
// new instance: Kiran (editor) true undefined</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Combining preset and call arguments, throwing <code>TypeError</code> on non-functions, overriding <code>thisArg</code> under <code>new</code>, and keeping <code>instanceof targetFn</code> working cleanly.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Returning <code>(...args) =&gt; targetFn.apply(context, [...presetArgs, ...args])</code>—an arrow wrapper cannot even be called with <code>new</code> (<code>TypeError</code>) and ignores <code>new</code> precedence rules.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If you wanted the polyfill to work without ES2015 <code>Reflect.construct</code> (say in ES5), how would you safely link <code>bound.prototype</code> without letting mutations on <code>bound.prototype</code> affect <code>targetFn.prototype</code>?
        </p>
      </article>

      <!-- JS-053 -->
      <article id="q-js-053" data-question-id="JS-053" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-053: How do Symbols (<code>Symbol()</code>, <code>Symbol.for()</code>, and well-known Symbols) differ from string property keys during iteration and serialization?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Every call to <code>Symbol(desc)</code> creates a guaranteed unique primitive identity (ignoring identical descriptions), whereas <code>Symbol.for(key)</code> shares a cross-realm global symbol registry by string key. Symbol-keyed object properties are intentionally invisible to string-enumeration APIs—<code>for...in</code>, <code>Object.keys()</code>, <code>Object.getOwnPropertyNames()</code>, and <code>JSON.stringify()</code> (recall <a href="/blogs/javascript-interview-questions-fundamentals#q-js-027" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-027</a>)—letting libraries attach metadata or protocols without colliding with user data.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Built-in <em>well-known Symbols</em> hook directly into language behavior: <code>Symbol.iterator</code> customizes <code>for...of</code>, <code>Symbol.asyncIterator</code> powers <code>for await...of</code>, and <code>Symbol.toStringTag</code> sets the label inside <code>Object.prototype.toString.call(val)</code>. To inspect own Symbol properties intentionally (for deep cloning or debugging), call <code>Object.getOwnPropertySymbols(obj)</code> or <code>Reflect.ownKeys(obj)</code>. Note also that shallow object spread <code>{ ...obj }</code> <em>does</em> copy own enumerable Symbol keys!
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const localA = Symbol('id');
const localB = Symbol('id');
const globalA = Symbol.for('app.traceId');
const globalB = Symbol.for('app.traceId');

const payload = {
  user: 'Sam',
  [localA]: 'hidden-meta',
  get [Symbol.toStringTag]() {
    return 'SessionPayload';
  },
};

console.log('unique local:', localA === localB, '| shared global:', globalA === globalB);
console.log('JSON:', JSON.stringify(payload), '| keys:', Object.keys(payload).join(','));
console.log('symbols count:', Object.getOwnPropertySymbols(payload).length);
console.log('toStringTag:', Object.prototype.toString.call(payload));

// Expected output:
// unique local: false | shared global: true
// JSON: {"user":"Sam"} | keys: user
// symbols count: 2
// toStringTag: [object SessionPayload]</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing <code>Symbol()</code> uniqueness vs <code>Symbol.for()</code> global lookup, string-loop / JSON invisibility, and knowing well-known Symbols customize JS protocols.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>Symbol('id') === Symbol('id')</code>, thinking Symbols make properties strictly private (<code>Object.getOwnPropertySymbols</code> can read them), or expecting <code>JSON.stringify</code> to serialize Symbol properties.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Which Symbols are valid keys inside a <code>WeakMap</code> since ES2023—local <code>Symbol()</code> or registered <code>Symbol.for()</code>?
        </p>
      </article>

      <!-- JS-054 -->
      <article id="q-js-054" data-question-id="JS-054" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-054: How do rest parameters (<code>...args</code>) and spread syntax differ from the legacy <code>arguments</code> object inside functions?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Rest parameters (<code>function fn(first, ...rest)</code>) collect only trailing arguments into a genuine <code>Array</code> with full <code>.map()</code>/<code>.filter()</code> methods, work inside arrow functions, and keep parameter arity clear. Legacy <code>arguments</code> is a non-Array array-like object absent in arrow functions, holds <em>all</em> passed arguments regardless of named parameters, and even aliases named parameters silently in sloppy mode.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also avoid treating rest parameters and <code>...spread</code> as the same operation: rest syntax <em>gathers</em> remaining arguments or object/array destructured fields into a new variable, whereas spread syntax <em>expands</em> an iterable inside calls/arrays or copies own enumerable properties inside an object literal (triggering shallow copying—never deep). Note also that a rest parameter does not count toward <code>fn.length</code> (<a href="#q-js-077" class="text-slate-600 dark:text-slate-400">relevant when writing currying helpers</a>).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>...args</code> produces a true <code>Array</code> in both regular and arrow functions, while <code>arguments</code> is array-like and lexically inherited in arrows.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>arguments.map(...)</code> directly without converting via <code>Array.from(arguments)</code> or referencing <code>arguments</code> inside an arrow function expecting its own params.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens when spreading <code>...null</code> or <code>...undefined</code> inside an object literal <code>{ ...x }</code> vs an array literal <code>[...x]</code>?
        </p>
      </article>

      <!-- JS-055 -->
      <article id="q-js-055" data-question-id="JS-055" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">equality-coercion</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-055: Explain JavaScript numeric precision (<code>Number.MAX_SAFE_INTEGER</code>, <code>0.1 + 0.2 !== 0.3</code>) and when to use integer minor units or <code>BigInt</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JavaScript's <code>Number</code> uses IEEE-754 64-bit binary floating point, meaning decimal fractions like <code>0.1</code> cannot be represented exactly in base-2 (causing <code>0.1 + 0.2 === 0.30000000000000004</code>) and integers lose precision past <code>Number.MAX_SAFE_INTEGER</code> (<code>2**53 - 1 = 9,007,199,254,740,991</code>). For currency, store integer minor units (cents/paise); for 64-bit database IDs or cryptography, use <code>BigInt</code> (<code>123n</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Remember three key <code>BigInt</code> rules: (1) you cannot mix <code>BigInt</code> directly with <code>Number</code> in arithmetic (<code>1n + 1</code> throws <code>TypeError</code>), (2) <code>JSON.stringify({ id: 1n })</code> throws <code>TypeError</code> unless serialized explicitly as a string (or via a <code>toJSON</code> / replacer), and (3) integer division truncates toward zero (<code>5n / 2n === 2n</code>). For tolerance comparisons on continuous floats, check <code>Math.abs(a - b) &lt; Number.EPSILON</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">console.log('float equality:', 0.1 + 0.2 === 0.3);
console.log('epsilon check:', Math.abs(0.1 + 0.2 - 0.3) &lt; Number.EPSILON);

// Integer minor units (cents) avoid float drift completely:
const totalCents = 10 + 20;
console.log('integer cents:', totalCents === 30);

// 64-bit safe integer loss vs BigInt
const bigNumA = 9007199254740992; // MAX_SAFE_INTEGER + 1
const bigNumB = 9007199254740993;
console.log('Number loses 64-bit int:', bigNumA === bigNumB);
console.log('BigInt exact:', 9007199254740992n === 9007199254740993n);

// Expected output:
// float equality: false
// epsilon check: true
// integer cents: true
// Number loses 64-bit int: true
// BigInt exact: false</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding IEEE-754 limits, integer cents for money math, <code>BigInt</code> for >53-bit integers, and guarding <code>JSON.stringify</code> / mixed-type operations.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Trying to fix invoice math with <code>Number((a + b).toFixed(2))</code> floats or passing raw <code>BigInt</code> IDs into <code>JSON.stringify()</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>BigInt</code> (ES2020) — Node &gt;= 10.4.0; Chrome 67+, Edge 79+, Firefox 68+, Safari 14+ (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> When parsing a JSON payload from an external API containing a 19-digit numeric ID, why has precision already been lost before your application code touches it?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 6: ITERATORS, GENERATORS & ASYNC ITERATION          -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="iterators-and-generators" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        6. Iterators, Generators &amp; Async Iteration (JS-056–JS-060)
      </h2>

      <!-- JS-056 -->
      <article id="q-js-056" data-question-id="JS-056" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">iterators-generators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-056: Explain the Iterator and Iterable protocols and build a reusable custom range iterable for <code>for...of</code> and spread.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> An <strong>Iterable</strong> is any object implementing a <code>[Symbol.iterator]()</code> method that returns an <strong>Iterator</strong>—an object with a <code>.next()</code> method returning <code>{ value, done }</code>. Separating the factory method <code>[Symbol.iterator]()</code> (returning a fresh cursor per call via closure, <a href="/blogs/javascript-interview-questions-fundamentals#q-js-003" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-003</a>) from the stateful iterator ensures the collection can be traversed multiple times cleanly via <code>for...of</code>, array destructuring, and <code>[...range]</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In contrast, native generator objects returned by <code>function*</code> are <em>single-use</em> iterable iterators (<code>iter[Symbol.iterator]() === iter</code>), meaning once consumed in a <code>for...of</code> loop, iterating the same generator object a second time yields zero elements. Implementing <code>[Symbol.iterator]()</code> on a class or range object avoids materializing huge sequences up front while staying multi-pass safe.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function createRange(start, end) {
  return {
    [Symbol.iterator]() {
      let current = start;
      return {
        next() {
          if (current &lt;= end) {
            return { value: current++, done: false };
          }
          return { value: undefined, done: true };
        },
      };
    },
  };
}

const range = createRange(1, 3);
console.log('first pass:', [...range].join(','));
console.log('second pass reusable:', [...range].join(','));

// Expected output:
// first pass: 1,2,3
// second pass reusable: 1,2,3</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing Iterable (<code>[Symbol.iterator]()</code>) from Iterator (<code>.next()</code>) and avoiding single-use exhaustion bugs when iterated twice.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Returning an array from <code>[Symbol.iterator]()</code> instead of an object with <code>.next()</code>, or holding a single shared mutable cursor outside <code>[Symbol.iterator]()</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>return { value: undefined, done: true }</code> omitted by <code>for...of</code> once <code>done: true</code> flips?
        </p>
      </article>

      <!-- JS-057 -->
      <article id="q-js-057" data-question-id="JS-057" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">iterators-generators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-057: Compare lazy generators and ES2025 Iterator Helpers (<code>Iterator.from</code>) vs chaining <code>.map().filter().slice()</code> on arrays.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Chaining <code>arr.map(...).filter(...).slice(0, 2)</code> eagerly transforms the entire array and allocates a new intermediate array at every stage before keeping two items. Generators (<code>function*</code>, <code>yield*</code>) and ES2025 Iterator Helpers (<code>Iterator.from(seq).map(...).filter(...).take(2)</code>) pull items one at a time lazily—allocating zero intermediate arrays and halting as soon as <code>.take(2)</code> yields the second match.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Even better, <code>Iterator.prototype</code> helpers (<code>.map</code>, <code>.filter</code>, <code>.take</code>, <code>.drop</code>, <code>.flatMap</code>, <code>.toArray</code>) compose directly on built-in <code>Map.prototype.values()</code>, <code>Set</code> iterators, and infinite generators without forcing callers to wrap <code>[...set]</code> into memory first. Also remember <code>yield* iterable</code> delegates cleanly to another generator or iterable without writing an explicit nested loop.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">let visited = 0;
function* naturals() {
  for (let n = 1; ; n += 1) {
    visited += 1;
    yield n;
  }
}

const firstTwoSquaresOfEvens = naturals()
  .filter((n) =&gt; n % 2 === 0)
  .map((n) =&gt; n * n)
  .take(2)
  .toArray();

console.log('result:', firstTwoSquaresOfEvens.join(','), '| items pulled:', visited);

// Expected output:
// result: 4,16 | items pulled: 4</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing eager array allocation per step from pull-based lazy evaluation and short-circuiting infinite sequences cleanly.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>bigArr.map(...).filter(...).slice(0, 5)</code> skips running <code>.map()</code> across all remaining elements after index 5.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2025 Iterator Helpers (<code>Iterator.from</code>, <code>.map</code>, <code>.filter</code>, <code>.take</code>, <code>.toArray</code>) — Node &gt;= 22.0.0; Chrome 122+, Edge 122+, Firefox 131+, Safari 18.4+ (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> Does consuming an ES2025 <code>Iterator</code> pipeline with <code>.take(2)</code> automatically close an underlying generator's <code>finally</code> block?
        </p>
      </article>

      <!-- JS-058 -->
      <article id="q-js-058" data-question-id="JS-058" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">iterators-generators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-058: How do <code>gen.next(val)</code>, <code>gen.return()</code>, and <code>gen.throw()</code> control a generator, and why is the first <code>.next(arg)</code> argument ignored?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Generators support two-way coroutine control: calling <code>gen.next()</code> starts execution from the top of the function and pauses at the first <code>yield</code>—so any argument passed to that very first <code>.next(arg)</code> has no suspended <code>yield</code> expression waiting to receive it and is ignored. Each subsequent <code>gen.next(val)</code> replaces the suspended <code>yield ...</code> expression with <code>val</code>, while <code>gen.throw(err)</code> injects an exception and <code>gen.return(v)</code> forces an early return (still running any active <code>finally</code> block).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          This two-way resume protocol is the historical foundation behind <code>async</code>/<code>await</code> runners (like legacy <code>co</code> or Redux-Saga effects): each <code>yield effect</code> pauses, the driver resolves the async work outside, and feeds the result back in via <code>gen.next(resolvedValue)</code> or <code>gen.throw(err)</code> so errors can be caught with ordinary <code>try/catch</code> inside the generator!
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function* accumulator() {
  const first = yield 'ask-1';
  const second = yield \`got-\${first}\`;
  return first + second;
}

const gen = accumulator();
console.log('1st next (arg ignored):', gen.next(999).value);
console.log('2nd next(10):', gen.next(10).value);
const last = gen.next(5);
console.log('3rd next(5):', last.value, 'done:', last.done);

// Expected output:
// 1st next (arg ignored): ask-1
// 2nd next(10): got-10
// 3rd next(5): 15 done: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding priming (<code>next()</code> #1 reaches first <code>yield</code>), injecting resume values into paused <code>yield</code> expressions, and <code>.return()</code>/<code>.throw()</code> semantics.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Expecting <code>gen.next(999)</code> on the very first call to bind inside the generator body, or misreading <code>const x = yield y</code> as assigning <code>y</code> to <code>x</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If a generator's <code>finally</code> block runs <code>yield 'cleanup'</code> after <code>gen.return('done')</code> is called, what state does <code>gen</code> return immediately?
        </p>
      </article>

      <!-- JS-059 -->
      <article id="q-js-059" data-question-id="JS-059" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">iterators-generators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-059: Write an async generator (<code>async function*</code>) using <code>[Symbol.asyncIterator]</code> and <code>for await...of</code> to paginate a cursor API lazily.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> An <code>async function*</code> combines <code>await</code> with <code>yield</code> so callers iterate asynchronous pages on demand via <code>for await...of</code> without eagerly buffering all pages in memory. Wrapping a paginator in <code>{ [Symbol.asyncIterator]() { ... } }</code> yields one page (or item) per step until <code>nextCursor</code> is <code>null</code>, providing natural backpressure and stopping network fetches immediately if the consumer calls <code>break</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Compare this pull-based model against buffering an array via <code>while (cursor) all.push(...)</code>: a consumer scanning 100 pages for the first matching customer ID fetches only as many pages as needed before breaking out. See also our dedicated guide on <a href="/blogs/js-async-iterators" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Async Iterators &amp; Generators in JavaScript</a>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const pagesDb = new Map([
  ['c0', { items: ['u1', 'u2'], nextCursor: 'c1' }],
  ['c1', { items: ['u3', 'u4'], nextCursor: null }],
]);

function paginateUsers(startCursor = 'c0') {
  return {
    async *[Symbol.asyncIterator]() {
      let cursor = startCursor;
      while (cursor !== null) {
        const page = await Promise.resolve(pagesDb.get(cursor));
        yield* page.items;
        cursor = page.nextCursor;
      }
    },
  };
}

const collected = [];
for await (const user of paginateUsers()) {
  collected.push(user);
  if (user === 'u3') break;
}
console.log('streamed:', collected.join(','));

// Expected output:
// streamed: u1,u2,u3</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Pull-based backpressure, yielding lazily until <code>nextCursor === null</code>, and stopping remaining fetches cleanly on early <code>break</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Fetching every cursor page into a giant array inside a helper and returning a static array wrapper, losing memory bounds and early termination.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2018 <code>for await...of</code> &amp; <code>async function*</code> — Node &gt;= 10.0.0; Chrome 63+, Edge 79+, Firefox 57+, Safari 11.1+ (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> How would you pass an <code>AbortSignal</code> into that async paginator so caller cancellation aborts the in-flight page fetch?
        </p>
      </article>

      <!-- JS-060 -->
      <article id="q-js-060" data-question-id="JS-060" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">iterators-generators</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-060: What happens when you <code>break</code> or <code>throw</code> early inside <code>for...of</code> over a generator holding a resource, and how should cleanup be structured?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Whenever a consumer exits a <code>for...of</code> or <code>for await...of</code> loop early (via <code>break</code>, <code>return</code>, or an exception), JavaScript automatically invokes <code>iterator.return()</code> if defined. On generators, wrapping the <code>yield</code> loop inside <code>try { ... } finally { release(); }</code> guarantees cleanup runs whether the generator finishes naturally or is closed early; cleanup code placed <em>after</em> a loop without <code>finally</code> is skipped completely on <code>break</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note one crucial exception to keep in mind: manually advancing an iterator via repeated <code>it.next()</code> calls <em>without</em> using <code>for...of</code> does not automatically call <code>it.return()</code> if your manual loop breaks early—calling <code>it.return?.()</code> (or using ES2025 explicit resource management where appropriate) avoids leaking handles or timers.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const eventsLog = [];

function* openStream() {
  eventsLog.push('open');
  try {
    yield 1;
    yield 2;
    yield 3;
  } finally {
    eventsLog.push('closed-in-finally');
  }
}

for (const item of openStream()) {
  eventsLog.push(\`item-\${item}\`);
  if (item === 2) break; // for...of automatically triggers .return()!
}

console.log(eventsLog.join(' -&gt; '));

// Expected output:
// open -&gt; item-1 -&gt; item-2 -&gt; closed-in-finally</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>for...of</code> calls <code>.return()</code> automatically on early exit and placing file/timer disposal strictly inside <code>try { ... } finally { ... }</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>closeResource()</code> after the <code>while</code> loop without <code>try/finally</code>, leaking locks or handles whenever consumers <code>break</code> early.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If an async generator runs <code>await flush()</code> inside its <code>finally</code> block when <code>break</code> hits, does <code>for await...of</code> await that cleanup before exiting the loop?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 7: FETCH, ABORTCONTROLLER, INTL & TESTING            -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="fetch-intl-testing" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        7. Fetch, AbortController, Intl &amp; Testing Basics (JS-061–JS-065)
      </h2>

      <!-- JS-061 -->
      <article id="q-js-061" data-question-id="JS-061" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fetch-abort</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-061: Why doesn't <code>fetch()</code> reject on HTTP <code>404</code> or <code>500</code>, how do you guard <code>res.ok</code>, and how do you cancel or time out requests?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>fetch()</code> only rejects on network failures, DNS/CORS blocks, or aborted requests—receiving an HTTP <code>404</code> or <code>500</code> counts as a valid server response so the Promise resolves cleanly. Always check <code>if (!res.ok)</code> (status outside <code>200–299</code>), inspect the response body once safely before throwing a structured error, and pass <code>signal: AbortSignal.timeout(ms)</code> or an <code>AbortController</code> signal so stalled requests cancel cleanly.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also notice what happens to unconsumed response streams in Node.js (Undici) vs browsers: if you check <code>!res.ok</code> and throw <em>without</em> consuming or cancelling <code>res.body</code> (<code>await res.text()</code> or <code>await res.body?.cancel()</code>), keep-alive sockets can stay occupied in Node! For deeper server-side HTTP streaming patterns, see <a href="/blogs/node-native-fetch-streams" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Node.js Native Fetch &amp; Web Streams</a>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import http from 'node:http';

const server = http.createServer((req, res) =&gt; {
  if (req.url === '/missing') {
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }
  setTimeout(() =&gt; {
    if (!res.writableEnded) {
      res.writeHead(200);
      res.end('late');
    }
  }, 200);
});

await new Promise((r) =&gt; server.listen(0, '127.0.0.1', r));
const { port } = server.address();

try {
  // 1. 404 resolves instead of rejecting -> must check res.ok!
  const res = await fetch(\`http://127.0.0.1:\${port}/missing\`);
  if (!res.ok) {
    const body = await res.json();
    console.log('HTTP error caught:', res.status, body.error);
  }

  // 2. AbortSignal.timeout rejects with TimeoutError when server stalls
  try {
    await fetch(\`http://127.0.0.1:\${port}/slow\`, { signal: AbortSignal.timeout(25) });
  } catch (err) {
    console.log('timed out:', err.name);
  }
} finally {
  server.close();
}

// Expected output:
// HTTP error caught: 404 Not found
// timed out: TimeoutError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Checking <code>res.ok</code>, safely reading error bodies (<code>text</code>/<code>json</code>), differentiating HTTP failure from network/abort failure, and distinguishing <code>TimeoutError</code> vs user <code>AbortError</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>fetch('/missing').catch(...)</code> catches HTTP 404/500 responses without inspecting <code>response.ok</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>globalThis.fetch</code> unflagged in Node &gt;= 18.0.0 (Chrome 42+, Firefox 39+, Safari 10.1+); <code>AbortSignal.timeout()</code> requires Node &gt;= 17.3.0 / 16.14.0; Chrome 103+, Edge 103+, Firefox 100+, Safari 16.0+ (verified 2026-12-28 via MDN / Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> What error happens if your handler attempts to call <code>await res.json()</code> followed by <code>await res.text()</code> on the same Response?
        </p>
      </article>

      <!-- JS-062 -->
      <article id="q-js-062" data-question-id="JS-062" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fetch-abort</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-062: How do you combine user cancellation and a deadline timeout cleanly using <code>AbortSignal.any()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>AbortSignal.any([userController.signal, AbortSignal.timeout(5000)])</code> composes multiple abort sources into a single composite <code>AbortSignal</code> that aborts immediately with the first source's <code>signal.reason</code>. Compared with chaining manual <code>addEventListener('abort', ...)</code> hooks and manual <code>setTimeout</code> + <code>clearTimeout</code> teardown, <code>AbortSignal.any()</code> tears down internal listeners automatically without leaking memory on long-lived parent controllers.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always pass an explicit error or string into <code>controller.abort(new Error('...'))</code> (or inspect <code>signal.reason.name</code>) so callers can distinguish user navigation cancellation from a request deadline timeout (<code>TimeoutError</code>) cleanly in logs and UI feedback.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const userController = new AbortController();
const combined = AbortSignal.any([
  userController.signal,
  AbortSignal.timeout(5000),
]);

// User cancels immediately with a custom reason
userController.abort('user-navigated');
console.log('aborted:', combined.aborted, '| reason:', combined.reason);

// Timeout source winning instead
const timed = AbortSignal.any([
  new AbortController().signal,
  AbortSignal.timeout(10),
]);
const keepAlive = setTimeout(() =&gt; {}, 200);
await new Promise((r) =&gt;
  timed.addEventListener(
    'abort',
    () =&gt; {
      clearTimeout(keepAlive);
      r();
    },
    { once: true }
  )
);
console.log('timeout reason name:', timed.reason.name);

// Expected output:
// aborted: true | reason: user-navigated
// timeout reason name: TimeoutError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Signal composition ergonomics, preserving exact <code>signal.reason</code>, and avoiding manual <code>setTimeout</code>/<code>removeEventListener</code> cleanup bugs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Passing an array directly as <code>fetch(url, { signal: [sig1, sig2] })</code> (not valid) or leaking <code>abort</code> listeners on a shared controller across thousands of requests.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>AbortSignal.any()</code> — Node &gt;= 20.0.0; Chrome 116+, Edge 116+, Firefox 124+, Safari 17.4+ (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> What happens if one of the signals passed into <code>AbortSignal.any([...])</code> was already aborted before <code>AbortSignal.any</code> ran?
        </p>
      </article>

      <!-- JS-063 -->
      <article id="q-js-063" data-question-id="JS-063" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fetch-abort</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-063: How do you stream and incrementally decode a large <code>fetch</code> response body without buffering the entire payload or corrupting multi-byte UTF-8 characters?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Read <code>response.body</code> incrementally through a WHATWG <code>ReadableStream</code>—either piping binary chunks through <code>new TextDecoderStream()</code> and iterating with <code>for await...of</code>, or pulling from <code>response.body.getReader()</code> and decoding each chunk with <code>decoder.decode(chunk, { stream: true })</code>. Passing <code>{ stream: true }</code> (or using <code>TextDecoderStream</code>) buffers trailing incomplete UTF-8 byte sequences cleanly across network chunk boundaries instead of turning split multi-byte characters into replacement garble (<code>&#xFFFD;</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          When parsing line-delimited JSON (NDJSON) or SSE AI token streams, maintain a small partial-line buffer across decoded string chunks and split on <code>\n</code> as each chunk arrives, ensuring bounded memory even across multi-gigabyte responses.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Simulate chunk boundary splitting a 3-byte UTF-8 euro sign inside a Response stream
const rawBytes = new TextEncoder().encode('total:€99');
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue(rawBytes.slice(0, 7)); // splits 3-byte € mid-character!
    controller.enqueue(rawBytes.slice(7));
    controller.close();
  },
});

const response = new Response(stream);
let decoded = '';
for await (const textChunk of response.body.pipeThrough(new TextDecoderStream())) {
  decoded += textChunk;
}

console.log('stream decoded:', decoded);

// Expected output:
// stream decoded: total:€99</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Streaming incrementally instead of calling <code>await response.text()</code> and knowing <code>{ stream: true }</code> / <code>TextDecoderStream</code> prevents split multi-byte UTF-8 corruption.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>new TextDecoder().decode(chunk)</code> on every <code>Uint8Array</code> chunk without <code>{ stream: true }</code>, breaking multi-byte emojis or non-ASCII text at chunk boundaries.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>TextDecoderStream</code> — Node &gt;= 16.0.0; Chrome 71+, Edge 79+, Firefox 105+, Safari 14.5+ (<code>ReadableStream[Symbol.asyncIterator]</code>: Chrome 124+, Firefox 110+, Safari 16+; Node &gt;= 18.0.0; verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> When pulling manually with <code>const reader = response.body.getReader()</code>, why must you flush a final empty call <code>decoder.decode()</code> after <code>done === true</code>?
        </p>
      </article>

      <!-- JS-064 -->
      <article id="q-js-064" data-question-id="JS-064" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">intl</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-064: How do <code>Intl.DateTimeFormat</code>, <code>Intl.NumberFormat</code>, <code>Intl.Collator</code>, and <code>Intl.RelativeTimeFormat</code> prevent locale bugs cleanly?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Built-in <code>Intl</code> APIs offload locale-aware formatting, IANA timezones (including DST offsets), currency symbols/grouping, natural numeric sorting (<code>numeric: true</code> on <code>Intl.Collator</code>), and relative labels ("2 days ago") directly to the runtime's ICU data with zero external bundle weight. In loops or virtualized tables, always construct and reuse formatter instances once rather than re-instantiating them on every item render or calling raw <code>String.prototype.localeCompare()</code> repeatedly.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          For instance, Indian numbering groups lakhs and crores cleanly with <code>en-IN</code>, natural version sorting turns <code>['v10', 'v2']</code> into <code>['v2', 'v10']</code> automatically without custom regexes, and <code>Intl.DateTimeFormat</code> converts UTC instants into exact wall-clock strings for any IANA zone like <code>Asia/Kolkata</code> or <code>America/New_York</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const indianNum = new Intl.NumberFormat('en-IN');
const compactNum = new Intl.NumberFormat('en-US', { notation: 'compact' });
const naturalSort = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const istDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

console.log('grouping:', indianNum.format(125000), '| compact:', compactNum.format(125000));
console.log('collator:', ['file10', 'file2', 'file1'].toSorted(naturalSort.compare).join(','));
console.log('relative:', rtf.format(-1, 'day'));
console.log('IST:', istDate.format(new Date('2026-12-28T12:00:00Z')));

// Expected output:
// grouping: 1,25,000 | compact: 125K
// collator: file1,file2,file10
// relative: yesterday
// IST: 28 Dec 2026, 17:30</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Replacing fragile regex/Date offset math with standard zero-dependency <code>Intl</code> formatters and reusing instances outside hot loops for performance.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Constructing a fresh <code>new Intl.DateTimeFormat(...)</code> inside every row render or manually adding <code>+330</code> minutes instead of specifying an IANA <code>timeZone</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>Intl.RelativeTimeFormat</code> — Node &gt;= 12.0.0; Chrome 71+, Edge 79+, Firefox 65+, Safari 14+ (other <code>Intl</code> constructors above are universally supported across all modern browsers and Node with full-ICU; verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Why can calling <code>Intl.NumberFormat('en-US')</code> inside unit tests vary subtly between browser/ICU updates if you assert exact space characters (e.g., narrow no-break space vs regular space)?
        </p>
      </article>

      <!-- JS-065 -->
      <article id="q-js-065" data-question-id="JS-065" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">testing-basics</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-065: How do you unit-test time-dependent, network-dependent, or stateful JavaScript utilities deterministically without slow sleep waits?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Eliminate flakiness and wall-clock waits by mocking timers deterministically (using Node's built-in <code>mock.timers</code> from <code>node:test</code> or Vitest/Jest fake timers), injecting dependencies such as <code>fetchImpl</code> or clocks via parameters rather than mutating globals permanently, and restoring all mocks in <code>try/finally</code> or <code>afterEach</code> hooks. Avoid real <code>await new Promise(r =&gt; setTimeout(r, 500))</code> delays inside unit tests.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice how cleanly <code>mock.timers.enable({ apis: ['setTimeout'] })</code> + <code>mock.timers.tick(ms)</code> verifies debounce/retry expiration logic in microseconds, while <code>mock.fn()</code> records exact call counts and arguments without touching real sockets or external APIs. Keep in mind Node's caveat: references destructured from <code>node:timers</code> before calling <code>mock.timers.enable()</code> will not be intercepted, so rely on global timer calls or import after enabling mocks.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import assert from 'node:assert/strict';
import { mock } from 'node:test';

function debounceSimple(fn, waitMs) {
  let timerId = null;
  return (...args) =&gt; {
    clearTimeout(timerId);
    timerId = setTimeout(() =&gt; fn(...args), waitMs);
  };
}

mock.timers.enable({ apis: ['setTimeout'] });
try {
  const spy = mock.fn();
  const search = debounceSimple(spy, 300);

  search('re');
  mock.timers.tick(150);
  search('react'); // resets 300ms window!
  mock.timers.tick(200); // 200ms after 'react' -> still pending
  assert.strictEqual(spy.mock.callCount(), 0);

  mock.timers.tick(100); // hits 300ms cleanly -> fires once with latest arg
  assert.strictEqual(spy.mock.callCount(), 1);
  console.log('calls:', spy.mock.callCount(), '| last arg:', spy.mock.calls[0].arguments[0]);
} finally {
  mock.timers.reset();
}

// Expected output:
// calls: 1 | last arg: react</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Deterministic fake-timer verification, dependency injection over brittle global monkey-patching, and guaranteed cleanup between test cases.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Using real wall-clock <code>setTimeout</code> waits inside tests for debounce/retry intervals or forgetting <code>mock.timers.reset()</code>, leaking fake time into later suites.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>node:test</code> <code>mock.timers</code> introduced in Node v20.4.0 (options object refined in Node v20.11.0 / v21.2.0; browser/unit test frameworks like Vitest use equivalent <code>vi.useFakeTimers()</code>; verified 2026-12-28 via Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> When combining fake timers with Promise microtasks inside a debounce retry test, why do you sometimes need <code>await Promise.resolve()</code> after advancing timers?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 8: SERIES NAVIGATION, TRAINING & MENTORS            -->
    <!-- ========================================================= -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        8. Series Navigation, Training &amp; 1-on-1 JavaScript Practice
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Review Part 1 or Practice Live with a Mentor</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Revisit Part 1 to lock down closures, <code>this</code> binding, and prototypes, practice mixed questions on our interactive quiz hub, or sharpen your async debugging and system-level code reviews with an engineering mentor.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm pt-2">
          <a href="/blogs/javascript-interview-questions-fundamentals" class="block p-3.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 font-semibold text-indigo-200 transition">
            ← Previous: Part 1 (JS-001–JS-030)
          </a>
          <a href="/blogs/javascript-interview-questions-advanced" class="block p-3.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 font-semibold text-rose-200 transition">
            Next: Part 3 (JS-066–JS-100) →
          </a>
          <a href="/training/full-stack-mern-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-cyan-300 transition">
            Full Stack MERN Training (1:1 &amp; Group) →
          </a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Work 1-on-1 with a vetted JavaScript mentor on async internals, code architecture, and mock interviews:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/javascript-interview-help-in-online" class="underline text-indigo-200 hover:text-white">Online JavaScript Interview Help</a>
            <a href="/mentors/javascript-mentors-in-india" class="underline text-indigo-200 hover:text-white">JavaScript Mentors in India</a>
            <a href="/mentors/javascript-mentors-in-usa" class="underline text-indigo-200 hover:text-white">JavaScript Mentors in USA</a>
          </div>
          <p class="text-slate-400 m-0 pt-1">
            Part of the <a href="/blogs/javascript-interview-questions" class="underline text-indigo-200 hover:text-white">JavaScript Interview Bank Hub</a> • <a href="/interview/javascript" class="underline text-amber-200 hover:text-white">Interactive JS Interview Hub</a>.
          </p>
        </div>
      </div>
    </section>
  </div>
`,
};
