const LAST_UPDATED = "December 28, 2026";
const PUBLISHED_AT = "2026-12-28T19:35:00+05:30";

export const javascriptInterviewQuestions = {
  title: "100 JavaScript Interview Questions & Answers (2026 Guide)",
  description:
    "Master 100 vetted JavaScript interview questions across fundamentals, async internals, performance, and debugging with real code examples.",
  slug: "javascript-interview-questions",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "12 min read",
  difficulty: "All Levels",
  image:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "JavaScript",
    "Interview Prep",
    "Closures",
    "Event Loop",
    "Async JavaScript",
    "Frontend",
  ],
  keywords: [
    "javascript interview questions",
    "100 javascript interview questions",
    "javascript interview questions and answers",
    "senior javascript interview guide",
    "ecmascript interview prep",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/javascript-interview-questions#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/javascript-interview-questions",
        },
        headline: "100 JavaScript Interview Questions & Answers (2026 Guide)",
        description:
          "Master 100 vetted JavaScript interview questions across fundamentals, async internals, performance, and debugging with real code examples.",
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
            name: "100 JavaScript Interview Questions & Answers (2026 Guide)",
            item: "https://www.outlinedev.com/blogs/javascript-interview-questions",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "study-roadmap",
      label: "1. Three-Part Study Roadmap",
    },
    {
      id: "top-20-most-asked",
      label: "2. Top 20 Most Asked Questions (Cheat Sheet)",
    },
    {
      id: "related-deep-dives",
      label: "3. Related Guides & Interactive Practice",
    },
    {
      id: "next-steps-and-mentors",
      label: "4. Training & 1-on-1 Mentors",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 12 min</span>
        <span>•</span>
        <span>100 Questions Across 3 Parts (Node v22.13.1 Verified)</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        100 JavaScript Interview Questions &amp; Answers (2026 Guide)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> Engineers preparing for frontend, full-stack, and Node.js interviews—from foundational language mechanics up to senior live-coding implementations, memory diagnostics, security, and production incident scenarios.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed m-0">
        <strong>How to study this bank:</strong> Work through the three parts in order rather than memorizing isolated answers. Every full question inside Parts 1–3 leads with a 2–3 sentence <em>Short answer</em>, verified runnable code (or explicitly tagged browser-only APIs), interviewer checkpoints, and a realistic follow-up probe.
      </p>
    </header>

    <!-- Collapsible Mobile TOC -->
    <details class="lg:hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
      <summary class="font-bold text-slate-900 dark:text-white cursor-pointer select-none flex items-center justify-between text-base">
        <span>Table of Contents</span>
        <span class="text-xs font-mono text-slate-500">Tap to expand</span>
      </summary>
      <ul class="mt-3 space-y-2 text-sm list-none pl-0">
        <li><a href="#study-roadmap" class="text-blue-700 dark:text-blue-400 font-semibold">1. Three-Part Study Roadmap</a></li>
        <li><a href="#top-20-most-asked" class="text-blue-700 dark:text-blue-400 font-semibold">2. Top 20 Most Asked Questions</a></li>
        <li><a href="#related-deep-dives" class="text-blue-700 dark:text-blue-400 font-semibold">3. Related Guides &amp; Practice</a></li>
        <li><a href="#next-steps-and-mentors" class="text-blue-700 dark:text-blue-400 font-semibold">4. Training &amp; 1-on-1 Mentors</a></li>
      </ul>
    </details>

    <!-- 1. Three-Part Study Roadmap -->
    <section class="space-y-6">
      <h2 id="study-roadmap" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Suggested Study Order: Three Parts (JS-001 to JS-100)
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <a href="/blogs/javascript-interview-questions-fundamentals" class="block p-6 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 hover:border-amber-500 transition shadow-sm no-underline">
          <span class="text-xs font-mono uppercase tracking-wider text-amber-800 dark:text-amber-300 font-bold">Step 1 • JS-001–JS-030</span>
          <h3 class="text-lg font-black text-slate-900 dark:text-white mt-2 mb-2">Part 1: Fundamentals (30)</h3>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed m-0">
            TDZ &amp; hoisting, closures, <code>this</code> binding rules, prototypes &amp; ES classes, coercion, ES2023 immutable array methods, <code>Object.groupBy</code>, and <code>structuredClone</code>.
          </p>
        </a>
        <a href="/blogs/javascript-interview-questions-intermediate" class="block p-6 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/60 hover:border-indigo-500 transition shadow-sm no-underline">
          <span class="text-xs font-mono uppercase tracking-wider text-indigo-800 dark:text-indigo-300 font-bold">Step 2 • JS-031–JS-065</span>
          <h3 class="text-lg font-black text-slate-900 dark:text-white mt-2 mb-2">Part 2: Intermediate (35)</h3>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed m-0">
            Browser &amp; Node.js event loops, Promise combinators &amp; concurrency pools, ESM live bindings vs. CJS, <code>Function.prototype.bind</code> polyfill, generators, streams, <code>Intl</code>, and <code>mock.timers</code>.
          </p>
        </a>
        <a href="/blogs/javascript-interview-questions-advanced" class="block p-6 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/60 hover:border-rose-500 transition shadow-sm no-underline">
          <span class="text-xs font-mono uppercase tracking-wider text-rose-800 dark:text-rose-300 font-bold">Step 3 • JS-066–JS-100</span>
          <h3 class="text-lg font-black text-slate-900 dark:text-white mt-2 mb-2">Part 3: Advanced (35)</h3>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed m-0">
            <code>Proxy</code>/<code>Reflect</code> slots, <code>WeakMap</code>/<code>WeakRef</code>, LRU cache, debounce/throttle/curry/memoize, V8 object shapes, XSS/prototype pollution/ReDoS, and 8 debugging scenarios.
          </p>
        </a>
      </div>
    </section>

    <!-- 2. Top 20 Most Asked -->
    <section class="space-y-6">
      <h2 id="top-20-most-asked" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. Top 20 Most Asked Questions (Quick Revision Index)
      </h2>
      <p class="text-sm text-slate-700 dark:text-slate-300">
        Need high-yield last-hour review? Each card gives the concise short answer and links straight to the full code example, pitfall callout, and follow-up question in Parts 1–3.
      </p>

      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-001: Temporal Dead Zone (TDZ) for let and const vs var hoisting</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-001" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">All declarations register at scope entry, yet <code>var</code> initializes to <code>undefined</code> while <code>let</code> and <code>const</code> stay uninitialized in the TDZ until evaluation, throwing <code>ReferenceError</code> on early reads.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-003: How closures retain outer variables via [[Environment]]</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-003" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Inner functions retain an internal reference to their enclosing lexical environment, keeping live referenced bindings (not snapshots) alive on the heap after the outer function returns.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-004: for (var i) vs for (let i) loop closures with setTimeout</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-004" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>var</code> shares one function-scoped variable across all iterations (<code>3,3,3</code>), whereas <code>let</code> binds a fresh per-iteration lexical scope per loop step (<code>0,1,2</code>).</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-005: Closure-based encapsulated counter factory</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-005" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Keep state in a local <code>let</code> binding and return an <code>Object.freeze</code> API of closure functions rather than mutable <code>this.count</code> object properties.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-009: Arrow functions with this, arguments, and new</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-009" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Arrow functions inherit <code>this</code> and <code>arguments</code> lexically (immune to <code>call</code>/<code>bind</code>) and lack <code>[[Construct]]</code>, making them unsuitable for object methods or constructors.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-010: call, apply, bind, partial application, and chained .bind()</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-010" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>call</code> and <code>apply</code> invoke immediately while <code>bind</code> locks <code>this</code> permanently (subsequent <code>.bind()</code> calls cannot rebind <code>this</code>, though extra preset args still append).</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-014: How ES2015 class syntax differs from plain constructor functions</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-014" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Classes wire prototype and static inheritance under the hood, yet enforce strict mode, TDZ, non-enumerable methods, and throwing <code>TypeError</code> when called without <code>new</code>.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-018: == vs === vs Object.is() around NaN and -0</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-018" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>===</code> avoids coercion yet leaves <code>NaN !== NaN</code> and <code>+0 === -0</code>; <code>Object.is()</code> treats <code>NaN</code> as equal to itself and distinguishes <code>+0</code> from <code>-0</code>.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-021: Shallow const &amp; Object.freeze() vs deep immutability</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-021" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>const</code> only locks variable reassignment and <code>Object.freeze()</code> only locks direct top-level properties, leaving nested arrays and sub-objects mutable.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-023: Mutating sort/splice/reverse vs ES2023 toSorted/toSpliced/with</strong>
            <a href="/blogs/javascript-interview-questions-fundamentals#q-js-023" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 1) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">ES2023 copying array methods return new shallow arrays without mutating inputs in place, avoiding numeric UTF-16 <code>.sort()</code> pitfalls when paired with <code>(a, b) =&gt; a - b</code>.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-031: Event loop scheduling across sync, microtasks, and setTimeout</strong>
            <a href="/blogs/javascript-interview-questions-intermediate#q-js-031" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">After the call stack clears, the runtime drains the entire FIFO microtask queue (<code>Promise.then</code> / <code>queueMicrotask</code>) before running the next single task timer or painting a browser frame.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-033: Sync-to-async suspension and interleaving across await</strong>
            <a href="/blogs/javascript-interview-questions-intermediate#q-js-033" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Statements before the first <code>await</code> run synchronously, then execution pauses and schedules the remainder as a microtask so concurrent calls interleave at each <code>await</code> boundary.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-037: Promise.all, allSettled, race, any &amp; AggregateError</strong>
            <a href="/blogs/javascript-interview-questions-intermediate#q-js-037" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>all</code> fails fast, <code>allSettled</code> collects every outcome, <code>race</code> takes the first settlement (even rejection), and <code>any</code> waits for the first fulfillment or throws <code>AggregateError</code>.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-040: Bounded concurrency async worker pool preserving order</strong>
            <a href="/blogs/javascript-interview-questions-intermediate#q-js-040" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Run N shared async workers pulling from an atomic index cursor into a pre-indexed output array so at most <code>limit</code> requests run at once without chunk-tail idling.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-047: Live bindings in ES Modules vs copied snapshots in CommonJS</strong>
            <a href="/blogs/javascript-interview-questions-intermediate#q-js-047" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">ESM named imports are read-only live views into the source module's binding, whereas destructuring primitives via <code>require()</code> freezes a stale copy at import time.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-061: Guarding res.ok on HTTP 404/500 &amp; cancelling fetch with AbortSignal</strong>
            <a href="/blogs/javascript-interview-questions-intermediate#q-js-061" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 2) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>fetch()</code> resolves cleanly on HTTP 404/500 responses so callers must explicitly check <code>res.ok</code> and pass an <code>AbortController</code> or <code>AbortSignal.timeout()</code> for cancellations.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-069: WeakMap and WeakSet vs Map and Set (GC &amp; non-iterability)</strong>
            <a href="/blogs/javascript-interview-questions-advanced#q-js-069" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Weak keys must be objects or unregistered Symbols, never prevent garbage collection, and intentionally omit <code>.size</code> or <code>.keys()</code> so GC timing stays non-observable.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-075: Implementing debounce with leading/trailing edges and .cancel()</strong>
            <a href="/blogs/javascript-interview-questions-advanced#q-js-075" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Reset the cooldown timer per call, forward dynamic <code>this</code>/arguments with <code>.apply()</code>, suppress duplicate trailing calls when leading fired alone, and expose <code>.cancel()</code> for teardown.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-088: DOM/Stored XSS defenses (textContent, URL allow-lists, sanitization)</strong>
            <a href="/blogs/javascript-interview-questions-advanced#q-js-088" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0">Keep untrusted strings out of <code>innerHTML</code>/<code>javascript:</code> sinks using <code>textContent</code>, strict <code>https:</code>/<code>http:</code> URL parsing, and vetted DOM sanitizers instead of regex tag stripping.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <div class="flex flex-wrap justify-between gap-2 mb-1">
            <strong class="text-slate-900 dark:text-white text-sm">JS-090: localStorage vs HttpOnly; Secure; SameSite cookies for auth tokens</strong>
            <a href="/blogs/javascript-interview-questions-advanced#q-js-090" class="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">Full example (Part 3) →</a>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 m-0"><code>localStorage</code> lets any XSS script read and exfiltrate credentials directly, while <code>HttpOnly; Secure; SameSite</code> cookies block JS reads and pair with CSRF defenses.</p>
        </div>
      </div>
    </section>

    <!-- 3. Related Guides -->
    <section class="space-y-6">
      <h2 id="related-deep-dives" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Companion Deep-Dive Articles &amp; Interactive Practice
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <a href="/interview/javascript" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">Interactive JavaScript Interview Hub →</a>
        <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">Frontend Interview Prep in 2026 →</a>
        <a href="/blogs/var-vs-let-vs-const-javascript" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">var vs let vs const Deep Dive →</a>
        <a href="/blogs/js-async-iterators" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">Async Iterators &amp; Generators →</a>
        <a href="/blogs/node-native-fetch-streams" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">Node.js Native Fetch &amp; Streams →</a>
        <a href="/blogs/node-security-first" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">Zero-Trust Node.js Security →</a>
        <a href="/blogs/webpack-interview-questions" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">40 Webpack Interview Questions →</a>
        <a href="/blogs/vite-interview-questions" class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold text-blue-700 dark:text-blue-400 hover:border-blue-500 transition">35 Vite Interview Questions →</a>
      </div>
    </section>

    <!-- 4. End-of-Page Mentorship & Training -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Structured Training &amp; 1-on-1 JavaScript Mentors
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Practice Mock Interviews &amp; Code Reviews 1-on-1</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Run live mock rounds covering async debugging, JavaScript system implementations, and architecture tradeoffs with a working staff or senior engineer mentor.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2">
          <a href="/training/full-stack-mern-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-cyan-300 transition">
            Full Stack MERN Training (1:1 &amp; Group) →
          </a>
          <a href="/interview/javascript" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-amber-300 transition">
            Practice Interactive JS Interview Hub →
          </a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Vetted JavaScript mentors available by timezone:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/javascript-interview-help-in-online" class="underline text-emerald-200 hover:text-white">Online JavaScript Interview Help</a>
            <a href="/mentors/javascript-mentors-in-india" class="underline text-emerald-200 hover:text-white">JavaScript Mentors in India</a>
            <a href="/mentors/javascript-mentors-in-usa" class="underline text-emerald-200 hover:text-white">JavaScript Mentors in USA</a>
          </div>
        </div>
      </div>
    </section>
  </div>
`,
};
