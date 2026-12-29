const LAST_UPDATED = "December 28, 2026";
const PUBLISHED_AT = "2026-12-28T18:20:00+05:30";

export const javascriptInterviewQuestionsFundamentals = {
  title: "30 JavaScript Fundamentals Interview Questions (Part 1)",
  description:
    "30 essential JavaScript fundamentals questions on scope, closures, this binding, coercion, arrays, and prototypes with code examples.",
  slug: "javascript-interview-questions-fundamentals",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "28 min read",
  difficulty: "Beginner to Intermediate",
  image:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "JavaScript",
    "Interview Prep",
    "Closures",
    "Prototypes",
    "This Binding",
    "ES2024",
  ],
  keywords: [
    "javascript interview questions",
    "javascript fundamentals interview questions",
    "javascript closures this prototypes",
    "ecmascript interview prep",
    "javascript coding interview questions",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/javascript-interview-questions-fundamentals#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/javascript-interview-questions-fundamentals",
        },
        headline: "30 JavaScript Fundamentals Interview Questions (Part 1)",
        description:
          "30 essential JavaScript fundamentals questions on scope, closures, this binding, coercion, arrays, and prototypes with code examples.",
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
            name: "30 JavaScript Fundamentals Interview Questions (Part 1)",
            item: "https://www.outlinedev.com/blogs/javascript-interview-questions-fundamentals",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "scope-hoisting-closures",
      label: "1. Scope, Hoisting & Closures (JS-001–JS-007)",
    },
    {
      id: "this-and-binding",
      label: "2. this & Binding (JS-008–JS-012)",
    },
    {
      id: "prototypes-and-classes",
      label: "3. Prototypes & Classes (JS-013–JS-017)",
    },
    {
      id: "equality-coercion-types",
      label: "4. Equality, Coercion & Data Types (JS-018–JS-022)",
    },
    {
      id: "arrays-objects-iteration",
      label: "5. Arrays, Objects & Iteration Basics (JS-023–JS-027)",
    },
    {
      id: "error-handling-cloning-basics",
      label: "6. Error Handling, Cloning & Basics (JS-028–JS-030)",
    },
    {
      id: "next-steps-and-mentors",
      label: "7. Series Navigation & Practice",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-amber-500 bg-amber-50/70 dark:bg-amber-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 28 min</span>
        <span>•</span>
        <span>Verified with Node v22.13.1 &amp; ECMAScript 2025</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        30 JavaScript Fundamentals Interview Questions (Part 1)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> Engineers preparing for mid-level and senior frontend, full-stack, or Node.js interviews who want crisp ECMAScript-accurate answers without memorizing throwaway trivia.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
        <strong>How to use it:</strong> Start by saying the two-to-three-sentence <em>Short answer</em> aloud as your interview opening, then walk through the runtime mechanics and runnable snippet. Pay close attention to the <strong>Common wrong answer</strong> callout on each question so you do not step into predictable traps. Pair this guide with our <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">2026 frontend interview prep strategy</a> and practice interactively on the <a href="/interview/javascript" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JavaScript Interview Hub</a>.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white/80 dark:bg-slate-900/70 p-4 rounded-xl border border-amber-200 dark:border-amber-800/50">
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Part of the JavaScript Interview Bank:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <strong>Series Hub:</strong> <a href="/blogs/javascript-interview-questions" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">100 JavaScript Interview Questions &amp; Top 20</a></li>
            <li>• <strong>Part 1 (This Page):</strong> Fundamentals (<code>JS-001</code>–<code>JS-030</code>)</li>
            <li>• <strong>Next (Part 2):</strong> <a href="/blogs/javascript-interview-questions-intermediate" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">35 Intermediate JS Interview Questions (JS-031–JS-065)</a></li>
            <li>• <strong>Part 3:</strong> <a href="/blogs/javascript-interview-questions-advanced" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">35 Advanced &amp; Debugging Questions (JS-066–JS-100)</a></li>
          </ul>
        </div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Interactive Practice:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <a href="/interview/javascript" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Live Interactive JavaScript Interview Hub (/interview/javascript)</a></li>
            <li>• <a href="/blogs/javascript-interview-questions#top-20-most-asked" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Top 20 Most Asked Quick Revision</a></li>
            <li>• <strong>Top 10 Most Asked in Part 1:</strong> Badged inline below</li>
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
          <a href="#scope-hoisting-closures" class="font-bold text-slate-900 dark:text-white block mb-1">1. Scope, Hoisting &amp; Closures</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-001" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-001 (TDZ)</a>
            <a href="#q-js-002" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-002 (Fn Hoisting)</a>
            <a href="#q-js-003" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-003 (Closures)</a>
            <a href="#q-js-004" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-004 (var/let Loop)</a>
            <a href="#q-js-005" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-005 (Counter)</a>
            <a href="#q-js-006" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-006 (Lexical Scope)</a>
            <a href="#q-js-007" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-007 (Strict Mode)</a>
          </div>
        </div>
        <div>
          <a href="#this-and-binding" class="font-bold text-slate-900 dark:text-white block mb-1">2. this &amp; Binding</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-008" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-008 (4 Rules)</a>
            <a href="#q-js-009" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-009 (Arrow Fns)</a>
            <a href="#q-js-010" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-010 (call/apply/bind)</a>
            <a href="#q-js-011" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-011 (Detached Method)</a>
            <a href="#q-js-012" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-012 (Standalone vs DOM)</a>
          </div>
        </div>
        <div>
          <a href="#prototypes-and-classes" class="font-bold text-slate-900 dark:text-white block mb-1">3. Prototypes &amp; Classes</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-013" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-013 (Prototype Chain)</a>
            <a href="#q-js-014" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-014 (ES Class Internals)</a>
            <a href="#q-js-015" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-015 (new Operator)</a>
            <a href="#q-js-016" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-016 (#private)</a>
            <a href="#q-js-017" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-017 (Object.hasOwn)</a>
          </div>
        </div>
        <div>
          <a href="#equality-coercion-types" class="font-bold text-slate-900 dark:text-white block mb-1">4. Equality, Coercion &amp; Types</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-018" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-018 (==, ===, Object.is)</a>
            <a href="#q-js-019" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-019 (typeof &amp; Primitives)</a>
            <a href="#q-js-020" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-020 (ToPrimitive)</a>
            <a href="#q-js-021" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-021 (const vs freeze)</a>
            <a href="#q-js-022" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-022 (Falsy &amp; ??)</a>
          </div>
        </div>
        <div>
          <a href="#arrays-objects-iteration" class="font-bold text-slate-900 dark:text-white block mb-1">5. Arrays, Objects &amp; Iteration</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-023" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-023 (toSorted/toSpliced)</a>
            <a href="#q-js-024" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-024 (flatMap &amp; reduce)</a>
            <a href="#q-js-025" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-025 (Object.groupBy)</a>
            <a href="#q-js-026" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-026 (Map/Set vs {})</a>
            <a href="#q-js-027" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-027 (for..in vs for..of)</a>
          </div>
        </div>
        <div>
          <a href="#error-handling-cloning-basics" class="font-bold text-slate-900 dark:text-white block mb-1">6. Errors, Cloning &amp; Basics</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-028" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-028 (finally &amp; cause)</a>
            <a href="#q-js-029" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-029 (structuredClone)</a>
            <a href="#q-js-030" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-030 (Optional ?.)</a>
          </div>
        </div>
      </div>
    </details>

    <!-- Desktop Quick Question Index -->
    <nav aria-label="Question jump links by topic" class="hidden lg:block bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div class="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Jump Index (JS-001 to JS-030)</div>
      <div class="grid grid-cols-2 xl:grid-cols-3 gap-4 text-xs">
        <div>
          <a href="#scope-hoisting-closures" class="font-bold text-slate-900 dark:text-white hover:text-blue-600 block mb-1">1. Scope &amp; Closures</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-001" class="underline decoration-slate-300 hover:text-blue-600">001</a>
            <a href="#q-js-002" class="underline decoration-slate-300 hover:text-blue-600">002</a>
            <a href="#q-js-003" class="underline decoration-slate-300 hover:text-blue-600">003</a>
            <a href="#q-js-004" class="underline decoration-slate-300 hover:text-blue-600">004</a>
            <a href="#q-js-005" class="underline decoration-slate-300 hover:text-blue-600">005</a>
            <a href="#q-js-006" class="underline decoration-slate-300 hover:text-blue-600">006</a>
            <a href="#q-js-007" class="underline decoration-slate-300 hover:text-blue-600">007</a>
          </div>
        </div>
        <div>
          <a href="#this-and-binding" class="font-bold text-slate-900 dark:text-white hover:text-blue-600 block mb-1">2. this &amp; Binding</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-008" class="underline decoration-slate-300 hover:text-blue-600">008</a>
            <a href="#q-js-009" class="underline decoration-slate-300 hover:text-blue-600">009</a>
            <a href="#q-js-010" class="underline decoration-slate-300 hover:text-blue-600">010</a>
            <a href="#q-js-011" class="underline decoration-slate-300 hover:text-blue-600">011</a>
            <a href="#q-js-012" class="underline decoration-slate-300 hover:text-blue-600">012</a>
          </div>
        </div>
        <div>
          <a href="#prototypes-and-classes" class="font-bold text-slate-900 dark:text-white hover:text-blue-600 block mb-1">3. Prototypes &amp; Classes</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-013" class="underline decoration-slate-300 hover:text-blue-600">013</a>
            <a href="#q-js-014" class="underline decoration-slate-300 hover:text-blue-600">014</a>
            <a href="#q-js-015" class="underline decoration-slate-300 hover:text-blue-600">015</a>
            <a href="#q-js-016" class="underline decoration-slate-300 hover:text-blue-600">016</a>
            <a href="#q-js-017" class="underline decoration-slate-300 hover:text-blue-600">017</a>
          </div>
        </div>
        <div>
          <a href="#equality-coercion-types" class="font-bold text-slate-900 dark:text-white hover:text-blue-600 block mb-1">4. Equality &amp; Coercion</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-018" class="underline decoration-slate-300 hover:text-blue-600">018</a>
            <a href="#q-js-019" class="underline decoration-slate-300 hover:text-blue-600">019</a>
            <a href="#q-js-020" class="underline decoration-slate-300 hover:text-blue-600">020</a>
            <a href="#q-js-021" class="underline decoration-slate-300 hover:text-blue-600">021</a>
            <a href="#q-js-022" class="underline decoration-slate-300 hover:text-blue-600">022</a>
          </div>
        </div>
        <div>
          <a href="#arrays-objects-iteration" class="font-bold text-slate-900 dark:text-white hover:text-blue-600 block mb-1">5. Arrays &amp; Objects</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-023" class="underline decoration-slate-300 hover:text-blue-600">023</a>
            <a href="#q-js-024" class="underline decoration-slate-300 hover:text-blue-600">024</a>
            <a href="#q-js-025" class="underline decoration-slate-300 hover:text-blue-600">025</a>
            <a href="#q-js-026" class="underline decoration-slate-300 hover:text-blue-600">026</a>
            <a href="#q-js-027" class="underline decoration-slate-300 hover:text-blue-600">027</a>
          </div>
        </div>
        <div>
          <a href="#error-handling-cloning-basics" class="font-bold text-slate-900 dark:text-white hover:text-blue-600 block mb-1">6. Errors &amp; Cloning</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-028" class="underline decoration-slate-300 hover:text-blue-600">028</a>
            <a href="#q-js-029" class="underline decoration-slate-300 hover:text-blue-600">029</a>
            <a href="#q-js-030" class="underline decoration-slate-300 hover:text-blue-600">030</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- ========================================================= -->
    <!-- TOPIC 1: SCOPE, HOISTING & CLOSURES                       -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="scope-hoisting-closures" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Scope, Hoisting &amp; Closures (JS-001–JS-007)
      </h2>

      <!-- JS-001 -->
      <article id="q-js-001" data-question-id="JS-001" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">scope-hoisting</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-001: What is the Temporal Dead Zone (TDZ) for let and const, and how does it differ from var hoisting?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JavaScript registers <code>var</code>, <code>let</code>, and <code>const</code> declarations when entering their enclosing scope, before executing a single line. While <code>var</code> bindings are initialized immediately to <code>undefined</code>, <code>let</code> and <code>const</code> bindings stay uninitialized in the Temporal Dead Zone (TDZ) until execution reaches their declaration statement, throwing a <code>ReferenceError</code> on early reads.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In the ECMAScript specification, the TDZ is temporal rather than purely lexical: a closure created inside the block before the <code>let</code> line succeeds if invoked after initialization runs. Furthermore, <code>let</code> and <code>const</code> create block-scoped bindings inside the enclosing Lexical Environment (including inside <code>if</code> and <code>for</code> blocks), whereas <code>var</code> ignores non-function blocks and attaches to the nearest function or global Variable Environment. Notice also how <code>let count = 2</code> inside a nested block prevents reading an outer <code>count</code> above it inside that block because the inner declaration already reserved the identifier in that block scope. For a broader walkthrough of global window attachment, see <a href="/blogs/var-vs-let-vs-const-javascript" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">var vs let vs const</a>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function inspectHoisting() {
  console.log('var before:', legacy); // hoisted &amp; initialized to undefined
  var legacy = 'ready';

  try {
    console.log(modern);
  } catch (err) {
    console.log('TDZ read:', err.name);
  }

  const modern = 'initialized';
  console.log('after decl:', modern);
}

inspectHoisting();

// Expected output:
// var before: undefined
// TDZ read: ReferenceError
// after decl: initialized</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Whether you distinguish scope-entry binding creation (both hoist) from initialization timing (<code>undefined</code> for <code>var</code> vs uninitialized TDZ for <code>let</code>/<code>const</code>).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming "<code>let</code> and <code>const</code> are not hoisted at all"—which fails to explain why referencing an outer variable above an inner <code>let</code> still throws <code>ReferenceError</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does <code>typeof undeclaredVar</code> return <code>"undefined"</code> safely while <code>typeof x</code> throws <code>ReferenceError</code> inside <code>let x</code>'s TDZ?
        </p>
      </article>

      <!-- JS-002 -->
      <article id="q-js-002" data-question-id="JS-002" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">scope-hoisting</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-002: How do function declarations, function expressions, and arrow functions differ during hoisting?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Top-level or function-body function declarations are hoisted with both their identifier and function object ready to call before the declaration line. Function expressions and arrow functions assigned to variables follow the variable keyword's rule: <code>var</code> starts as <code>undefined</code> (calling it throws <code>TypeError: ... is not a function</code>), whereas <code>const</code> and <code>let</code> stay in the TDZ (throwing <code>ReferenceError</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Under ECMA-262 instantiation, function declarations inside the same scope bind before statements execute, letting mutually recursive helpers call each other regardless of file order. However, placing a function declaration inside a block (<code>if (flag) { function f() {} }</code>) triggers Annex B web-compatibility rules in sloppy mode and strict block scoping in ES modules, so assigning an arrow or function expression to <code>const</code> inside blocks is safer and predictable.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">console.log(greet('Ada'));

function greet(name) {
  return \`Hello, \${name}\`;
}

try {
  legacyExpr();
} catch (err) {
  console.log('var fn expr:', err.name);
}
var legacyExpr = function () {};

try {
  arrowFn();
} catch (err) {
  console.log('const arrow:', err.name);
}
const arrowFn = () =&gt; {};

// Expected output:
// Hello, Ada
// var fn expr: TypeError
// const arrow: ReferenceError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact exception types and binding mechanics: <code>TypeError</code> on calling an <code>undefined</code> <code>var</code> binding vs <code>ReferenceError</code> in <code>const</code>/<code>let</code> TDZ vs runnable hoisted declaration.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying <code>var fn = function() {}</code> throws a <code>ReferenceError</code> just like <code>const fn = () => {}</code> when invoked before its assignment line.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When a function declaration shares the exact same name as a <code>var</code> variable in the same scope, which binding wins before and after assignment?
        </p>
      </article>

      <!-- JS-003 -->
      <article id="q-js-003" data-question-id="JS-003" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">closures</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-003: What is a closure in JavaScript, and why does an inner function retain outer variables after the outer function returns?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A closure is the combination of a function and the lexical environment in which it was created. Because every function stores an internal <code>[[Environment]]</code> reference to its enclosing scope record, the garbage collector keeps referenced outer variables alive on the heap even after the outer call frame pops off the stack.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Crucially, closures capture live variable <em>bindings</em>, not frozen copies taken at function definition time. If an outer variable changes after the inner function is created—or if two inner functions share the same outer variable—every closure observes and mutates the shared binding. This mechanism powers module privacy, event handlers, partial application, and stateful utilities without global variables.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function createGreeter(prefix) {
  let label = prefix;
  return {
    say: (name) =&gt; \`\${label}, \${name}\`,
    updatePrefix: (next) =&gt; {
      label = next;
    },
  };
}

const greeter = createGreeter('Hi');
console.log(greeter.say('Dev'));
greeter.updatePrefix('Welcome');
console.log(greeter.say('Dev'));

// Expected output:
// Hi, Dev
// Welcome, Dev</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding lexical <code>[[Environment]]</code> retention on the heap and proving closures hold live references rather than one-time value snapshots.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying "closures copy outer primitive values when defined" or claiming all variables in a function are deleted as soon as the function returns.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When a large temporary array sits in the outer scope alongside a closure that doesn't mention it, can the array still be reclaimed by GC?
        </p>
      </article>

      <!-- JS-004 -->
      <article id="q-js-004" data-question-id="JS-004" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">closures</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-004: Why does a <code>for (var i = 0; i &lt; 3; i++)</code> loop with <code>setTimeout</code> log 3, 3, 3, while <code>let</code> logs 0, 1, 2?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> With <code>var</code>, there is only one single function-scoped binding for <code>i</code> shared across all three callbacks; by the time the timers execute after the loop ends, <code>i</code> equals <code>3</code>. With <code>let</code> in a <code>for</code> header, ECMAScript creates a fresh per-iteration lexical environment binding for <code>i</code> initialized from the previous iteration's count.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Many developers think <code>setTimeout(..., 0)</code> is special here, yet the same capture rule applies to synchronous array pushes like <code>callbacks.push(() =&gt; i)</code>. Before ES2015 introduced per-iteration <code>let</code> bindings, engineers solved this with an IIFE (<code>((j) =&gt; ...)(i)</code>) or passing arguments via <code>setTimeout(fn, delay, i)</code> to introduce a fresh parameter binding per iteration.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const varResults = [];
const letResults = [];

for (var i = 0; i &lt; 3; i++) {
  varResults.push(() =&gt; i);
}

for (let j = 0; j &lt; 3; j++) {
  letResults.push(() =&gt; j);
}

console.log('var:', varResults.map((fn) =&gt; fn()).join(','));
console.log('let:', letResults.map((fn) =&gt; fn()).join(','));

// Expected output:
// var: 3,3,3
// let: 0,1,2</code></pre>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const timerVar = [];
const timerLet = [];
let remaining = 6;

function flushWhenReady() {
  remaining -= 1;
  if (remaining === 0) {
    console.log('setTimeout var:', timerVar.join(','));
    console.log('setTimeout let:', timerLet.join(','));
  }
}

for (var i = 0; i &lt; 3; i++) {
  setTimeout(() =&gt; {
    timerVar.push(i);
    flushWhenReady();
  }, 0);
}

for (let j = 0; j &lt; 3; j++) {
  setTimeout(() =&gt; {
    timerLet.push(j);
    flushWhenReady();
  }, 0);
}

// Expected output:
// setTimeout var: 3,3,3
// setTimeout let: 0,1,2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding single shared binding (<code>var</code>) vs ECMAScript's per-iteration lexical binding creation (<code>for (let ...)</code>).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>let</code> makes <code>setTimeout</code> run synchronously or prevents callbacks from forming closures.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does <code>for (const x of items)</code> succeed with <code>const</code>, whereas <code>for (const i = 0; i &lt; 3; i++)</code> throws <code>TypeError</code>?
        </p>
      </article>

      <!-- JS-005 -->
      <article id="q-js-005" data-question-id="JS-005" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">closures</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-005: Implement a closure-based counter factory exposing increment, decrement, and value without allowing external mutation.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Keep the numeric counter state as a local <code>let</code> binding inside the factory function and return an object whose methods read and update that lexical binding. Because callers never receive a reference to the variable itself (and methods read closure scope rather than <code>this.count</code>), external writes like <code>counter.count = 999</code> cannot corrupt internal state.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Adding <code>Object.freeze(...)</code> to the returned API object prevents callers from accidentally overwriting or monkey-patching methods too, while exposing <code>value()</code> as a read method (or getter) keeps callers in sync whenever state changes. Unlike classes using <code>#private</code> fields, closure encapsulation relies purely on lexical scope and works regardless of whether a method is detached as a callback.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function createCounter(initial = 0) {
  let count = initial;
  return Object.freeze({
    increment: () =&gt; ++count,
    decrement: () =&gt; --count,
    value: () =&gt; count,
  });
}

const counter = createCounter(10);
counter.increment();
counter.increment();
counter.decrement();
try {
  counter.count = 999; // throws TypeError on frozen object in strict mode
} catch (err) {
  console.log('mutation blocked:', err.name);
}
console.log('value:', counter.value());

// Expected output:
// mutation blocked: TypeError
// value: 11</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Practical encapsulation via lexical scope, safe method detachment (no <code>this</code> dependence), and returning a read-only surface.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Storing <code>count</code> as an own property on the returned object and returning <code>{ count, increment() { return ++this.count; } }</code>, which leaves <code>counter.count</code> mutable.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When you create 50,000 instances of a counter or widget, what is the memory tradeoff between closure methods per instance vs shared methods on a class prototype?
        </p>
      </article>

      <!-- JS-006 -->
      <article id="q-js-006" data-question-id="JS-006" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">scope-hoisting</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-006: How does lexical (static) scope differ from dynamic scope, and how does shadowing work?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JavaScript uses lexical (static) scope: identifier lookup walks outward through the scopes where a function was <em>written in source code</em>, never through the runtime call stack. Shadowing occurs when an inner block or function declares a variable with the same name, hiding the outer binding only inside that inner scope without modifying it.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Every Lexical Environment holds a pointer (<code>OuterEnv</code>) to its statically enclosing environment determined at parse/creation time. When <code>logRole()</code> is declared at module level and called from inside <code>runAsAdmin()</code>, <code>logRole</code> resolves <code>role</code> via its parent (module scope), completely ignoring any local <code>const role = 'admin'</code> inside <code>runAsAdmin()</code>. Note that <code>this</code> is the prominent exception in JavaScript—for non-arrow functions, <code>this</code> is dynamically resolved at call time rather than lexically.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const role = 'guest';

function readRole() {
  return role; // resolves statically via module scope, ignoring caller's scope
}

function runWithShadow() {
  const role = 'admin'; // shadows outer role only inside runWithShadow
  return [role, readRole()];
}

console.log(runWithShadow().join(' | '));
console.log('outer untouched:', role);

// Expected output:
// admin | guest
// outer untouched: guest</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Tracing <code>OuterEnv</code> links via declaration site rather than call-stack depth, and distinguishing safe shadowing from outer reassignment.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>readRole()</code> prints <code>'admin'</code> because <code>runWithShadow</code> called it while <code>role = 'admin'</code> was active on the stack.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Is there any construct in JavaScript that resolves variables dynamically rather than lexically (hint: think <code>this</code> or legacy <code>with</code>)?
        </p>
      </article>

      <!-- JS-007 -->
      <article id="q-js-007" data-question-id="JS-007" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">scope-hoisting</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-007: How does strict mode change accidental globals, silent assignment failures, eval scope, and ES modules?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Strict mode converts silent sloppy-mode footguns into explicit runtime errors: assigning to an undeclared identifier throws <code>ReferenceError</code> instead of creating a global property, writing to a read-only or frozen property throws <code>TypeError</code>, duplicate parameter names fail syntax parsing, and direct <code>eval</code> gets its own local scope rather than leaking <code>var</code> declarations outward.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Importantly, ES Modules (<code>import</code>/<code>export</code> files or <code>"type": "module"</code>) and all <code>class</code> bodies run in strict mode automatically without writing <code>"use strict"</code>. CommonJS files and classic inline browser <code>&lt;script&gt;</code> tags default to sloppy mode unless the directive appears as the first statement of the script or function.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// ES Modules and class bodies enforce strict mode automatically
const settings = Object.freeze({ retries: 3 });

try {
  settings.retries = 10; // TypeError in strict mode (silent no-op in sloppy mode)
} catch (err) {
  console.log('frozen write:', err.name);
}

eval('var leaked = 42;');
console.log('eval leak visible?:', typeof leaked);

// Expected output:
// frozen write: TypeError
// eval leak visible?: undefined</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing strict mode catches silent property assignment bugs early (<code>TypeError</code>/<code>ReferenceError</code>) and is implicit in ESM and <code>class</code> syntax.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Thinking <code>"use strict"</code> is still required at the top of <code>.mjs</code> files or <code>class</code> bodies to avoid sloppy-mode coercion of <code>this</code> and silent failures.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does concatenating a sloppy third-party script with a strict script inside one bundle without wrapping cause subtle failures?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 2: THIS & BINDING                                   -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="this-and-binding" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. this &amp; Binding (JS-008–JS-012)
      </h2>

      <!-- JS-008 -->
      <article id="q-js-008" data-question-id="JS-008" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">this-binding</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-008: How is <code>this</code> determined at call time for regular functions, and what are the four binding rules in precedence order?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> For regular (non-arrow) functions, <code>this</code> depends strictly on how the call site invokes the function, following four precedence rules from highest to lowest: <code>new</code> constructor binding, explicit binding (<code>call</code>/<code>apply</code>/<code>bind</code>), implicit receiver binding (<code>obj.fn()</code>), and default binding (<code>undefined</code> in strict mode, <code>globalThis</code> in sloppy mode).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Inspecting the call expression rather than the declaration tells you the answer immediately. Even when a function is defined deep inside an object literal, assigning <code>const ref = obj.fn</code> and calling <code>ref()</code> removes the base reference at the call site, dropping from implicit binding down to default binding. Meanwhile, invoking <code>new</code> always wins—even over a previously bound <code>fn.bind(obj)</code> receiver.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function whoAmI(tag) {
  this.lastTag = tag;
  return this.name;
}

const implicitObj = { name: 'implicit', whoAmI };
const explicitObj = { name: 'explicit' };

console.log('1. implicit:', implicitObj.whoAmI('a'));
console.log('2. explicit:', whoAmI.call(explicitObj, 'b'));

const BoundCtor = whoAmI.bind({ name: 'bound' });
const instance = new BoundCtor('c'); // new overrides bind!
console.log('3. new wins tag:', instance.lastTag, 'name:', String(instance.name));

// Expected output:
// 1. implicit: implicit
// 2. explicit: explicit
// 3. new wins tag: c name: undefined</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Ability to rank <code>new &gt; explicit &gt; implicit &gt; default</code> unambiguously and prove why call-site syntax dictates <code>this</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>this</code> refers to the function object itself or permanently points to the object literal containing its definition.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens to <code>this</code> if you call <code>(true &amp;&amp; obj.method)()</code> vs <code>(obj.method)()</code>?
        </p>
      </article>

      <!-- JS-009 -->
      <article id="q-js-009" data-question-id="JS-009" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">this-binding</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-009: Why do arrow functions behave differently with <code>this</code>, <code>arguments</code>, and <code>new</code>, and when should you avoid them?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Arrow functions have no own <code>this</code>, <code>arguments</code>, <code>super</code>, or <code>new.target</code> binding—they resolve those lexically from the enclosing non-arrow scope, and they lack an internal <code>[[Construct]]</code> slot so calling them with <code>new</code> throws <code>TypeError</code>. Even <code>.call()</code>, <code>.apply()</code>, and <code>.bind()</code> cannot override an arrow function's captured <code>this</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Avoid arrow functions for plain object methods and prototype methods because an object literal does not introduce a scope; an arrow written directly inside <code>const user = { name: 'A', say: () =&gt; this.name }</code> captures the outer module/window <code>this</code> instead of <code>user</code>. Conversely, arrow functions excel as callbacks <em>inside</em> an existing method or constructor so nested async or array callbacks keep the outer instance's <code>this</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const account = {
  owner: 'Neha',
  greetRegular() {
    return () =&gt; \`Owner: \${this.owner}\`; // inherits method's this (account)
  },
  greetBrokenArrow: () =&gt; typeof this, // inherits module/lexical this (undefined in ESM)
};

const innerArrow = account.greetRegular();
console.log(innerArrow.call({ owner: 'Other' })); // .call() cannot override arrow this
console.log('broken object arrow this:', account.greetBrokenArrow());

try {
  new innerArrow();
} catch (err) {
  console.log('new on arrow:', err.name);
}

// Expected output:
// Owner: Neha
// broken object arrow this: undefined
// new on arrow: TypeError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding lexical <code>this</code>/<code>arguments</code> lookup, immunity to <code>call</code>/<code>bind</code>, missing <code>[[Construct]]</code>, and recognizing object literals do not create scopes.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying arrow functions automatically bind <code>this</code> to the object literal they sit inside (<code>account.greetBrokenArrow()</code>).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What are the memory and inheritance tradeoffs of defining class methods as arrow class fields (<code>handleClick = () =&gt; ...</code>) instead of prototype methods?
        </p>
      </article>

      <!-- JS-010 -->
      <article id="q-js-010" data-question-id="JS-010" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">this-binding</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-010: Compare <code>call</code>, <code>apply</code>, and <code>bind</code>—and what happens when you chain <code>.bind(a).bind(b)</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>call</code> and <code>apply</code> invoke the function immediately with an explicit <code>this</code> value—<code>call</code> takes comma-separated arguments while <code>apply</code> takes an array-like list. <code>bind</code> returns a new exotic Bound Function wrapping the target with a locked <code>this</code> and optional preset leading arguments; chaining <code>fn.bind(a).bind(b)</code> never overrides <code>a</code> because bound <code>this</code> is immutable to subsequent <code>bind</code>, <code>call</code>, or <code>apply</code> calls.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice one subtle detail when chaining <code>.bind()</code>: although the second <code>.bind(b, 'arg2')</code> fails to rebind <code>this</code>, it <em>does</em> continue partially applying extra leading arguments onto the outer bound function! In modern code, spread syntax (<code>fn.call(ctx, ...args)</code>) covers most dynamic <code>apply</code> cases cleanly without nested argument arrays.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function formatInvoice(currency, amount) {
  return \`\${this.org}: \${currency} \${amount}\`;
}

const acme = { org: 'Acme' };
const beta = { org: 'Beta' };

console.log(formatInvoice.call(acme, 'USD', 50));
console.log(formatInvoice.apply(beta, ['EUR', 75]));

// Chaining .bind(): first bound 'this' wins permanently, partial args still append
const boundTwice = formatInvoice.bind(acme, 'INR').bind(beta, 1200);
console.log(boundTwice());

// Expected output:
// Acme: USD 50
// Beta: EUR 75
// Acme: INR 1200</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Immediate invocation vs deferred bound wrapper, partial application semantics, and knowing <code>this</code> binding on <code>.bind</code> is one-shot (unless invoked via <code>new</code>).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Expecting the second <code>.bind(beta)</code> call to overwrite <code>this</code> to <code>beta</code> and print <code>Beta: INR 1200</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>boundFn.prototype</code> equal to <code>undefined</code>, and how does <code>new boundFn()</code> still construct an instance of the original function?
        </p>
      </article>

      <!-- JS-011 -->
      <article id="q-js-011" data-question-id="JS-011" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">this-binding</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-011: Why does passing <code>user.greet</code> as a callback lose its <code>this</code> context, and how do you fix it?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Writing <code>schedule(user.greet)</code> passes only the function object reference, detaching it from <code>user</code>. When the scheduler later invokes that reference as a standalone call <code>cb()</code>, the dot-notation receiver is gone, so <code>this</code> defaults to <code>undefined</code> in strict mode.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Fix detached callbacks in one of three idiomatic ways: wrap the invocation in an arrow callback (<code>() =&gt; user.greet()</code>) so the dot call happens at runtime, pre-bind once via <code>user.greet.bind(user)</code> (saving that single bound reference if you later call <code>removeEventListener</code>), or pass an array method's <code>thisArg</code> parameter where supported.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function invokeCallback(cb) {
  return cb();
}

const user = {
  name: 'Riya',
  greet() {
    return \`Hi \${this.name}\`;
  },
};

try {
  invokeCallback(user.greet);
} catch (err) {
  console.log('detached:', err.name);
}

console.log('arrow wrap:', invokeCallback(() =&gt; user.greet()));
console.log('bound ref:', invokeCallback(user.greet.bind(user)));

// Expected output:
// detached: TypeError
// arrow wrap: Hi Riya
// bound ref: Hi Riya</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Spotting implicit binding loss when a property lookup (<code>user.greet</code>) is separated from invocation (<code>cb()</code>), plus knowing clean fixes.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming JavaScript bundles the <code>user</code> object along with <code>user.greet</code> as a bound method descriptor like Python bound methods.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does <code>el.removeEventListener('click', this.onClick.bind(this))</code> fail to clean up a listener registered with <code>.bind(this)</code>?
        </p>
      </article>

      <!-- JS-012 -->
      <article id="q-js-012" data-question-id="JS-012" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">this-binding</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-012: In strict mode vs sloppy mode, what is <code>this</code> in a standalone function call and inside a browser DOM event listener?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In a standalone strict-mode call (<code>fn()</code> inside ES modules or <code>"use strict"</code>), <code>this</code> is <code>undefined</code>; in sloppy mode it coerces to <code>globalThis</code> (<code>window</code> in browsers). Inside a browser DOM <code>addEventListener</code> callback, non-arrow listener functions have <code>this</code> explicitly set by the browser to <code>event.currentTarget</code> (the element the listener was attached to), whereas arrow listeners capture outer lexical <code>this</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Distinguishing <code>event.currentTarget</code> (<code>this</code> on the handler element) from <code>event.target</code> (the innermost child node clicked) prevents common event-delegation bugs when clicking nested icons inside a button. Using arrow listeners with <code>event.currentTarget</code> removes any strict/sloppy or listener-binding surprise altogether.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Runnable in Node ESM (strict by default) vs sloppy Function
function checkStrictThis() {
  return this;
}
const sloppyCheck = new Function('return this === globalThis;');

console.log('ESM standalone this:', checkStrictThis());
console.log('Sloppy standalone this === globalThis:', sloppyCheck());

// Expected output:
// ESM standalone this: undefined
// Sloppy standalone this === globalThis: true</code></pre>
        <pre data-run="no-run" data-skip-reason="Browser DOM API (requires document.querySelector and DOM click EventTarget)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Browser-only DOM listener behavior (not executed in Node)
const saveBtn = document.querySelector('#save-btn');
saveBtn.addEventListener('click', function (event) {
  // Regular function: this === event.currentTarget (saveBtn), even in strict mode
  console.log(this === event.currentTarget); // true
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing strict <code>undefined</code> vs sloppy global default binding, plus DOM <code>addEventListener</code> calling non-arrow listeners with <code>.call(event.currentTarget, event)</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Stating <code>this</code> is always <code>window</code> in any standalone function call or confusing <code>this</code> inside an event handler with <code>event.target</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> DOM <code>addEventListener</code> <code>currentTarget</code> binding applies to Web Browsers; standalone ES module behavior applies in Node.js and all modern browsers (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Inside an object method calling <code>saveBtn.addEventListener('click', this.handleClick)</code>, why does <code>this</code> point to <code>saveBtn</code> instead of your class instance?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 3: PROTOTYPES & CLASSES                             -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="prototypes-and-classes" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Prototypes &amp; Classes (JS-013–JS-017)
      </h2>

      <!-- JS-013 -->
      <article id="q-js-013" data-question-id="JS-013" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">prototypes-classes</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-013: Explain the prototype chain (<code>[[Prototype]]</code>, <code>Object.getPrototypeOf</code>, and <code>.prototype</code> on constructors) and how property lookup works.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Every ordinary JavaScript object holds an internal <code>[[Prototype]]</code> link pointing to a parent object (inspectable via <code>Object.getPrototypeOf(obj)</code>) or <code>null</code> at the end of the chain. On constructor functions, the public <code>Fn.prototype</code> property is simply the object that becomes <code>[[Prototype]]</code> of instances created with <code>new Fn()</code>—it is not <code>Fn</code>'s own prototype (which is <code>Function.prototype</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          When reading <code>obj.prop</code>, the engine checks own properties on <code>obj</code> first, then walks <code>[[Prototype]]</code> links upward until it either finds the property or hits <code>null</code> (returning <code>undefined</code>). Conversely, normal property writes (<code>obj.prop = value</code>) create or update an <em>own</em> property on <code>obj</code> (shadowing inherited data properties rather than mutating the shared prototype, unless a prototype accessor setter or read-only data descriptor blocks it). Avoid legacy <code>__proto__</code> in application logic; prefer <code>Object.getPrototypeOf</code> and <code>Object.create</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function Service(name) {
  this.name = name;
}
Service.prototype.ping = function () {
  return \`\${this.name}:ok\`;
};

const api = new Service('auth');

console.log('instance proto === Ctor.prototype:', Object.getPrototypeOf(api) === Service.prototype);
console.log('Ctor proto === Function.prototype:', Object.getPrototypeOf(Service) === Function.prototype);
console.log('top of chain:', Object.getPrototypeOf(Object.prototype));
console.log(api.ping());

// Expected output:
// instance proto === Ctor.prototype: true
// Ctor proto === Function.prototype: true
// top of chain: null
// auth:ok</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Clean distinction between <code>Object.getPrototypeOf(instance)</code> (<code>[[Prototype]]</code>) vs <code>Ctor.prototype</code>, plus understanding read lookup vs write shadowing.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Confusing <code>Service.prototype</code> with <code>Object.getPrototypeOf(Service)</code> (<code>Function.prototype</code>) or saying modifying an instance property alters <code>Service.prototype</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>Object.setPrototypeOf(obj, nextProto)</code> discouraged on hot objects after creation?
        </p>
      </article>

      <!-- JS-014 -->
      <article id="q-js-014" data-question-id="JS-014" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">prototypes-classes</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-014: How does ES2015 <code>class</code> work under the hood with prototypes, and what rules differ from plain constructor functions?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Under the hood, an ES2015 <code>class</code> defines a constructor function whose prototype holds the instance methods and whose constructor itself links to the parent constructor via <code>extends</code> (allowing static method inheritance). However, <code>class</code> adds strict runtime semantics not present in plain functions: class declarations remain in the TDZ, all body code executes in strict mode, prototype methods are non-enumerable, and invoking a class without <code>new</code> throws <code>TypeError</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          With <code>extends</code>, subclasses also get a distinct constructor initialization order: JavaScript allocates the instance inside the base class (or native built-in like <code>Error</code> or <code>Array</code>), so accessing <code>this</code> before calling <code>super()</code> in a derived constructor throws <code>ReferenceError</code>. Static inheritance (<code>Object.getPrototypeOf(Dog) === Animal</code>) also lets subclasses inherit static helpers cleanly.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">class Animal {
  static kingdom() {
    return 'Animalia';
  }
  speak() {
    return '...';
  }
}

class Dog extends Animal {}

console.log('callable without new throws:');
try {
  Dog();
} catch (err) {
  console.log('no-new:', err.name);
}

console.log('enum methods:', Object.keys(Dog.prototype).length);
console.log('static inherited:', Dog.kingdom());
console.log('proto chain static:', Object.getPrototypeOf(Dog) === Animal);

// Expected output:
// callable without new throws:
// no-new: TypeError
// enum methods: 0
// static inherited: Animalia
// proto chain static: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>class</code> sets up prototype + constructor inheritance while enforcing strict mode, TDZ, non-enumerable methods, <code>new</code> guard, and <code>super()</code> constraints.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming "<code>class</code> introduces Java-style classical inheritance" or "<code>class</code> is 100% identical to writing <code>function Foo() {}</code>."
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why did extending built-in classes like <code>class AppError extends Error</code> fail reliably in ES5 constructors without <code>Reflect.construct</code>?
        </p>
      </article>

      <!-- JS-015 -->
      <article id="q-js-015" data-question-id="JS-015" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">prototypes-classes</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-015: What exact steps happen when calling a function with <code>new</code>, and what happens if the constructor returns a primitive vs an object?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Calling <code>new Ctor(...args)</code> (1) allocates a fresh empty object, (2) links its internal <code>[[Prototype]]</code> to <code>Ctor.prototype</code> (falling back to <code>Object.prototype</code> if <code>Ctor.prototype</code> is not an object), (3) runs <code>Ctor</code> with <code>this</code> bound to that object, and (4) returns the constructor's explicit return value only if it is a non-null object or function; otherwise it returns the newly created <code>this</code> object.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Inside any constructor, <code>new.target</code> identifies the constructor originally invoked with <code>new</code> (letting base classes throw if instantiated directly without being subclassed). Returning a primitive such as <code>42</code> or <code>null</code> from a constructor is silently ignored by <code>new</code>, whereas returning an object or function replaces the constructed instance completely.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function ReturnsPrimitive() {
  this.kind = 'instance';
  return 42; // primitive ignored by new
}

function ReturnsObject() {
  this.kind = 'ignored';
  return { kind: 'custom-object' }; // non-null object overrides this
}

const a = new ReturnsPrimitive();
const b = new ReturnsObject();

console.log('primitive return:', a.kind, a instanceof ReturnsPrimitive);
console.log('object return:', b.kind, b instanceof ReturnsObject);

// Expected output:
// primitive return: instance true
// object return: custom-object false</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Walking through the 4-step <code>[[Construct]]</code> sequence and knowing non-null objects/functions override <code>this</code> while primitives (<code>42</code>, <code>'x'</code>, <code>null</code>) do not.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying <code>return 42</code> inside <code>new ReturnsPrimitive()</code> makes the <code>new</code> expression evaluate to <code>42</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does <code>Reflect.construct(Ctor, args, NewTarget)</code> allow separating the prototype target from the invoked constructor?
        </p>
      </article>

      <!-- JS-016 -->
      <article id="q-js-016" data-question-id="JS-016" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">prototypes-classes</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-016: How do native <code>#private</code> class elements differ from TypeScript <code>private</code> or underscore conventions (<code>_count</code>) at runtime?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Native <code>#private</code> fields and methods enforce hard runtime encapsulation: accessing <code>obj.#secret</code> outside the class body is a syntax error at parse time, and calling an instance method on a foreign object without that private brand throws a <code>TypeError</code>. By contrast, TypeScript <code>private</code> is erased completely during compilation and underscore prefixes are merely naming conventions visible via <code>Object.keys()</code> and <code>JSON.stringify()</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because private elements live in a class-scoped private slot (not as string-keyed properties), subclasses cannot access a parent's <code>#field</code> directly, and wrapping an instance in a naive <code>Proxy</code> fails inside methods reading <code>this.#field</code> unless methods bind <code>this</code> back to the raw target. You can also test whether an object carries a private slot cleanly inside the class using the ergonomic check <code>#token in obj</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">class Wallet {
  #balance = 100;
  _hint = 'public-at-runtime';

  static hasWalletBrand(candidate) {
    return #balance in candidate;
  }

  readBalance() {
    return this.#balance;
  }
}

const w = new Wallet();
console.log('own keys:', Object.keys(w).join(','));
console.log('brand check true:', Wallet.hasWalletBrand(w));
console.log('brand check fake:', Wallet.hasWalletBrand({}));

// Expected output:
// own keys: _hint
// brand check true: true
// brand check fake: false</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Runtime vs compile-time privacy, invisibility to reflection/<code>Object.keys</code>/<code>JSON.stringify</code>, ergonomic <code>#field in obj</code> brand checks, and Proxy/subclass boundaries.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>#private</code> can still be read via <code>Object.getOwnPropertyNames(w)</code> or thinking TypeScript <code>private</code> prevents runtime mutation in JavaScript callers.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2022 private class elements &amp; brand checks (<code>#field in obj</code>) — Node &gt;= 14.6.0; Chrome 84+, Edge 84+, Firefox 90+, Safari 14.1+ (brand checks ES2022: Chrome 91+, Firefox 90+, Safari 15+; verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Why does reading <code>this.#balance</code> fail when a <code>Wallet</code> instance is wrapped in a plain <code>new Proxy(w, {})</code>?
        </p>
      </article>

      <!-- JS-017 -->
      <article id="q-js-017" data-question-id="JS-017" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">prototypes-classes</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-017: Why is <code>Object.hasOwn(obj, key)</code> preferred over <code>key in obj</code> and <code>obj.hasOwnProperty(key)</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> The <code>in</code> operator returns <code>true</code> for inherited prototype properties such as <code>"toString"</code> or <code>"constructor"</code>, creating false positives or prototype-pollution risks. Calling <code>obj.hasOwnProperty(key)</code> crashes on <code>Object.create(null)</code> dictionaries and on objects whose data defines a malicious own <code>hasOwnProperty</code> property, whereas static <code>Object.hasOwn(obj, key)</code> handles every case safely.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Prior to ES2022, libraries had to write <code>Object.prototype.hasOwnProperty.call(obj, key)</code> to guard parsed JSON payloads and null-prototype maps like those returned by <code>Object.groupBy()</code>. <code>Object.hasOwn</code> replaces that verbose pattern cleanly with identical semantics.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const nullDict = Object.create(null);
nullDict.role = 'editor';

const poisoned = { hasOwnProperty: () =&gt; false, token: 'abc' };

console.log('in prototype check:', 'toString' in {});
console.log('Object.hasOwn on nullDict:', Object.hasOwn(nullDict, 'role'));
console.log('Object.hasOwn on poisoned:', Object.hasOwn(poisoned, 'token'));

try {
  nullDict.hasOwnProperty('role');
} catch (err) {
  console.log('nullDict.hasOwnProperty:', err.name);
}

// Expected output:
// in prototype check: true
// Object.hasOwn on nullDict: true
// Object.hasOwn on poisoned: true
// nullDict.hasOwnProperty: TypeError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Awareness of prototype inheritance in <code>key in obj</code>, plus null-prototype crashes and property-shadowing flaws on <code>obj.hasOwnProperty()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>payload.hasOwnProperty(key)</code> works reliably on any parsed JSON object or dictionary map.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2022 <code>Object.hasOwn</code> — Node &gt;= 16.9.0; Chrome 93+, Edge 93+, Firefox 92+, Safari 15.4+ (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> When checking whether an own property exists even when its value is <code>undefined</code>, why is <code>Object.hasOwn(obj, k)</code> better than <code>obj[k] !== undefined</code>?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 4: EQUALITY, COERCION & DATA TYPES                  -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="equality-coercion-types" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Equality, Coercion &amp; Data Types (JS-018–JS-022)
      </h2>

      <!-- JS-018 -->
      <article id="q-js-018" data-question-id="JS-018" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">equality-coercion</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-018: Compare <code>==</code>, <code>===</code>, and <code>Object.is()</code>—specifically around <code>NaN</code>, <code>+0</code> vs <code>-0</code>, and object references.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Loose equality (<code>==</code>) allows cross-type coercion (mostly numeric, except <code>null == undefined</code>), whereas strict equality (<code>===</code>) forbids type conversion and returns <code>false</code> immediately for mismatched types. <code>Object.is(a, b)</code> implements SameValue equality: like <code>===</code> it rejects coercion and compares objects by reference identity, except it treats <code>NaN</code> as equal to <code>NaN</code> and distinguishes <code>+0</code> from <code>-0</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In day-to-day code, the main practical reason people use <code>==</code> at all is <code>val == null</code> to check for both <code>null</code> and <code>undefined</code> in one expression. Under the hood, libraries like React's dependency/state bailout and Redux checks use <code>Object.is</code> specifically so transitioning from <code>NaN</code> to <code>NaN</code> does not trigger an infinite re-render loop. Note that <code>Map</code> and <code>Set</code> keys use a fourth spec algorithm called <code>SameValueZero</code> (treats <code>NaN</code> equal to <code>NaN</code>, and <code>+0</code> equal to <code>-0</code>).
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">console.log('NaN === NaN:', NaN === NaN);
console.log('Object.is(NaN, NaN):', Object.is(NaN, NaN));
console.log('+0 === -0:', +0 === -0);
console.log('Object.is(+0, -0):', Object.is(+0, -0));
console.log('null == undefined:', null == undefined);
console.log('Object.is({}, {}):', Object.is({ a: 1 }, { a: 1 }));

// Expected output:
// NaN === NaN: false
// Object.is(NaN, NaN): true
// +0 === -0: true
// Object.is(+0, -0): false
// null == undefined: true
// Object.is({}, {}): false</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact edge-case differences between <code>===</code> (<code>IsStrictlyEqual</code>) and <code>Object.is</code> (<code>SameValue</code>) on <code>NaN</code>, <code>-0</code>, and reference identity.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying <code>Object.is({ a: 1 }, { a: 1 })</code> performs deep structural comparison or claiming <code>Object.is</code> behaves identically to <code>===</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does <code>new Set([+0, -0]).size</code> equal <code>1</code> while <code>Object.is(+0, -0)</code> returns <code>false</code>?
        </p>
      </article>

      <!-- JS-019 -->
      <article id="q-js-019" data-question-id="JS-019" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">equality-coercion</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-019: Explain JavaScript's primitive vs reference types, <code>typeof</code> quirks, and why <code>Array.isArray</code> beats <code>instanceof Array</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JavaScript has seven immutable primitive types (<code>string</code>, <code>number</code>, <code>bigint</code>, <code>boolean</code>, <code>undefined</code>, <code>symbol</code>, <code>null</code>) passed by value, and everything else is an <code>Object</code> (including arrays and functions) passed by reference copy. Because <code>typeof null</code> returns <code>"object"</code> (a legacy v1 engine tag bug) and <code>typeof []</code> also returns <code>"object"</code>, always check <code>value === null</code> explicitly and use <code>Array.isArray(value)</code>—which works across iframes and VM realms where <code>instanceof Array</code> fails.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also note two classic <code>typeof</code> results: <code>typeof (() =&gt; {})</code> is <code>"function"</code> (callable objects get a special tag), and <code>typeof NaN</code> is <code>"number"</code> (use <code>Number.isNaN(x)</code> instead of global <code>isNaN(x)</code>, because global <code>isNaN("abc")</code> coerces strings first and returns <code>true</code>).
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import vm from 'node:vm';

console.log('typeof null:', typeof null);
console.log('typeof NaN:', typeof NaN);
console.log('typeof fn:', typeof function () {});
console.log('isNaN("abc") vs Number.isNaN("abc"):', isNaN('abc'), Number.isNaN('abc'));

// Cross-realm check (same issue as iframe arrays in browsers)
const crossRealmArr = vm.runInNewContext('[1, 2, 3]');
console.log('instanceof cross-realm:', crossRealmArr instanceof Array);
console.log('Array.isArray cross-realm:', Array.isArray(crossRealmArr));

// Expected output:
// typeof null: object
// typeof NaN: number
// typeof fn: function
// isNaN("abc") vs Number.isNaN("abc"): true false
// instanceof cross-realm: false
// Array.isArray cross-realm: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Complete 7-primitive inventory, <code>typeof</code> edge cases (<code>null</code>, <code>NaN</code>, functions), <code>Number.isNaN</code> vs global <code>isNaN</code>, and cross-realm <code>Array.isArray</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Listing only 5 primitives (omitting <code>Symbol</code> and <code>BigInt</code>), claiming <code>typeof [] === 'array'</code>, or relying solely on <code>arr instanceof Array</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When you write <code>"hello".toUpperCase()</code> on a primitive string, how does it have a method if strings are not objects?
        </p>
      </article>

      <!-- JS-020 -->
      <article id="q-js-020" data-question-id="JS-020" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">equality-coercion</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-020: How does JavaScript coerce objects to primitives (<code>Symbol.toPrimitive</code>, <code>valueOf</code>, <code>toString</code>)?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Whenever an operator needs a primitive from an object, ECMAScript invokes <code>ToPrimitive</code> with a hint of <code>"string"</code>, <code>"number"</code>, or <code>"default"</code>. If the object defines <code>[Symbol.toPrimitive](hint)</code>, it runs first; otherwise ordinary objects try <code>toString()</code> before <code>valueOf()</code> for hint <code>"string"</code> (such as template literals and property keys), and try <code>valueOf()</code> before <code>toString()</code> for <code>"number"</code> and <code>"default"</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          One notable built-in exception is <code>Date</code>: when <code>ToPrimitive</code> runs with hint <code>"default"</code> (for binary <code>+</code> or <code>==</code>), <code>Date.prototype[Symbol.toPrimitive]</code> chooses <code>"string"</code> order instead of <code>"number"</code>, so <code>new Date() + ""</code> produces a readable date string rather than an epoch timestamp. If <code>valueOf()</code> returns another object rather than a primitive (which plain <code>Object.prototype.valueOf()</code> does), JavaScript continues on to <code>toString()</code>; if neither produces a primitive, it throws <code>TypeError</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const money = {
  amount: 25,
  currency: 'USD',
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return this.amount;
    if (hint === 'string') return \`\${this.currency} \${this.amount}\`;
    return this.amount; // hint === 'default' (e.g., + or ==)
  },
};

console.log('string hint:', \`Price: \${money}\`);
console.log('number hint:', money * 2);
console.log('default hint (+):', money + 5);

// Expected output:
// string hint: Price: USD 25
// number hint: 50
// default hint (+): 30</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding ECMAScript <code>ToPrimitive</code> hints (<code>string</code> vs <code>number</code> vs <code>default</code>), <code>[Symbol.toPrimitive]</code> precedence, and fallback ordering.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming JavaScript always calls <code>.toString()</code> first on every coercion expression or memorizing random <code>[] + {}</code> WAT puzzles without explaining <code>ToPrimitive</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does <code>String(obj)</code> call <code>Symbol.toPrimitive('string')</code> and template interpolation <code>\`\${obj}\`</code> also pass hint <code>'string'</code>, yet <code>obj + ''</code> passes hint <code>'default'</code>?
        </p>
      </article>

      <!-- JS-021 -->
      <article id="q-js-021" data-question-id="JS-021" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">immutability</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-021: Explain shallow immutability with <code>const</code> and <code>Object.freeze()</code> vs deep immutability.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>const</code> locks the variable binding so it cannot be reassigned, while the referenced object or array in memory remains completely mutable. <code>Object.freeze(obj)</code> makes only <code>obj</code>'s own top-level properties non-writable and non-configurable (plus prevents extensions), leaving nested objects and arrays inside it still mutable unless recursively frozen.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          For nested config objects in tests or libraries, write a tiny cycle-safe recursive <code>deepFreeze(value)</code> helper using a <code>WeakSet</code> (or pair immutable update spreads with <code>structuredClone</code> before mutation). See also our notes on binding vs value immutability in <a href="/blogs/js-const-is-king" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">const semantics</a> and <a href="/blogs/js-records-tuples" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">immutable value records</a>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const frozenShallow = Object.freeze({
  env: 'prod',
  flags: { dark: false },
});

try {
  frozenShallow.env = 'dev'; // top-level locked -> throws TypeError in strict mode
} catch (err) {
  console.log('top-level write:', err.name);
}

frozenShallow.flags.dark = true; // nested object was NOT frozen!
console.log('nested mutated:', frozenShallow.flags.dark);

// Expected output:
// top-level write: TypeError
// nested mutated: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing binding reassignment (<code>const</code>), shallow descriptor locking (<code>Object.freeze</code>), and deep recursive freezing or copy-on-write updates.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>const state = Object.freeze(nestedObj)</code> locks nested arrays or sub-objects from <code>.push()</code> or property writes.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does <code>Object.isFrozen(obj)</code> behave on an empty <code>Object.preventExtensions({})</code> object?
        </p>
      </article>

      <!-- JS-022 -->
      <article id="q-js-022" data-question-id="JS-022" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">equality-coercion</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-022: What are the falsy values in JavaScript, and when should you use nullish coalescing (<code>??</code>) instead of logical OR (<code>||</code>)?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> There are only eight falsy values in JavaScript: <code>false</code>, <code>0</code>, <code>-0</code>, <code>0n</code> (BigInt zero), <code>""</code>, <code>null</code>, <code>undefined</code>, and <code>NaN</code> (plus rare browser legacy <code>document.all</code>). Logical OR (<code>||</code>) falls back on <em>any</em> falsy left-hand value, whereas nullish coalescing (<code>??</code>) falls back only on <code>null</code> or <code>undefined</code>, preserving valid values like <code>0</code>, <code>false</code>, and empty strings <code>""</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A classic bug happens when reading configuration flags such as <code>const retries = config.retries || 3</code>: passing <code>retries: 0</code> accidentally overrides it to <code>3</code>, whereas <code>config.retries ?? 3</code> respects <code>0</code>. Remember that empty containers (<code>[]</code> and <code>{}</code>) and non-empty strings like <code>"0"</code> or <code>"false"</code> are always truthy, and JavaScript forbids mixing <code>??</code> unparenthesized with <code>&amp;&amp;</code> or <code>||</code> (syntax error unless wrapped in parentheses).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Complete list of falsy values (including <code>0n</code> and <code>-0</code>) and choosing <code>??</code> for config defaults so <code>0</code>, <code>""</code>, and <code>false</code> survive.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Treating <code>"0"</code>, <code>[]</code>, or <code>{}</code> as falsy, or forgetting that <code>??</code> cannot sit unparenthesized next to <code>||</code> or <code>&amp;&amp;</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does logical nullish assignment (<code>options.timeout ??= 5000</code>) behave differently if <code>options</code> has an existing setter for <code>timeout</code> vs writing <code>options.timeout = options.timeout ?? 5000</code>?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 5: ARRAYS, OBJECTS & ITERATION BASICS               -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="arrays-objects-iteration" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        5. Arrays, Objects &amp; Iteration Basics (JS-023–JS-027)
      </h2>

      <!-- JS-023 -->
      <article id="q-js-023" data-question-id="JS-023" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-023: Compare mutating array methods (<code>sort</code>, <code>splice</code>, <code>reverse</code>) with their ES2023 immutable counterparts (<code>toSorted</code>, <code>toSpliced</code>, <code>toReversed</code>, <code>with</code>).
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>sort()</code>, <code>splice()</code>, and <code>reverse()</code> mutate the array in place—corrupting shared module caches or UI state references—and <code>sort()</code> without a comparator converts items to UTF-16 strings (so <code>10</code> sorts before <code>2</code>). Their ES2023 copying counterparts—<code>toSorted()</code>, <code>toSpliced()</code>, <code>toReversed()</code>, and <code>with(index, value)</code>—return a new shallow-copied array while leaving the input untouched.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice that <code>with(index, value)</code> also supports negative indices (like <code>arr.with(-1, next)</code> to update the last slot cleanly) and coerces sparse holes into <code>undefined</code>, just like <code>toSorted</code> and <code>toReversed</code>. In codebases targeting older runtimes, clone first via <code>slice()</code> or spread (<code>[...arr].sort((a, b) =&gt; a - b)</code>). For a visual walkthrough of <code>slice</code> vs <code>splice</code>, see <a href="/blogs/javascript-array-crud-operations-methods-push-pop-slice-splice" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JavaScript array CRUD methods</a>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const scores = [10, 2, 30];

const lexicalBug = [...scores].sort(); // strings compared by UTF-16 code units!
const sortedCopy = scores.toSorted((a, b) =&gt; a - b);
const replacedLast = sortedCopy.with(-1, 99);

console.log('original:', scores.join(','));
console.log('default sort:', lexicalBug.join(','));
console.log('toSorted:', sortedCopy.join(','));
console.log('with(-1, 99):', replacedLast.join(','));

// Expected output:
// original: 10,2,30
// default sort: 10,2,30
// toSorted: 2,10,30
// with(-1, 99): 2,10,99</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Avoiding accidental in-place mutation bugs, remembering numeric <code>(a, b) =&gt; a - b</code> comparators, and fluent knowledge of ES2023 copying array methods.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Expecting <code>[10, 2, 30].sort()</code> to return <code>[2, 10, 30]</code> or thinking <code>const next = arr.sort(...)</code> does not mutate <code>arr</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2023 Change Array by Copy (<code>toSorted</code>, <code>toSpliced</code>, <code>toReversed</code>, <code>with</code>) — Node &gt;= 20.0.0; Chrome 110+, Edge 110+, Firefox 115+, Safari 16.0+ (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> Is <code>Array.prototype.sort</code> guaranteed to be stable across modern engines since ES2019?
        </p>
      </article>

      <!-- JS-024 -->
      <article id="q-js-024" data-question-id="JS-024" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-024: Compare <code>map</code>, <code>filter</code>, <code>flatMap</code>, and <code>reduce</code>—when does <code>flatMap</code> replace two passes, and what fails on empty <code>reduce</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>map</code> transforms one element to one output in a same-length array, while <code>filter</code> selects a subset. <code>flatMap</code> maps each item and flattens one level deep in a single pass—letting callbacks emit zero (<code>[]</code>), one (<code>[v]</code>), or multiple items without allocating an intermediate filtered array. Meanwhile, calling <code>reduce</code> on an empty array without an explicit <code>initialValue</code> throws a <code>TypeError</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always pass an explicit second argument to <code>reduce(fn, initialValue)</code> so single-item and empty arrays produce consistent return types without crashing. Also keep TypeScript ergonomics in mind: returning <code>[]</code> vs <code>[transformed]</code> from <code>flatMap</code> filters and narrows elements in one loop without awkward type-guard assertions.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const orders = [
  { id: 1, paid: true, tags: ['js', 'api'] },
  { id: 2, paid: false, tags: ['legacy'] },
  { id: 3, paid: true, tags: ['node'] },
];

// Single-pass filter + map + 1-level flatten via flatMap:
const paidTags = orders.flatMap((o) =&gt; (o.paid ? o.tags : []));
console.log('paidTags:', paidTags.join(','));

console.log('safe empty reduce:', [].reduce((acc, n) =&gt; acc + n, 0));

try {
  [].reduce((acc, n) =&gt; acc + n);
} catch (err) {
  console.log('unsafe empty reduce:', err.name);
}

// Expected output:
// paidTags: js,api,node
// safe empty reduce: 0
// unsafe empty reduce: TypeError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>[].reduce(fn)</code> without <code>initialValue</code> throws <code>TypeError</code>, and using <code>flatMap</code> cleanly for 0-to-N transformations in one pass.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Expecting <code>[].reduce((a, b) =&gt; a + b)</code> to return <code>undefined</code> or <code>0</code>, or mutating an external array inside <code>map()</code> instead of using <code>forEach</code> or <code>flatMap</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When summing or reshaping arrays in JavaScript, when is a simple <code>for...of</code> loop clearer or faster than chaining <code>reduce</code>?
        </p>
      </article>

      <!-- JS-025 -->
      <article id="q-js-025" data-question-id="JS-025" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-025: How does <code>Object.groupBy()</code> improve on reducing into <code>{}</code>—and why does it return a null-prototype object?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>Object.groupBy(iterable, callback)</code> groups any iterable in one call and returns a <code>null</code>-prototype dictionary (<code>Object.create(null)</code>) whose keys map to arrays of grouped items. Returning a null-prototype object prevents keys like <code>"constructor"</code>, <code>"toString"</code>, or <code>"__proto__"</code> from colliding with inherited <code>Object.prototype</code> methods or mutating prototypes during naive <code>reduce</code> loops.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because the result has no prototype, calling <code>grouped.hasOwnProperty(...)</code> would throw <code>TypeError</code>—use <code>Object.hasOwn(grouped, key)</code> instead. Whenever group keys need to be non-string values such as object references, numbers preserved as numeric types, or booleans, reach for its sibling <code>Map.groupBy(iterable, callback)</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const tasks = [
  { name: 'lint', bucket: 'toString' },
  { name: 'test', bucket: 'ci' },
  { name: 'build', bucket: 'ci' },
];

const grouped = Object.groupBy(tasks, (t) =&gt; t.bucket);

console.log('null prototype:', Object.getPrototypeOf(grouped));
console.log('safe key "toString":', grouped.toString.map((t) =&gt; t.name).join(','));
console.log('ci count:', Object.hasOwn(grouped, 'ci'), grouped.ci.length);

// Expected output:
// null prototype: null
// safe key "toString": lint
// ci count: true 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding ES2024 grouping (<code>Object.groupBy</code> vs <code>Map.groupBy</code>) and why a <code>null</code> prototype makes arbitrary user-supplied group keys safe.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>Object.groupBy</code> returns a normal <code>{}</code> inheriting <code>Object.prototype</code>, or writing <code>acc[key].push(item)</code> in <code>reduce</code> without checking <code>Object.hasOwn(acc, key)</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2024 <code>Object.groupBy</code> &amp; <code>Map.groupBy</code> — Node &gt;= 21.0.0 (not available in Node 20.0.x); Chrome 117+, Edge 117+, Firefox 119+, Safari 17.4+ (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> When would you pick <code>Map.groupBy()</code> over <code>Object.groupBy()</code>?
        </p>
      </article>

      <!-- JS-026 -->
      <article id="q-js-026" data-question-id="JS-026" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-026: Compare <code>Map</code> vs plain <code>Object</code> (<code>{}</code>) and <code>Set</code> vs array lookups in production code.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Plain objects (<code>{}</code>) are ideal for fixed-shape records serialized cleanly to JSON, whereas <code>Map</code> wins for dynamic key-value stores: it supports non-string keys (objects, numbers, booleans), keeps <code>O(1)</code> <code>.size</code>, iterates strictly in insertion order, and has zero prototype-key collisions. For uniqueness and membership checks, <code>Set</code> provides <code>O(1)</code> average <code>.has()</code> lookups vs <code>O(n)</code> <code>Array.prototype.includes()</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Plain objects also coerce all non-Symbol keys via <code>String(key)</code>—so <code>obj[1]</code> and <code>obj["1"]</code> collide, and inserting an object key turns it into <code>"[object Object]"</code>. Note one caveat on <code>Map</code>/<code>Set</code>: they are not serialized automatically by <code>JSON.stringify()</code> (returning <code>"{}"</code> unless converted via <code>Object.fromEntries(map)</code> or <code>[...set]</code>) and hold strong references to object keys unless you pick <code>WeakMap</code>/<code>WeakSet</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const objMap = {};
const reqA = { id: 1 };
const reqB = { id: 2 };

objMap[reqA] = 'first';
objMap[reqB] = 'second'; // both keys coerce to "[object Object]"!

const realMap = new Map();
realMap.set(reqA, 'first').set(reqB, 'second');

const uniqueTags = new Set(['js', 'node', 'js']);

console.log('objMap keys:', Object.keys(objMap).length, objMap[reqA]);
console.log('Map size &amp; reqA:', realMap.size, realMap.get(reqA));
console.log('Set dedup:', [...uniqueTags].join(','), uniqueTags.has('node'));

// Expected output:
// objMap keys: 1 second
// Map size &amp; reqA: 2 first
// Set dedup: js,node true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Practical selection criteria (<code>Map</code> key preservation, <code>.size</code>, frequent deletes, <code>Set</code> lookup vs <code>Array.includes</code> complexity, JSON serialization tradeoff).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>{}</code> preserves numeric vs string keys separately or expecting <code>JSON.stringify(new Set([1, 2]))</code> to output <code>[1,2]</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does JavaScript determine equality for <code>-0</code> vs <code>NaN</code> keys inside a <code>Map</code> or <code>Set</code>?
        </p>
      </article>

      <!-- JS-027 -->
      <article id="q-js-027" data-question-id="JS-027" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-027: Compare <code>for...in</code>, <code>for...of</code>, and <code>Object.keys()</code> / <code>Object.entries()</code>, including prototype and <code>Symbol</code> keys.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>for...in</code> enumerates all enumerable <em>string</em> property keys across the object and its entire prototype chain (making it unsafe for arrays), whereas <code>for...of</code> iterates values produced by an object's <code>[Symbol.iterator]()</code> protocol (arrays, strings, Maps, Sets—not plain objects). <code>Object.keys()</code> and <code>Object.entries()</code> return arrays of an object's <em>own</em> enumerable string keys (or <code>[key, value]</code> pairs) only.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          All three skip <code>Symbol</code> keys and non-enumerable properties (such as array <code>length</code> or class methods). Whenever you need to inspect own <code>Symbol</code> keys or non-enumerable keys too, use <code>Object.getOwnPropertySymbols(obj)</code>, <code>Object.getOwnPropertyNames(obj)</code>, or <code>Reflect.ownKeys(obj)</code> (which returns both own string and own Symbol keys regardless of enumerability).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>for...in</code> walks inherited enumerable string keys, <code>for...of</code> requires an iterable, and <code>Object.entries(obj)</code> safely loops plain objects with <code>for...of</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>for (const v of plainObj)</code> directly (<code>TypeError: plainObj is not iterable</code>) or expecting <code>for...in</code> / <code>Object.keys</code> to include <code>Symbol</code> keys.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> In what deterministic order does <code>Reflect.ownKeys(obj)</code> (and <code>Object.keys</code>) order integer-index keys vs regular string keys vs Symbols?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 6: CORE ERROR HANDLING & BASICS                     -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="error-handling-cloning-basics" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        6. Error Handling, Cloning &amp; Basics (JS-028–JS-030)
      </h2>

      <!-- JS-028 -->
      <article id="q-js-028" data-question-id="JS-028" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">error-handling</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-028: How do <code>try / catch / finally</code> interact with <code>return</code> statements, and when should you attach <code>Error.cause</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A <code>finally</code> block always executes even if <code>try</code> or <code>catch</code> hits a <code>return</code> or <code>throw</code>. Although the return expression inside <code>try</code> evaluates before <code>finally</code> runs, any <code>return</code> or <code>throw</code> executed inside <code>finally</code> overrides the pending completion—and can silently swallow an uncaught error—so keep <code>finally</code> strictly for cleanup. When wrapping low-level failures into domain errors, pass <code>{ cause: err }</code> to preserve the root stack trace.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because <code>Error.cause</code> attaches the underlying error cleanly without string-concatenating stack messages, structured loggers can inspect the entire error chain across service boundaries (for example, wrapping a network <code>TypeError</code> inside a <code>CheckoutError</code>). Keep in mind that plain <code>JSON.stringify(err)</code> omits non-enumerable properties like <code>message</code>, <code>stack</code>, and <code>cause</code> unless explicitly extracted.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function evaluateCleanup() {
  let step = 'init';
  try {
    step = 'from-try';
    return step; // return value 'from-try' is captured before finally runs
  } finally {
    step = 'cleanup-ran'; // mutating variable here does NOT alter captured return
  }
}

function loadUser() {
  try {
    JSON.parse('{bad-json');
  } catch (rawErr) {
    throw new Error('User payload corrupt', { cause: rawErr });
  }
}

console.log('returned:', evaluateCleanup());
try {
  loadUser();
} catch (err) {
  console.log('wrapped:', err.message, '| cause:', err.cause.name);
}

// Expected output:
// returned: from-try
// wrapped: User payload corrupt | cause: SyntaxError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding completion capture vs <code>finally</code> override hazards, and chaining root errors cleanly with ES2022 <code>Error.cause</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>return</code> in <code>try</code> skips <code>finally</code>, or putting <code>return fallback</code> inside <code>finally</code> which accidentally masks exceptions thrown in <code>try</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2022 <code>Error.cause</code> — Node &gt;= 16.9.0; Chrome 93+, Edge 93+, Firefox 91+, Safari 15.0+ (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> What happens if a <code>try/catch</code> wraps a function call that throws asynchronously inside a callback or un-awaited Promise?
        </p>
      </article>

      <!-- JS-029 -->
      <article id="q-js-029" data-question-id="JS-029" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">structuredClone</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-029: Compare <code>{ ...obj }</code>, <code>Object.assign</code>, <code>JSON.parse(JSON.stringify(x))</code>, and <code>structuredClone()</code>—and what each fails on.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Object spread and <code>Object.assign()</code> copy only one level deep (sharing nested object references). <code>JSON.parse(JSON.stringify(x))</code> deep-clones JSON primitives, yet drops functions and <code>undefined</code> properties, flattens <code>Date</code> into strings, empties <code>Map</code>/<code>Set</code>/<code>RegExp</code>, and crashes on circular references. Native <code>structuredClone(x)</code> deep-clones built-ins (<code>Date</code>, <code>Map</code>, <code>Set</code>, <code>RegExp</code>, typed arrays) and circular graphs, while throwing <code>DataCloneError</code> on functions, DOM nodes, and Symbols.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also note that <code>structuredClone()</code> drops class prototypes (cloned class instances become plain objects whose methods are gone) and skips non-enumerable properties, so choose it for data state rather than active class instances with methods. Keep in mind <code>Error</code> clones work in modern engines, while closures or DOM references require custom cloning or refactoring state to serializable data.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const source = {
  created: new Date('2026-01-01T00:00:00.000Z'),
  tags: new Set(['js']),
};
source.self = source; // circular reference

const cloned = structuredClone(source);
cloned.tags.add('ts');

console.log('Date preserved:', cloned.created instanceof Date);
console.log('Circular preserved:', cloned.self === cloned);
console.log('Original tags intact:', [...source.tags].join(','));

try {
  structuredClone({ fn: () =&gt; 1 });
} catch (err) {
  console.log('fn clone error:', err.name);
}

// Expected output:
// Date preserved: true
// Circular preserved: true
// Original tags intact: js
// fn clone error: DataCloneError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Choosing the right clone depth and knowing exact type limits (<code>JSON</code> data loss vs <code>structuredClone</code> <code>DataCloneError</code> on functions/DOM/Symbols and stripped prototypes).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>{ ...obj }</code> deep-clones nested objects or believing <code>structuredClone</code> preserves functions and class prototypes.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> HTML <code>structuredClone</code> — Node &gt;= 17.0.0; Chrome 98+, Edge 98+, Firefox 94+, Safari 15.4+ (can be missing in older Jest <code>jsdom</code> setups unless polyfilled; verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> How does <code>structuredClone(data, { transfer: [buffer] })</code> avoid copying large <code>ArrayBuffer</code> payloads?
        </p>
      </article>

      <!-- JS-030 -->
      <article id="q-js-030" data-question-id="JS-030" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">equality-coercion</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-030: How does optional chaining (<code>?.</code>) handle short-circuiting, bracket lookups, and function calls like <code>obj?.foo()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Optional chaining (<code>?.</code>) short-circuits to <code>undefined</code> only when the value immediately to its left is <code>null</code> or <code>undefined</code>, skipping evaluation of the remaining chain (including side-effect expressions like <code>?.[i++]</code>). On <code>obj?.foo()</code>, if <code>obj</code> exists and <code>obj.foo</code> is a non-nullish non-function (such as a string or number), JavaScript still throws <code>TypeError</code>—you need optional call syntax <code>obj?.foo?.()</code> to guard both.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note also that optional chaining cannot be placed on the left-hand side of an assignment (<code>user?.name = 'Ada'</code> is a syntax error) and short-circuiting stops only at the end of the optional chain itself, not an enclosing expression—so <code>(a?.b).c</code> still crashes if <code>a?.b</code> yields <code>undefined</code>. Use <code>obj?.method?.()</code> when optional callbacks or interface methods might be omitted or undefined.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding per-operator nullish checks, <code>obj?.foo()</code> vs <code>obj?.foo?.()</code>, short-circuit skipping of arguments/index side effects, and assignment limits.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>obj?.foo()</code> safely returns <code>undefined</code> whenever <code>obj.foo</code> is <code>42</code> or <code>'invalid'</code> rather than <code>undefined</code>/<code>null</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When <code>obj</code> is <code>null</code>, does <code>obj?.save(expensiveArg())</code> still invoke <code>expensiveArg()</code>?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 7: NEXT STEPS, TRAINING & MENTORS                   -->
    <!-- ========================================================= -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        7. Series Navigation, Training &amp; 1-on-1 JavaScript Practice
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Continue Your JavaScript Interview Prep</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Once you can explain closures, <code>this</code> binding precedence, prototypes, and <code>Object.groupBy</code> / <code>structuredClone</code> cold, test yourself on the live interactive quiz hub or reinforce these fundamentals through structured project work with an engineering mentor.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm pt-2">
          <a href="/blogs/javascript-interview-questions-intermediate" class="block p-3.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 font-semibold text-amber-200 transition">
            Next: Part 2 (JS-031–JS-065) →
          </a>
          <a href="/interview/javascript" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-amber-300 transition">
            Practice Interactive JS Interview Hub →
          </a>
          <a href="/training/full-stack-mern-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-cyan-300 transition">
            Full Stack MERN Training (1:1 &amp; Group) →
          </a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Talk to a vetted JavaScript mentor for mock interviews &amp; code reviews:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/javascript-interview-help-in-online" class="underline text-amber-200 hover:text-white">Online JavaScript Interview Help</a>
            <a href="/mentors/javascript-mentors-in-india" class="underline text-amber-200 hover:text-white">JavaScript Mentors in India</a>
            <a href="/mentors/javascript-mentors-in-usa" class="underline text-amber-200 hover:text-white">JavaScript Mentors in USA</a>
          </div>
          <p class="text-slate-400 m-0 pt-1">
            Part of the <a href="/blogs/javascript-interview-questions" class="underline text-amber-200 hover:text-white">JavaScript Interview Bank Hub</a> • Skip ahead to <a href="/blogs/javascript-interview-questions-advanced" class="underline text-amber-200 hover:text-white">Part 3: Advanced &amp; Debugging (JS-066–JS-100)</a>.
          </p>
        </div>
      </div>
    </section>
  </div>
`,
};
