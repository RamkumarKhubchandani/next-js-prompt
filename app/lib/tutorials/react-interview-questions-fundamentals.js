const LAST_UPDATED = "January 2, 2027";
const PUBLISHED_AT = "2027-01-02T18:10:00+05:30";

export const reactInterviewQuestionsFundamentals = {
  title: "30 React Fundamentals Interview Questions (Part 1)",
  description:
    "30 essential React fundamentals questions on JSX, keys, batching, state vs props, useEffect cleanup, refs, forms, and error boundaries.",
  slug: "react-interview-questions-fundamentals",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "34 min read",
  difficulty: "Beginner to Intermediate",
  image:
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "React",
    "React 19",
    "Hooks",
    "Interview Prep",
    "useEffect",
    "Frontend",
  ],
  keywords: [
    "react interview questions",
    "react fundamentals interview questions",
    "react keys reconciliation useEffect interview",
    "react 19 ref prop automatic batching",
    "react testing library userEvent interview",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/react-interview-questions-fundamentals#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/react-interview-questions-fundamentals",
        },
        headline: "30 React Fundamentals Interview Questions (Part 1)",
        description:
          "30 essential React fundamentals questions on JSX, keys, batching, state vs props, useEffect cleanup, refs, forms, and error boundaries.",
        image:
          "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2564&auto=format&fit=crop",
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
            name: "30 React Fundamentals Interview Questions (Part 1)",
            item: "https://www.outlinedev.com/blogs/react-interview-questions-fundamentals",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "components-jsx-keys-props",
      label: "1. Components, JSX, Keys & Props (RE-001–RE-008)",
    },
    {
      id: "state-batching-core-hooks",
      label: "2. State, Batching & Core Hooks (RE-009–RE-018)",
    },
    {
      id: "effects-lifecycle-events",
      label: "3. Effects, Lifecycle & Synthetic Events (RE-019–RE-025)",
    },
    {
      id: "error-boundaries-types-testing",
      label: "4. Error Boundaries, Focus, Types & Testing (RE-026–RE-030)",
    },
    {
      id: "next-steps-and-mentors",
      label: "5. Training, Mentors & Related Guides",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-sky-600 bg-sky-50/70 dark:bg-sky-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 34 min</span>
        <span>•</span>
        <span>Verified with React 19.2.3, RTL 16.3.3 &amp; jsdom</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        30 React Fundamentals Interview Questions (Part 1)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> Frontend and full-stack engineers preparing for React technical interviews—covering pure rendering, reconciliation keys, immutable updates, React 18+ automatic batching, <code>useEffect</code> cleanup &amp; race safety, refs, forms, error boundaries, and accessible testing.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
        <strong>How to use it:</strong> State the two-to-three-sentence <em>Short answer</em> aloud first, trace the deterministic JSX / <code>jsdom</code> / SSR examples below, and review the <strong>Common wrong answer</strong> box. Want hands-on practice? Explore our <a href="/interview/react" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">Interactive React Interview Sandbox (/interview/react)</a>, <a href="/training/react-training" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">React Training (1:1 &amp; Group)</a>, and <a href="/blogs/javascript-interview-questions" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">100 JavaScript Interview Questions Hub</a>.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white/80 dark:bg-slate-900/70 p-4 rounded-xl border border-sky-200 dark:border-sky-800/50">
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Part of the React Interview Bank:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <strong>Series Hub (Planned):</strong> <code>/blogs/react-interview-questions</code> (90-question index coming after Parts 1–3)</li>
            <li>• <strong>Part 1 (This Page):</strong> Fundamentals (<code>RE-001</code>–<code>RE-030</code>)</li>
            <li>• <strong>Part 2 (Planned):</strong> Concurrent Hooks, React 19 &amp; State Design (<code>RE-031</code>–<code>RE-060</code>)</li>
            <li>• <strong>Part 3 (Planned):</strong> Fiber Lanes, Compiler, RSC &amp; Debugging (<code>RE-061</code>–<code>RE-090</code>)</li>
            <li>• <strong>JavaScript Foundation:</strong> <a href="/blogs/javascript-interview-questions" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">JavaScript Interview Question Bank</a></li>
          </ul>
        </div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Training, Sandbox &amp; Markers:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <a href="/interview/react" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">Interactive React Interview Prep (100 Topics)</a></li>
            <li>• <a href="/training/react-training" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">React Training: 1:1 &amp; Group</a></li>
            <li>• <a href="/training/full-stack-mern-training" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">Full Stack MERN Training</a></li>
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
          <a href="#components-jsx-keys-props" class="font-bold text-slate-900 dark:text-white block mb-1">1. Components, JSX, Keys &amp; Props</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-re-001" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-001 (JSX/Purity)</a>
            <a href="#q-re-002" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-002 (children)</a>
            <a href="#q-re-003" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-003 (Zero Leak)</a>
            <a href="#q-re-004" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-004 (Keys)</a>
            <a href="#q-re-005" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-005 (Key Reset)</a>
            <a href="#q-re-006" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-006 (Fragments)</a>
            <a href="#q-re-007" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-007 (Forms)</a>
            <a href="#q-re-008" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-008 (State vs Props)</a>
          </div>
        </div>
        <div>
          <a href="#state-batching-core-hooks" class="font-bold text-slate-900 dark:text-white block mb-1">2. State, Batching &amp; Core Hooks</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-re-009" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-009 (Updaters)</a>
            <a href="#q-re-010" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-010 (Batching)</a>
            <a href="#q-re-011" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-011 (Lazy Init)</a>
            <a href="#q-re-012" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-012 (Immutability)</a>
            <a href="#q-re-013" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-013 (useReducer)</a>
            <a href="#q-re-014" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-014 (useRef)</a>
            <a href="#q-re-015" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-015 (useId)</a>
            <a href="#q-re-016" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-016 (StrictMode)</a>
            <a href="#q-re-017" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-017 (Hooks Rules)</a>
            <a href="#q-re-018" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-018 (React 18 vs 19)</a>
          </div>
        </div>
        <div>
          <a href="#effects-lifecycle-events" class="font-bold text-slate-900 dark:text-white block mb-1">3. Effects &amp; Events</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-re-019" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-019 (useEffect Order)</a>
            <a href="#q-re-020" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-020 (No Effect)</a>
            <a href="#q-re-021" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-021 (useFetch Abort)</a>
            <a href="#q-re-022" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-022 (useLayoutEffect)</a>
            <a href="#q-re-023" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-023 (Deps Fixes)</a>
            <a href="#q-re-024" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-024 (Events Root)</a>
            <a href="#q-re-025" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-025 (useInsertionEffect)</a>
          </div>
        </div>
        <div>
          <a href="#error-boundaries-types-testing" class="font-bold text-slate-900 dark:text-white block mb-1">4. Boundaries, Focus &amp; Testing</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-re-026" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-026 (ErrorBoundary)</a>
            <a href="#q-re-027" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-027 (RTL/userEvent)</a>
            <a href="#q-re-028" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-028 (TS Types)</a>
            <a href="#q-re-029" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-029 (React.memo)</a>
            <a href="#q-re-030" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">RE-030 (Focus Mgmt)</a>
          </div>
        </div>
      </div>
    </details>

    <!-- Desktop Quick Question Index -->
    <nav aria-label="Question jump links by topic" class="hidden lg:block bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div class="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Jump Index (RE-001 to RE-030)</div>
      <div class="grid grid-cols-2 xl:grid-cols-4 gap-4 text-xs">
        <div>
          <a href="#components-jsx-keys-props" class="font-bold text-slate-900 dark:text-white hover:text-sky-600 block mb-1">1. JSX, Keys &amp; Props</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-re-001" class="underline decoration-slate-300 hover:text-sky-600">001</a>
            <a href="#q-re-002" class="underline decoration-slate-300 hover:text-sky-600">002</a>
            <a href="#q-re-003" class="underline decoration-slate-300 hover:text-sky-600">003</a>
            <a href="#q-re-004" class="underline decoration-slate-300 hover:text-sky-600">004</a>
            <a href="#q-re-005" class="underline decoration-slate-300 hover:text-sky-600">005</a>
            <a href="#q-re-006" class="underline decoration-slate-300 hover:text-sky-600">006</a>
            <a href="#q-re-007" class="underline decoration-slate-300 hover:text-sky-600">007</a>
            <a href="#q-re-008" class="underline decoration-slate-300 hover:text-sky-600">008</a>
          </div>
        </div>
        <div>
          <a href="#state-batching-core-hooks" class="font-bold text-slate-900 dark:text-white hover:text-sky-600 block mb-1">2. State &amp; Core Hooks</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-re-009" class="underline decoration-slate-300 hover:text-sky-600">009</a>
            <a href="#q-re-010" class="underline decoration-slate-300 hover:text-sky-600">010</a>
            <a href="#q-re-011" class="underline decoration-slate-300 hover:text-sky-600">011</a>
            <a href="#q-re-012" class="underline decoration-slate-300 hover:text-sky-600">012</a>
            <a href="#q-re-013" class="underline decoration-slate-300 hover:text-sky-600">013</a>
            <a href="#q-re-014" class="underline decoration-slate-300 hover:text-sky-600">014</a>
            <a href="#q-re-015" class="underline decoration-slate-300 hover:text-sky-600">015</a>
            <a href="#q-re-016" class="underline decoration-slate-300 hover:text-sky-600">016</a>
            <a href="#q-re-017" class="underline decoration-slate-300 hover:text-sky-600">017</a>
            <a href="#q-re-018" class="underline decoration-slate-300 hover:text-sky-600">018</a>
          </div>
        </div>
        <div>
          <a href="#effects-lifecycle-events" class="font-bold text-slate-900 dark:text-white hover:text-sky-600 block mb-1">3. Effects &amp; Events</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-re-019" class="underline decoration-slate-300 hover:text-sky-600">019</a>
            <a href="#q-re-020" class="underline decoration-slate-300 hover:text-sky-600">020</a>
            <a href="#q-re-021" class="underline decoration-slate-300 hover:text-sky-600">021</a>
            <a href="#q-re-022" class="underline decoration-slate-300 hover:text-sky-600">022</a>
            <a href="#q-re-023" class="underline decoration-slate-300 hover:text-sky-600">023</a>
            <a href="#q-re-024" class="underline decoration-slate-300 hover:text-sky-600">024</a>
            <a href="#q-re-025" class="underline decoration-slate-300 hover:text-sky-600">025</a>
          </div>
        </div>
        <div>
          <a href="#error-boundaries-types-testing" class="font-bold text-slate-900 dark:text-white hover:text-sky-600 block mb-1">4. Boundaries &amp; Testing</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-re-026" class="underline decoration-slate-300 hover:text-sky-600">026</a>
            <a href="#q-re-027" class="underline decoration-slate-300 hover:text-sky-600">027</a>
            <a href="#q-re-028" class="underline decoration-slate-300 hover:text-sky-600">028</a>
            <a href="#q-re-029" class="underline decoration-slate-300 hover:text-sky-600">029</a>
            <a href="#q-re-030" class="underline decoration-slate-300 hover:text-sky-600">030</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- ========================================================= -->
    <!-- TOPIC 1: COMPONENTS, JSX, KEYS & PROPS                    -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="components-jsx-keys-props" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Components, JSX, Keys &amp; Props (RE-001–RE-008)
      </h2>

      <!-- RE-001 -->
      <article id="q-re-001" data-question-id="RE-001" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">components-jsx</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-001: How does JSX compile to JavaScript (<code>jsx</code> / <code>jsxs</code> runtime), and why must component render functions stay pure and idempotent?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JSX is syntactic sugar compiled at build time into plain JavaScript calls (<code>jsx(type, props, key)</code> under the automatic runtime) that return lightweight React Element descriptor objects (<code>{ type, key, props }</code>)—not live DOM nodes. React relies on render functions remaining <strong>pure</strong> (no mutating external arrays/DOM during render) and <strong>idempotent</strong> so React can safely re-run, pause, or discard renders under Concurrent features and <code>StrictMode</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because calling a component function only computes a tree of plain element descriptions, React itself diffs and commits the minimal DOM operations afterward during the commit phase.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { renderToStaticMarkup } from 'react-dom/server';

function Badge({ label }: { label: string }) {
  return &lt;span className="pill"&gt;{label}&lt;/span&gt;;
}

const element = &lt;Badge key="k1" label="Verified" /&gt;;
const html1 = renderToStaticMarkup(element);
const html2 = renderToStaticMarkup(element);

console.log('has props:', element.props.label, 'key:', element.key, 'idempotent:', html1 === html2);
console.log('markup:', html1);

// Expected output:
// has props: Verified key: k1 idempotent: true
// markup: &lt;span class="pill"&gt;Verified&lt;/span&gt;</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding JSX creates immutable Element objects (not HTML strings or real DOM writes) and why render-phase mutations corrupt Concurrent/StrictMode runs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying JSX compiles into HTML template literals injected via <code>innerHTML</code> on every render.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why must React component names start with an uppercase letter (<code>Badge</code> vs <code>badge</code>) inside JSX?
        </p>
      </article>

      <!-- RE-002 -->
      <article id="q-re-002" data-question-id="RE-002" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">components-jsx</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-002: Why are props read-only in React, and how does passing JSX via <code>children</code> prevent unnecessary child re-renders?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> React enforces unidirectional top-down data flow where parent state flows cleanly into read-only <code>props</code>—mutating props inside a child breaks predictability and bailout checks. When a stateful wrapper renders <code>{children}</code> passed down from a parent above it (<code>&lt;ScrollTrack&gt;&lt;ExpensiveList /&gt;&lt;/ScrollTrack&gt;</code>), updating state inside <code>ScrollTrack</code> reuses the exact same <code>children</code> element object reference created by the parent, so React skips re-rendering <code>ExpensiveList</code> automatically without <code>React.memo</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Learn more composition optimizations in our <a href="/blogs/react-performance" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">React Performance Optimization guide</a>.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState, type ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

let childRenders = 0;
function ExpensiveChild() {
  childRenders += 1;
  return &lt;span&gt;Heavy Widget&lt;/span&gt;;
}

function StatefulWrapper({ children }: { children: ReactNode }) {
  const [ticks, setTicks] = useState(0);
  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setTicks((t) =&gt; t + 1)}&gt;Tick: {ticks}&lt;/button&gt;
      {children}
    &lt;/div&gt;
  );
}

render(
  &lt;StatefulWrapper&gt;
    &lt;ExpensiveChild /&gt;
  &lt;/StatefulWrapper&gt;
);
const user = userEvent.setup();
await user.click(screen.getByRole('button'));
await user.click(screen.getByRole('button'));

console.log('button:', screen.getByRole('button').textContent, 'childRenders:', childRenders);

// Expected output:
// button: Tick: 2 childRenders: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding React element reference stability during composition ("lifting content up") before reaching prematurely for <code>React.memo</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming every <code>&lt;ExpensiveChild /&gt;</code> passed as <code>children</code> re-renders whenever <code>StatefulWrapper</code> updates local state.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why would changing <code>children</code> from JSX into a render-prop function <code>children(ticks)</code> re-render the child on every state change?
        </p>
      </article>

      <!-- RE-003 -->
      <article id="q-re-003" data-question-id="RE-003" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">components-jsx</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-003: Why does React render <code>{items.length &amp;&amp; &lt;List /&gt;}</code> as <code>"0"</code> in the UI, and how do you prevent leaking falsy numbers?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In JavaScript, <code>0 &amp;&amp; &lt;List /&gt;</code> short-circuits and evaluates to the number <code>0</code>—and React deliberately renders numeric <code>0</code> as visible text (whereas <code>false</code>, <code>null</code>, and <code>undefined</code> render nothing). Convert the left-hand expression strictly to a boolean using <code>items.length &gt; 0 &amp;&amp; &lt;List /&gt;</code>, <code>Boolean(items.length) &amp;&amp; ...</code>, or an explicit ternary <code>items.length ? &lt;List /&gt; : null</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The same trap hits <code>NaN</code> (evaluates cleanly to <code>"NaN"</code> text if left on the left side of <code>&amp;&amp;</code>) and empty-string edge cases in arithmetic expressions.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { renderToStaticMarkup } from 'react-dom/server';

function Gallery({ items }: { items: string[] }) {
  return (
    &lt;div&gt;
      &lt;span id="buggy"&gt;{items.length &amp;&amp; &lt;b&gt;Items&lt;/b&gt;}&lt;/span&gt;
      &lt;span id="safe"&gt;{items.length &gt; 0 &amp;&amp; &lt;b&gt;Items&lt;/b&gt;}&lt;/span&gt;
    &lt;/div&gt;
  );
}

console.log(renderToStaticMarkup(&lt;Gallery items={[]} /&gt;));

// Expected output:
// &lt;div&gt;&lt;span id="buggy"&gt;0&lt;/span&gt;&lt;span id="safe"&gt;&lt;/span&gt;&lt;/div&gt;</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing React ignores booleans/null/undefined yet faithfully renders numeric <code>0</code>, plus clean boolean coercion patterns.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming React suppresses <code>0</code> identically to <code>false</code> or <code>null</code> inside JSX expressions.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What ESLint rule from <code>eslint-plugin-react</code> flags accidental number leaks in <code>&amp;&amp;</code> expressions? (<code>react/jsx-no-leaked-render</code>.)
        </p>
      </article>

      <!-- RE-004 -->
      <article id="q-re-004" data-question-id="RE-004" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">reconciliation-keys</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-004: How does React use the <code>key</code> prop during list reconciliation, and what concrete state bug happens with array <code>index</code> keys?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> React relies on the <code>key</code> prop to match Fiber nodes and DOM elements across renders—not their array slot position. When items are prepended, filtered, or sorted using <code>key={index}</code>, slot <code>0</code> keeps the same key before and after the change, so React reuses the old component instance and DOM element (preserving stale uncontrolled input text, checkboxes, or local state) on the wrong list item! Always pass a stable, unique ID from your data model.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note that <code>key</code> is consumed internally by React's reconciler and is <strong>not</strong> passed into <code>props.key</code> inside the child component (and never generate keys dynamically during render with <code>Math.random()</code>, which forces full remounting and destroys focus on every render!).
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function Row({ label }: { label: string }) {
  return &lt;input aria-label={label} defaultValue="" /&gt;;
}

function ListDemo() {
  const [items, setItems] = useState([{ id: 'a', label: 'Alpha' }]);
  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setItems((p) =&gt; [{ id: 'b', label: 'Beta' }, ...p])}&gt;Prepend&lt;/button&gt;
      {items.map((item) =&gt; (
        &lt;Row key={item.id} label={item.label} /&gt;
      ))}
    &lt;/div&gt;
  );
}

render(&lt;ListDemo /&gt;);
const user = userEvent.setup();
await user.type(screen.getByLabelText('Alpha'), 'note-for-alpha');
await user.click(screen.getByRole('button', { name: 'Prepend' }));

console.log('Beta val:', (screen.getByLabelText('Beta') as HTMLInputElement).value);
console.log('Alpha val:', (screen.getByLabelText('Alpha') as HTMLInputElement).value);

// Expected output:
// Beta val: 
// Alpha val: note-for-alpha</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Explaining Fiber identity matching, concrete input-state scrambling on prepends/deletes with <code>index</code> keys, and why <code>Math.random()</code> keys destroy state.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming keys are just for silencing React console warnings or that React inspects <code>props.key</code> inside the child component.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Is using array <code>index</code> as <code>key</code> ever acceptable? (Only for static read-only lists that are never reordered, inserted into, or filtered.)
        </p>
      </article>

      <!-- RE-005 -->
      <article id="q-re-005" data-question-id="RE-005" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">reconciliation-keys</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-005: How can deliberately changing a component's <code>key</code> prop reset all internal state without writing a <code>useEffect</code> reset?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Passing a different <code>key={userId}</code> instructs React to treat the component as a brand-new identity—unmounting the old Fiber instance (discarding all local <code>useState</code>, DOM refs, and child drafts cleanly) and mounting a fresh instance initialized from the new props. This avoids writing error-prone <code>useEffect(() =&gt; { setDraft(...); }, [userId])</code> sync cascades that cause an extra render displaying stale data briefly.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Use key resets whenever switching active chat threads, editing different profiles in one shared form component, or restarting a multi-step wizard cleanly.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function ProfileEditor({ initialName }: { initialName: string }) {
  const [draft, setDraft] = useState(initialName);
  return &lt;input aria-label="Name" value={draft} onChange={(e) =&gt; setDraft(e.target.value)} /&gt;;
}

function Page() {
  const [user, setUser] = useState({ id: 'u1', name: 'Riya' });
  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setUser({ id: 'u2', name: 'Kabir' })}&gt;Switch User&lt;/button&gt;
      &lt;ProfileEditor key={user.id} initialName={user.name} /&gt;
    &lt;/div&gt;
  );
}

render(&lt;Page /&gt;);
const user = userEvent.setup();
await user.type(screen.getByLabelText('Name'), '-edited');
const edited = (screen.getByLabelText('Name') as HTMLInputElement).value;
await user.click(screen.getByRole('button', { name: 'Switch User' }));

console.log('before:', edited, 'after key swap:', (screen.getByLabelText('Name') as HTMLInputElement).value);

// Expected output:
// before: Riya-edited after key swap: Kabir</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Using React identity cleanly to reset child state on entity switches rather than cascading <code>useEffect</code> state resets.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Synchronizing 5 local state fields back to new props inside a <code>useEffect([user.id])</code> block.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When should you <em>avoid</em> swapping <code>key</code> on a form? (Only if resetting just one field while preserving scroll position or sibling un-submitted state.)
        </p>
      </article>

      <!-- RE-006 -->
      <article id="q-re-006" data-question-id="RE-006" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">components-jsx</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-006: Compare <code>&lt;React.Fragment&gt;</code> (<code>&lt;&gt;...&lt;/&gt;</code>) against wrapper <code>&lt;div&gt;</code>s—when is explicit <code>&lt;Fragment key={...}&gt;</code> needed, and what changed for Fragment <code>ref</code>s in React 19.3?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Fragments group multiple adjacent JSX siblings without emitting an extra wrapper DOM element—essential inside CSS Grid/Flexbox layouts and semantic HTML structures like <code>&lt;tr&gt;&lt;td&gt;...&lt;/td&gt;&lt;/tr&gt;</code> where an extra <code>&lt;div&gt;</code> breaks layout and HTML validity. Use explicit <code>&lt;Fragment key={id}&gt;</code> inside <code>.map()</code> lists because short <code>&lt;&gt;...&lt;/&gt;</code> syntax accepts zero attributes. Starting in React <code>19.3</code>, you can also attach a <code>ref</code> directly to <code>&lt;Fragment ref={...}&gt;</code> to manage/observe grouped sibling DOM elements without adding wrappers.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900 text-sky-900 dark:text-sky-200">
          <strong>Compatibility:</strong> Fragment <code>ref</code> support added in React <code>19.3</code> <code>[NEW &lt;1yr]</code> (verified 2027-01-01 via <code>https://react.dev/blog/2026/09/09/react-19-3</code>). Explicit <code>&lt;Fragment key={...}&gt;</code> works across all React versions and is executed on React <code>19.2.3</code> below.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const pairs = [
  { id: 'r1', term: 'Role', desc: 'Semantic' },
  { id: 'r2', term: 'Key', desc: 'Identity' },
];

const html = renderToStaticMarkup(
  &lt;dl&gt;
    {pairs.map((p) =&gt; (
      &lt;Fragment key={p.id}&gt;
        &lt;dt&gt;{p.term}&lt;/dt&gt;
        &lt;dd&gt;{p.desc}&lt;/dd&gt;
      &lt;/Fragment&gt;
    ))}
  &lt;/dl&gt;
);

console.log(html);

// Expected output:
// &lt;dl&gt;&lt;dt&gt;Role&lt;/dt&gt;&lt;dd&gt;Semantic&lt;/dd&gt;&lt;dt&gt;Key&lt;/dt&gt;&lt;dd&gt;Identity&lt;/dd&gt;&lt;/dl&gt;</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preserving valid DOM semantics (<code>&lt;dl&gt;</code>/<code>&lt;table&gt;</code>) with keyed <code>&lt;Fragment&gt;</code> and awareness of React <code>19.3</code> Fragment refs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Wrapping table cells or definition terms inside <code>&lt;div key={...}&gt;</code> because short <code>&lt;&gt;</code> syntax threw a syntax error on <code>key</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> In React <code>19.3</code>, why might a design system attach a <code>ref</code> to a <code>&lt;Fragment&gt;</code> instead of forcing callers to render a single wrapper node? (To observe intersection/focus across children rendered cleanly without wrapper styling interference.)
        </p>
      </article>

      <!-- RE-007 -->
      <article id="q-re-007" data-question-id="RE-007" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">forms</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-007: Compare controlled and uncontrolled form inputs, and explain why switching <code>value</code> from <code>undefined</code> to a string triggers React's warning.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A <strong>controlled</strong> input passes <code>value={state}</code> + <code>onChange</code> so React owns every character change, enabling live masking or instant validation. An <strong>uncontrolled</strong> input lets the browser DOM retain field state (initialized via <code>defaultValue</code>) and reads values on submit via <code>new FormData(e.currentTarget)</code> or a ref. Passing <code>value={undefined}</code> initially marks the input uncontrolled; later setting a defined string swaps ownership mid-life and triggers React's controlled-to-uncontrolled warning—always initialize controlled inputs with <code>''</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          For standard submit-only forms without per-keystroke UI dependencies, reading <code>new FormData(form)</code> (or React 19 form <code>action={(fd) =&gt; ...}</code>) avoids extra re-renders on every keystroke.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState, type FormEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function SignupForms() {
  const [controlled, setControlled] = useState(''); // never undefined!
  const [submitted, setSubmitted] = useState('');

  function onSubmit(e: FormEvent&lt;HTMLFormElement&gt;) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSubmitted(\`\${controlled}|\${fd.get('city')}\`);
  }

  return (
    &lt;form onSubmit={onSubmit}&gt;
      &lt;input aria-label="Email" value={controlled} onChange={(e) =&gt; setControlled(e.target.value)} /&gt;
      &lt;input aria-label="City" name="city" defaultValue="Pune" /&gt;
      &lt;button type="submit"&gt;Send&lt;/button&gt;
      &lt;output&gt;{submitted}&lt;/output&gt;
    &lt;/form&gt;
  );
}

render(&lt;SignupForms /&gt;);
const user = userEvent.setup();
await user.type(screen.getByLabelText('Email'), 'dev@app.test');
await user.click(screen.getByRole('button', { name: 'Send' }));

console.log('submitted:', screen.getByText('dev@app.test|Pune').textContent);

// Expected output:
// submitted: dev@app.test|Pune</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact ownership difference, why <code>useState('')</code> avoids ownership-flip warnings, and knowing when <code>FormData</code> outperforms per-keystroke controlled state.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>const [email, setEmail] = useState()</code> without <code>''</code> and binding <code>value={email}</code> directly on <code>&lt;input&gt;</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When resetting an uncontrolled form programmatically after a successful submission, what built-in DOM method clears fields cleanly? (<code>formRef.current?.reset()</code> or submitting via a React 19 form <code>action</code>!)
        </p>
      </article>

      <!-- RE-008 -->
      <article id="q-re-008" data-question-id="RE-008" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">state-props</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-008: Contrast <code>state</code> vs <code>props</code>—when should you lift state up to a common ancestor versus keeping it colocated in a leaf?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>props</code> are read-only inputs passed into a component from its parent, while <code>state</code> is private memory owned and updated by the component itself. Lift state up strictly to the <strong>lowest common ancestor</strong> when two sibling components must stay synchronized (such as an accordion where opening one panel closes its sibling), and push ephemeral UI-only state (like hover tooltips or filter dropdown toggles) down into leaf components so typing or toggling does not re-render the whole page.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Avoid mirroring incoming props directly into <code>useState(propValue)</code>—unless the prop is intentionally only an initial seed (<code>initialValue</code>)—because later updates to the prop will be silently ignored!
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function AccordionPanel({ title, isOpen, onToggle }: { title: string; isOpen: boolean; onToggle: () =&gt; void }) {
  return (
    &lt;div&gt;
      &lt;button onClick={onToggle}&gt;{title}&lt;/button&gt;
      {isOpen &amp;&amp; &lt;p&gt;{title} Details&lt;/p&gt;}
    &lt;/div&gt;
  );
}

function Accordion() {
  // Lifted strictly to lowest common ancestor so only one sibling stays open
  const [openIdx, setOpenIdx] = useState(0);
  return (
    &lt;div&gt;
      &lt;AccordionPanel title="Overview" isOpen={openIdx === 0} onToggle={() =&gt; setOpenIdx(0)} /&gt;
      &lt;AccordionPanel title="Specs" isOpen={openIdx === 1} onToggle={() =&gt; setOpenIdx(1)} /&gt;
    &lt;/div&gt;
  );
}

render(&lt;Accordion /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button', { name: 'Specs' }));

console.log('overview open:', screen.queryByText('Overview Details') !== null, 'specs open:', screen.getByText('Specs Details') !== null);

// Expected output:
// overview open: false specs open: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Single source of truth via lifting to lowest common ancestor paired with colocating local leaf state for performance.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Storing modal hover/tooltip open flags inside root <code>App</code> or Redux state, or duplicating incoming props into <code>useState</code> unnecessarily.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When two components share state across 5 intermediate layers, what options avoid deep prop drilling? (Component composition via <code>children</code> first, then Context/store.)
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 2: STATE, BATCHING & CORE HOOKS                     -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="state-batching-core-hooks" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. State, Batching &amp; Core Hooks (RE-009–RE-018)
      </h2>

      <!-- RE-009 -->
      <article id="q-re-009" data-question-id="RE-009" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">state-updates</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-009: Why does calling <code>setCount(count + 1)</code> three times in one click handler only increment by <code>1</code>, whereas <code>c =&gt; c + 1</code> increments by <code>3</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Inside any render, state variables behave as a fixed snapshot frozen for that render's closure. Calling <code>setCount(count + 1)</code> three times passes <code>0 + 1</code> three times into the update queue, so the final result is <code>1</code>. Passing an updater function <code>setCount((c) =&gt; c + 1)</code> queues pure transformations that React reduces sequentially against the latest queued value (<code>0 -&gt; 1 -&gt; 2 -&gt; 3</code>) during the next render.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always use functional updaters whenever new state derives from previous state—especially inside multiple rapid updates, async callbacks, or <code>useEffect</code> handlers.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function StepTest() {
  const [snap, setSnap] = useState(0);
  const [func, setFunc] = useState(0);

  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; { setSnap(snap + 1); setSnap(snap + 1); setSnap(snap + 1); }}&gt;Snap: {snap}&lt;/button&gt;
      &lt;button onClick={() =&gt; { setFunc((c) =&gt; c + 1); setFunc((c) =&gt; c + 1); setFunc((c) =&gt; c + 1); }}&gt;Func: {func}&lt;/button&gt;
    &lt;/div&gt;
  );
}

render(&lt;StepTest /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button', { name: /Snap/ }));
await user.click(screen.getByRole('button', { name: /Func/ }));

console.log(screen.getByRole('button', { name: /Snap/ }).textContent, '|', screen.getByRole('button', { name: /Func/ }).textContent);

// Expected output:
// Snap: 1 | Func: 3</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            "State as a snapshot" closure semantics vs queued functional state updater evaluation.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying React merges numeric state updates slowly over 100ms or arbitrarily ignores repeated setter calls.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If you mix <code>setCount(count + 5)</code> followed by <code>setCount((c) =&gt; c + 1)</code> in one handler starting from <code>0</code>, what is the resulting state? (<code>6</code>: updater replaces queue value with <code>5</code>, then increments <code>5 -&gt; 6</code>!)
        </p>
      </article>

      <!-- RE-010 -->
      <article id="q-re-010" data-question-id="RE-010" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">state-updates</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-010: Explain automatic state batching in React 18+: what happens in async callbacks, and when do you use <code>flushSync</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Since React 18, multiple <code>setState</code> calls inside <strong>any</strong> context—synthetic events, <code>Promise.then()</code>, <code>async/await</code>, <code>setTimeout</code>, or native listeners—are automatically batched into a single re-render instead of causing half-rendered intermediate states. Use <code>ReactDOM.flushSync(() =&gt; setState(...))</code> strictly as a rare escape hatch when third-party DOM integrations or synchronous scroll/focus measurements need the committed DOM updated immediately on the next line.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900 text-sky-900 dark:text-sky-200">
          <strong>Compatibility:</strong> Automatic async batching shipped in React <code>18.0</code> and remains active in React <code>19.x</code>; <code>flushSync</code> reference verified <code>2027-01-02</code> via <code>https://react.dev/reference/react-dom/flushSync</code>.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState, act } from 'react';
import { flushSync } from 'react-dom';
import { render, screen } from '@testing-library/react';

let renders = 0;
function BatchDemo() {
  renders += 1;
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  return (
    &lt;div&gt;
      &lt;span data-testid="vals"&gt;{a}-{b}&lt;/span&gt;
      &lt;button onClick={() =&gt; Promise.resolve().then(() =&gt; { setA(1); setB(2); })}&gt;Async&lt;/button&gt;
      &lt;button onClick={() =&gt; {
        flushSync(() =&gt; setA(10));
        // DOM already reflects a=10 right here before b=20 commits:
        flushSync(() =&gt; setB(20));
      }}&gt;Flush&lt;/button&gt;
    &lt;/div&gt;
  );
}

render(&lt;BatchDemo /&gt;);
const mountRenders = renders;

await act(async () =&gt; {
  screen.getByRole('button', { name: 'Async' }).click();
});
const afterAsyncRenders = renders;

act(() =&gt; {
  screen.getByRole('button', { name: 'Flush' }).click();
});

console.log('mount:', mountRenders, 'after async batch:', afterAsyncRenders, 'after 2x flushSync:', renders, 'vals:', screen.getByTestId('vals').textContent);

// Expected output:
// mount: 1 after async batch: 2 after 2x flushSync: 4 vals: 10-20</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing React 18+ batches across async boundaries automatically and why <code>flushSync</code> hurts performance if overused.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying React only batches inside synchronous React click handlers and triggers separate renders for every setter inside <code>fetch().then()</code> or <code>setTimeout</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What warning does React log if you invoke <code>flushSync()</code> while another React component render or effect is already running?
        </p>
      </article>

      <!-- RE-011 -->
      <article id="q-re-011" data-question-id="RE-011" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">hooks-core</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-011: Why should you pass a lazy initializer <code>useState(() =&gt; compute())</code> instead of <code>useState(compute())</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In JavaScript, arguments passed directly into <code>useState(compute())</code> evaluate eagerly on <strong>every single render</strong>, even though React discards the result on all renders after initial mount. Passing a zero-argument initializer function <code>useState(compute)</code> (or <code>() =&gt; JSON.parse(...)</code>) lets React invoke the function strictly once during the initial mount render.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep lazy initializer functions pure (no side effects or API requests), and only use them when the initial computation is genuinely expensive (parsing large stored configs, building maps).
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

let eagerCalls = 0;
let lazyCalls = 0;
const parseEager = () =&gt; { eagerCalls += 1; return 1; };
const parseLazy = () =&gt; { lazyCalls += 1; return 1; };

function InitDemo() {
  const [n, setN] = useState(0);
  useState(parseEager());
  useState(() =&gt; parseLazy());
  return &lt;button onClick={() =&gt; setN((x) =&gt; x + 1)}&gt;Render {n}&lt;/button&gt;;
}

render(&lt;InitDemo /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button'));
await user.click(screen.getByRole('button'));

console.log('eagerCalls:', eagerCalls, 'lazyCalls:', lazyCalls);

// Expected output:
// eagerCalls: 3 lazyCalls: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding JS eager argument evaluation inside function components across re-renders vs React's one-time initializer call.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming React parses JSX hooks specially so expressions inside <code>useState(...)</code> don't evaluate after mount.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Note that <code>useReducer(reducer, initialArg, initFn)</code> supports a third lazy argument too—when does <code>initFn(initialArg)</code> run? (Only once during initial mount!)
        </p>
      </article>

      <!-- RE-012 -->
      <article id="q-re-012" data-question-id="RE-012" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">state-updates</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-012: Why does mutating an array or object in place (<code>items.push(x); setItems(items)</code>) fail to trigger a re-render?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> React compares the existing state value against the next state using shallow <strong><code>Object.is(prev, next)</code></strong> reference equality. Mutating an array with <code>.push()</code> or setting <code>user.name = 'New'</code> keeps the exact same object reference in memory, so <code>Object.is(prev, next)</code> returns <code>true</code> and React bails out without scheduling a render. Always pass a new copy (<code>[...items, x]</code>, <code>.map()</code>, <code>{ ...user, name: 'New' }</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Immutable references also allow <code>React.memo</code>, <code>useEffect</code> dependency checks, and browser dev-tools time-travel inspections to detect changes reliably in O(1) time.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function Tags() {
  const [tags, setTags] = useState(['react']);
  return (
    &lt;div&gt;
      &lt;span data-testid="list"&gt;{tags.join(',')}&lt;/span&gt;
      &lt;button onClick={() =&gt; { tags.push('stale'); setTags(tags); }}&gt;Mutate&lt;/button&gt;
      &lt;button onClick={() =&gt; setTags((prev) =&gt; [...prev, 'fresh'])}&gt;Copy&lt;/button&gt;
    &lt;/div&gt;
  );
}

render(&lt;Tags /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button', { name: 'Mutate' }));
const afterMutate = screen.getByTestId('list').textContent;
await user.click(screen.getByRole('button', { name: 'Copy' }));

console.log('afterMutate:', afterMutate, 'afterCopy:', screen.getByTestId('list').textContent);

// Expected output:
// afterMutate: react afterCopy: react,stale,fresh</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing React's O(1) <code>Object.is</code> bailout check and spotting why in-place mutations corrupt later renders silently.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>setItems</code> automatically deep-diffs objects or merges object properties like legacy class <code>this.setState</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When updating a nested property 3 levels deep cleanly without mutating intermediate levels, what makes libraries like Immer (<code>useImmer</code>) appealing?
        </p>
      </article>

      <!-- RE-013 -->
      <article id="q-re-013" data-question-id="RE-013" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">hooks-core</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-013: When is <code>useReducer</code> better than multiple <code>useState</code> calls, and how does React keep <code>dispatch</code> stable across renders?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Reach for <code>useReducer</code> when multiple sub-values always transition together atomically (for example, discriminated status state <code>{ status: 'idle' | 'loading' | 'error' | 'ready' }</code> eliminating impossible pairs like <code>isLoading: true</code> alongside stale <code>error</code>), or when complex update logic belongs in one pure unit-testable function outside JSX. React guarantees <code>dispatch</code>'s function identity stays identical across every render—so children accepting <code>dispatch</code> never need <code>useCallback</code> wrappers.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note also that reducer logic runs strictly pure inside render-phase scheduling, making edge-case state transitions effortless to test cleanly with plain unit tests!
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useReducer } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

type State = { status: 'idle' | 'loading' | 'error'; error: string | null };
type Action = { type: 'start' } | { type: 'fail'; msg: string } | { type: 'reset' };

function reducer(state: State, action: Action): State {
  if (action.type === 'start') return { status: 'loading', error: null };
  if (action.type === 'fail') return { status: 'error', error: action.msg };
  if (action.type === 'reset') return { status: 'idle', error: null };
  return state;
}

const dispatches: unknown[] = [];
function JobBox() {
  const [state, dispatch] = useReducer(reducer, { status: 'idle', error: null });
  dispatches.push(dispatch);
  return (
    &lt;div&gt;
      &lt;span data-testid="st"&gt;{state.status}:{state.error ?? 'none'}&lt;/span&gt;
      &lt;button onClick={() =&gt; dispatch({ type: 'fail', msg: 'Timeout' })}&gt;Fail&lt;/button&gt;
      &lt;button onClick={() =&gt; dispatch({ type: 'start' })}&gt;Retry&lt;/button&gt;
    &lt;/div&gt;
  );
}

render(&lt;JobBox /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button', { name: 'Fail' }));
await user.click(screen.getByRole('button', { name: 'Retry' }));

console.log('final:', screen.getByTestId('st').textContent, 'stableDispatch:', dispatches[0] === dispatches[2]);

// Expected output:
// final: loading:none stableDispatch: true</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Eliminating impossible UI flag combinations via state-machine reducers plus knowing <code>dispatch</code> reference stability.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying <code>useReducer</code> is only useful for global app state or Redux DevTools compatibility.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When combining Context with <code>useReducer</code> for a medium widget tree, why should you split <code>StateContext</code> and <code>DispatchContext</code>?
        </p>
      </article>

      <!-- RE-014 -->
      <article id="q-re-014" data-question-id="RE-014" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">hooks-core</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-014: Compare <code>useRef</code> vs <code>useState</code>—why shouldn't you read/write <code>ref.current</code> during render, and how do React 19 ref cleanups work?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>useRef</code> returns a stable mutable container (<code>{ current }</code>) preserved across renders, yet mutating <code>ref.current</code> never schedules a re-render—making it ideal for DOM references, timer IDs, or previous-value tracking outside UI rendering. Never read or write <code>ref.current</code> during the render body itself (except one-time lazy initialization) because Concurrent re-renders/StrictMode break render purity and cause tearing. In React <code>19+</code>, callback refs (<code>ref={(node) =&gt; { ... return () =&gt; cleanup(); }}</code>) support explicit cleanup functions invoked cleanly when the element detaches or changes.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900 text-sky-900 dark:text-sky-200">
          <strong>Compatibility:</strong> Callback <code>ref</code> cleanup functions introduced in React <code>19.0</code> (verified 2027-01-01 via <code>https://react.dev/blog/2024/12/05/react-19</code>).
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { render } from '@testing-library/react';

const events: string[] = [];
function MeasuredBox() {
  return (
    &lt;div
      ref={(node) =&gt; {
        events.push('attach:' + node.tagName);
        return () =&gt; events.push('cleanup');
      }}
    &gt;
      Box
    &lt;/div&gt;
  );
}

const { unmount } = render(&lt;MeasuredBox /&gt;);
unmount();

console.log('ref lifecycle:', events.join(' -&gt; '));

// Expected output:
// ref lifecycle: attach:DIV -&gt; cleanup</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Render purity (avoiding <code>ref.current++</code> inside render), why refs don't re-render, and modern React 19 ref cleanup functions.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Rendering UI directly from <code>renderCountRef.current</code> or expecting <code>ref.current = 5</code> to update text on screen.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Under React 19, when a callback ref returns a cleanup function, does React still invoke that callback again with <code>null</code> on unmount? (No—when a cleanup function is returned, React runs the cleanup function instead of calling the callback with <code>null</code>!)
        </p>
      </article>

      <!-- RE-015 -->
      <article id="q-re-015" data-question-id="RE-015" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">accessibility</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-015: Why should you generate DOM IDs for <code>htmlFor</code> and <code>aria-describedby</code> with <code>useId()</code> rather than <code>Math.random()</code> or module counters?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>useId()</code> derives an accessible DOM ID deterministically from the component's position inside the React Fiber tree, guaranteeing that Server-Side Rendering (SSR) and client hydration compute the <strong>exact same ID</strong> while still isolating two instances of the same component cleanly. Random numbers or mutable module counters diverge between server and client runs, causing hydration mismatches and leaking server memory across concurrent requests.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Crucially, never pass <code>useId()</code> as a list <code>key</code> prop—list keys must stay tied to stable data IDs so sorting or filtering preserves item identity.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useId } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

function PasswordField() {
  const id = useId();
  return (
    &lt;div&gt;
      &lt;label htmlFor={id}&gt;PIN&lt;/label&gt;
      &lt;input id={id} aria-describedby={\`\${id}-hint\`} /&gt;
      &lt;span id={\`\${id}-hint\`}&gt;6 digits&lt;/span&gt;
    &lt;/div&gt;
  );
}

const ssrPass1 = renderToStaticMarkup(&lt;&gt;&lt;PasswordField /&gt;&lt;PasswordField /&gt;&lt;/&gt;);
const ssrPass2 = renderToStaticMarkup(&lt;&gt;&lt;PasswordField /&gt;&lt;PasswordField /&gt;&lt;/&gt;);
const ids = [...ssrPass1.matchAll(/for="([^"]+)"/g)].map((m) =&gt; m[1]);

console.log('deterministic parity:', ssrPass1 === ssrPass2, 'unique instances:', ids[0] !== ids[1], 'pair count:', ids.length);

// Expected output:
// deterministic parity: true unique instances: true pair count: 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            SSR + hydration stability of tree-based <code>useId()</code> vs broken random/counter IDs, and knowing not to misuse it for array keys.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Using <code>key={useId()}</code> inside <code>.map()</code> or assuming SSR renders share the exact client global counter index.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When one form field needs three related IDs (<code>input</code>, hint text, and error message), should you call <code>useId()</code> three times or derive suffixes from a single <code>id</code>? (Call <code>useId()</code> once and derive <code>id + '-hint'</code> / <code>id + '-err'</code>!)
        </p>
      </article>

      <!-- RE-016 -->
      <article id="q-re-016" data-question-id="RE-016" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">hooks-core</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-016: Why does <code>&lt;React.StrictMode&gt;</code> run renders and <code>useEffect</code> setup+cleanup twice in development, and how do you fix bugs it exposes?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In development builds only, <code>&lt;StrictMode&gt;</code> intentionally double-invokes component bodies, state initializers, and remounts every effect (<code>setup -&gt; cleanup -&gt; setup</code>) to surface hidden impurity bugs and missing effect cleanups—crucial for React's reusable state features like Fast Refresh and <code>&lt;Activity /&gt;</code>. Never silence double logs by deleting <code>&lt;StrictMode&gt;</code>; fix the underlying bug (move mutations out of render, close sockets, disconnect observers, or abort fetches cleanly inside cleanup).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note that <code>StrictMode</code> renders zero extra overhead in production builds—if your effect behaves cleanly under dev double-mounting, it will behave reliably when users toggle tabs or browser history!
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { StrictMode, useEffect } from 'react';
import { render } from '@testing-library/react';

let activeConnections = 0;

function StreamWidget() {
  useEffect(() =&gt; {
    activeConnections += 1;
    return () =&gt; {
      activeConnections -= 1; // symmetrical cleanup leaves net active = 1 in dev StrictMode!
    };
  }, []);
  return &lt;span&gt;Live&lt;/span&gt;;
}

const { unmount } = render(
  &lt;StrictMode&gt;
    &lt;StreamWidget /&gt;
  &lt;/StrictMode&gt;
);
const whileMounted = activeConnections;
unmount();

console.log('active while mounted:', whileMounted, 'after unmount:', activeConnections);

// Expected output:
// active while mounted: 1 after unmount: 0</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding why React stress-tests cleanup symmetry in development and writing clean teardown functions instead of disabling StrictMode.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Deleting <code>&lt;StrictMode&gt;</code> from <code>main.tsx</code> or slapping <code>if (mountedRef.current) return</code> hacks around missing cleanups.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When testing a one-time analytics page-view log under <code>&lt;StrictMode&gt;</code>, why might firing analytics in an effect duplicate in dev—and what user-event alternative or deduplication pattern solves it?
        </p>
      </article>

      <!-- RE-017 -->
      <article id="q-re-017" data-question-id="RE-017" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">hooks-core</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-017: Explain React's Rules of Hooks at the implementation level—why can't hooks run inside <code>if</code> conditions or loops?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Hooks don't pass variable names into React—instead, React stores each component's hook states internally as a <strong>singly linked list on its Fiber node</strong> (<code>fiber.memoizedState</code>) and matches every hook call across re-renders purely by its <strong>call order index</strong>. If a hook is wrapped inside an <code>if</code> condition and skips on Render #2, every subsequent hook reads the wrong linked-list node and corrupts state immediately!
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because the call sequence must remain invariant on every render, always invoke hooks unconditionally at the top level and put conditional logic <em>inside</em> the hook callback (or guard after all hooks via early returns). Note: React <code>19+</code>'s <code>use(Context)</code> is a deliberate special exception allowed inside conditionals and loops because it reads external promises/contexts without allocating mutable hook list cells.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Render</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Hook Call Slot #1</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Hook Call Slot #2</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Hook Call Slot #3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Render 1 (<code>cond = true</code>)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>useState('A')</code></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>useState('B')</code></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><code>useEffect(fx)</code></td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Render 2 (<code>cond = false</code> — BUG!)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700"><em>skipped!</em></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 text-rose-700 dark:text-rose-300"><code>useState('B')</code> reads <code>'A'</code>!</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 text-rose-700 dark:text-rose-300"><code>useEffect</code> crashes/mismatches!</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding Fiber's positional linked-list storage of hooks (not just reciting "ESLint says so").
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming the rule is merely an opinionated lint convention for clean code formatting.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is calling <code>useContext</code> disallowed conditionally while React 19's <code>use(Context)</code> can be called inside an <code>if</code> block?
        </p>
      </article>

      <!-- RE-018 -->
      <article id="q-re-018" data-question-id="RE-018" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">react-19</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-018: Compare React 18 vs React 19: what actually changed in day-to-day application development?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> React 19 dramatically reduces everyday client boilerplate without forcing anyone into Server Components: function components accept <code>ref</code> directly as a normal prop (deprecating <code>forwardRef</code>), <code>&lt;ThemeContext value="dark"&gt;</code> replaces <code>.Provider</code> wrappers, <code>use(promiseOrContext)</code> reads Context conditionally or unwraps promises inside Suspense, form <code>action</code>s pair with <code>useActionState</code> and <code>useOptimistic</code>, and document <code>&lt;title&gt;</code>/<code>&lt;meta&gt;</code> tags hoist automatically into <code>&lt;head&gt;</code>. React <code>19.2</code>/<code>19.3</code> later added <code>&lt;Activity /&gt;</code>, <code>useEffectEvent</code>, and Fragment <code>ref</code>s.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Explore <code>use()</code> in detail in our <a href="/blogs/mastering-use-hook" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">Mastering the use() Hook guide</a>.
        </p>
        <p class="text-xs px-3 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900 text-sky-900 dark:text-sky-200">
          <strong>Compatibility:</strong> React <code>19.0</code> ergonomics (<code>2024-12-05</code>, verified <code>2027-01-01</code> via <code>https://react.dev/blog/2024/12/05/react-19</code>), plus <code>19.2</code>/<code>19.3</code> features (<code>useEffectEvent</code>, <code>&lt;Activity /&gt;</code>, Fragment <code>ref</code>s) via <code>https://react.dev/blog/2026/09/09/react-19-3</code>.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { createContext, use, createRef, type Ref } from 'react';
import { render } from '@testing-library/react';

const ThemeContext = createContext('light');

// 1. Direct ref prop without forwardRef + 2. Conditional use(Context)
function FancyInput({ label, ref, readTheme }: { label: string; ref?: Ref&lt;HTMLInputElement&gt;; readTheme: boolean }) {
  const theme = readTheme ? use(ThemeContext) : 'default';
  return &lt;input ref={ref} aria-label={label} data-theme={theme} /&gt;;
}

const inputRef = createRef&lt;HTMLInputElement&gt;();
// 3. Render &lt;Context value&gt; directly without .Provider
render(
  &lt;ThemeContext value="obsidian"&gt;
    &lt;FancyInput ref={inputRef} label="Query" readTheme={true} /&gt;
  &lt;/ThemeContext&gt;
);

console.log('tag:', inputRef.current?.tagName, 'theme:', inputRef.current?.getAttribute('data-theme'));

// Expected output:
// tag: INPUT theme: obsidian</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing client-side React 19 ergonomics from Next.js-specific Server Component setups and knowing practical upgrade wins.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying React 19 requires adopting Server Components everywhere or removed <code>useState</code> and <code>useEffect</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens to React 18 codebases still wrapping components in <code>forwardRef</code> when migrating incrementally to React 19? (<code>forwardRef</code> still works cleanly in React 19 with a gentle path to gradual removal.)
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 3: EFFECTS, LIFECYCLE & SYNTHETIC EVENTS            -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="effects-lifecycle-events" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Effects, Lifecycle &amp; Synthetic Events (RE-019–RE-025)
      </h2>

      <!-- RE-019 -->
      <article id="q-re-019" data-question-id="RE-019" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">effects</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-019: How does React decide whether a <code>useEffect</code> re-runs, and in what order do setup and cleanup run across updates and unmount?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> After every commit, React compares each element in the dependency array against its previous render value using <strong><code>Object.is</code></strong>; if any dependency changed (or no dependency array was provided), React schedules the effect to run. Before executing the new effect body, React invokes the <strong>previous render's cleanup function first</strong> using the old render's closed-over values, and runs the final cleanup once the component unmounts.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          See full lifecycle diagrams in our <a href="/blogs/mastering-useeffect" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">React useEffect Definitive Guide</a>.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useEffect } from 'react';
import { render } from '@testing-library/react';

const log: string[] = [];
function Room({ roomId }: { roomId: string }) {
  useEffect(() =&gt; {
    log.push(\`sub:\${roomId}\`);
    return () =&gt; {
      log.push(\`unsub:\${roomId}\`);
    };
  }, [roomId]);
  return &lt;div&gt;{roomId}&lt;/div&gt;;
}

const { rerender, unmount } = render(&lt;Room roomId="chat-1" /&gt;);
rerender(&lt;Room roomId="chat-1" /&gt;); // Object.is matches -&gt; skips re-run
rerender(&lt;Room roomId="chat-2" /&gt;); // unsub:chat-1 runs BEFORE sub:chat-2
unmount();

console.log(log.join(' -&gt; '));

// Expected output:
// sub:chat-1 -&gt; unsub:chat-1 -&gt; sub:chat-2 -&gt; unsub:chat-2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding cleanup-before-next-setup ordering with old closure bindings and <code>Object.is</code> dependency comparison.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Thinking <code>useEffect</code> cleanup runs only once when a component unmounts from the screen.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why does passing a fresh object literal <code>filters={{ active: true }}</code> directly into a dependency array cause an infinite loop if the effect updates parent state?
        </p>
      </article>

      <!-- RE-020 -->
      <article id="q-re-020" data-question-id="RE-020" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">effects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-020: Give three common cases where developers wrongly reach for <code>useEffect</code> and show the direct replacement.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>useEffect</code> is strictly for synchronizing React with external systems (network, DOM focus, browser subscriptions)—never for data flow inside React. Three classic anti-patterns are: (1) storing derived values like <code>fullName</code> or <code>filteredItems</code> in extra <code>useState</code> + <code>useEffect</code> (calculate directly during render instead), (2) resetting child form state on prop change via effect (use <code>key={id}</code> instead), and (3) sending POST mutations inside <code>useEffect</code> watched flags (run directly in the <code>onClick</code> / form <code>action</code> handler instead).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Calculating derived values inline during render eliminates redundant double renders and prevents temporary inconsistent frames automatically.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

let renders = 0;
function Catalog({ items }: { items: string[] }) {
  renders += 1;
  const [query, setQuery] = useState('');
  // Compute derived list directly during render — zero redundant useState + useEffect!
  const filtered = items.filter((item) =&gt; item.toLowerCase().includes(query.toLowerCase()));
  return (
    &lt;div&gt;
      &lt;input aria-label="Filter" value={query} onChange={(e) =&gt; setQuery(e.target.value)} /&gt;
      &lt;span data-testid="res"&gt;{filtered.join(',')}&lt;/span&gt;
    &lt;/div&gt;
  );
}

render(&lt;Catalog items={['React', 'Router', 'Vitest']} /&gt;);
const user = userEvent.setup();
await user.type(screen.getByLabelText('Filter'), 'r'); // single letter updates state once -&gt; 1 render

console.log('filtered:', screen.getByTestId('res').textContent, 'total renders:', renders);

// Expected output:
// filtered: React,Router total renders: 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Applying React's "You Might Not Need an Effect" principles to eliminate wasted double renders and effect complexity.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Mirroring <code>const [filtered, setFiltered] = useState([])</code> and syncing it in <code>useEffect([items, query])</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When filtering 20,000 items during render feels slow on every unrelated state tick, which hook caches the derived result safely without adding an effect? (<code>useMemo</code>, or React Compiler memoization automatically.)
        </p>
      </article>

      <!-- RE-021 -->
      <article id="q-re-021" data-question-id="RE-021" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">effects</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-021: Implementation exercise: Write a race-safe <code>useFetch(url)</code> hook using <code>AbortController</code> + cleanup so rapid URL changes never let stale responses win.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Inside <code>useEffect([url])</code>, create a per-effect <code>const controller = new AbortController()</code>, pass <code>{ signal: controller.signal }</code> into the fetch call, reset loading state cleanly, ignore aborted errors cleanly in <code>catch</code> (or check <code>!controller.signal.aborted</code> before calling setters), and call <code>controller.abort()</code> inside the returned cleanup function. Even if Request #1 takes longer than Request #2, its outdated response is cancelled/ignored deterministically.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          For shared production server-state caching and deduplication across components, consider dedicated query libraries like TanStack Query on top of this core effect pattern.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useEffect, useState, act } from 'react';
import { render, screen } from '@testing-library/react';

type Fetcher = (url: string, opts: { signal: AbortSignal }) =&gt; Promise&lt;string&gt;;

function useFetch(url: string, fetcher: Fetcher) {
  const [state, setState] = useState&lt;{ data: string | null; loading: boolean; error: string | null }&gt;({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() =&gt; {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetcher(url, { signal: controller.signal })
      .then((data) =&gt; {
        if (!controller.signal.aborted) setState({ data, loading: false, error: null });
      })
      .catch((err) =&gt; {
        if (!controller.signal.aborted) setState({ data: null, loading: false, error: String(err) });
      });

    return () =&gt; controller.abort();
  }, [url, fetcher]);

  return state;
}

const pending = new Map&lt;string, (val: string) =&gt; void&gt;();
const mockFetch: Fetcher = (url, { signal }) =&gt;
  new Promise((resolve) =&gt; {
    pending.set(url, (val) =&gt; { if (!signal.aborted) resolve(val); });
  });

function Viewer({ url }: { url: string }) {
  const { data, loading } = useFetch(url, mockFetch);
  return &lt;div data-testid="view"&gt;{loading ? 'loading' : data}&lt;/div&gt;;
}

const { rerender } = render(&lt;Viewer url="/u1" /&gt;);
rerender(&lt;Viewer url="/u2" /&gt;); // aborts /u1 before it resolves!

await act(async () =&gt; {
  pending.get('/u2')?.('NewUser2');
  pending.get('/u1')?.('StaleUser1'); // intentionally settles AFTER /u2!
});

console.log('final displayed:', screen.getByTestId('view').textContent);

// Expected output:
// final displayed: NewUser2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preventing async out-of-order race conditions via per-effect <code>AbortController</code> cleanup and guarded error handling.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing bare <code>fetch(url).then(setData)</code> with zero cancellation flag or abort cleanup.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What error <code>name</code> does native browser <code>fetch()</code> reject with when cancelled via <code>controller.abort()</code>? (<code>AbortError</code>!)
        </p>
      </article>

      <!-- RE-022 -->
      <article id="q-re-022" data-question-id="RE-022" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">effects</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-022: Compare <code>useEffect</code> vs <code>useLayoutEffect</code> on browser paint timing—when is <code>useLayoutEffect</code> needed, and why does it warn in SSR?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> React runs <code>useLayoutEffect</code> <strong>synchronously right after mutating the DOM and BEFORE the browser paints pixels to screen</strong>, blocking visual paint until finished—whereas <code>useEffect</code> runs asynchronously <em>after</em> the browser has already painted. Use <code>useLayoutEffect</code> strictly to measure element layout (like tooltip coordinates via <code>getBoundingClientRect()</code>) and reposition before the user sees a one-frame jump/flicker. During SSR there is no browser layout engine, so React warns if <code>useLayoutEffect</code> runs unconditionally on the server.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Because <code>useLayoutEffect</code> blocks visual painting, running slow computations or data fetches inside it hurts responsiveness—keep heavy work in <code>useEffect</code> or event handlers. (Note: layout measurement behavior is omitted from executable <code>jsdom</code> examples because <code>getBoundingClientRect()</code> returns zeroes in Node.)
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Timing Phase</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700"><code>useLayoutEffect</code></th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700"><code>useEffect</code></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">When It Runs</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Sync after DOM commit, <strong>before paint</strong></td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Async <strong>after</strong> browser paint</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">Paint Blocking</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Yes (prevents tooltip layout flicker)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">No (keeps rendering responsive)</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-semibold">SSR Behavior</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Logs warning during SSR (no DOM layout on server)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Skipped silently on server without warning</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact DOM-commit vs paint ordering, knowing tooltip/popover positioning requires pre-paint measurement, and understanding SSR warnings.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>useLayoutEffect</code> executes <em>before</em> React updates the DOM, or using it for API data fetching.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When repositioning a popover with CSS alone fails, how do modern browsers increasingly reduce JS <code>useLayoutEffect</code> needs? (CSS Anchor Positioning, or client-only isomorphic helpers only when strictly necessary.)
        </p>
      </article>

      <!-- RE-023 -->
      <article id="q-re-023" data-question-id="RE-023" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">effects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-023: Why is omitting a dependency and suppressing <code>react-hooks/exhaustive-deps</code> dangerous—what fixes overly frequent re-runs properly?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Lying to <code>useEffect</code> by suppressing <code>exhaustive-deps</code> leaves the effect trapping stale state or prop closures from the render where it last ran—causing subtle data-loss bugs weeks later. Instead, eliminate unnecessary dependencies cleanly: move static objects/functions <em>inside</em> the effect, replace <code>state</code> dependencies with functional state updaters (<code>setCount(c =&gt; c + 1)</code>), or extract non-reactive callbacks with React <code>19.2</code>'s <code>useEffectEvent</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          See full refactoring patterns in <a href="/blogs/beyond-useeffect" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">Beyond useEffect: Solving Dependency Hell with useEffectEvent</a>.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useEffect, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

let effectRuns = 0;
function CounterTicker({ active }: { active: boolean }) {
  const [ticks, setTicks] = useState(0);

  useEffect(() =&gt; {
    effectRuns += 1;
    if (active) {
      // Updater c =&gt; c + 1 removes ticks from deps cleanly — zero eslint-disable!
      setTicks((c) =&gt; c + 1);
    }
  }, [active]);

  return &lt;button onClick={() =&gt; setTicks((c) =&gt; c + 1)}&gt;Ticks: {ticks}&lt;/button&gt;;
}

render(&lt;CounterTicker active={true} /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button'));

console.log('ticks:', screen.getByRole('button').textContent, 'effectRuns:', effectRuns);

// Expected output:
// ticks: Ticks: 2 effectRuns: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Refusing eslint suppression hacks and picking the exact structural refactor (functional updater, move inside effect, or <code>useEffectEvent</code>).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Dropping <code>// eslint-disable-next-line react-hooks/exhaustive-deps</code> on <code>[]</code> so an effect only reads initial mount values forever.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When an effect depends on an object created inside the parent on every render, why does destructuring primitive fields <code>const { roomId, token } = config</code> above the effect help?
        </p>
      </article>

      <!-- RE-024 -->
      <article id="q-re-024" data-question-id="RE-024" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">events</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-024: How does React's synthetic event delegation work (root attachment in React 17+), and how do native <code>document</code> listeners interact with <code>stopPropagation()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Since React 17, React delegates event listeners onto the <strong>React root container DOM node</strong> (<code>createRoot(rootEl)</code>) rather than on individual DOM buttons or globally on <code>document</code>. Because React's handlers run at the root container during DOM bubbling, calling <code>e.stopPropagation()</code> inside a React handler stops parent React handlers and ancestors above root (such as <code>document</code> bubble listeners)—yet native capture listeners registered on <code>document</code> still run <em>before</em> React sees the event!
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Knowing root delegation prevents subtle bugs when mixing multiple independent React micro-apps or third-party modal click-outside listeners attached to <code>document</code>.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const calls: string[] = [];
function Card() {
  return (
    &lt;div onClick={() =&gt; calls.push('react-parent')}&gt;
      &lt;button onClick={(e) =&gt; { e.stopPropagation(); calls.push('react-child'); }}&gt;
        Inside
      &lt;/button&gt;
    &lt;/div&gt;
  );
}

render(&lt;Card /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button', { name: 'Inside' }));

console.log('delegated handlers called:', calls.join(','));

// Expected output:
// delegated handlers called: react-child</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact React 17+ root delegation behavior (why micro-frontends isolate safely now) and capture vs bubble propagation across native <code>document</code> listeners.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming React binds native listeners directly onto every individual <code>&lt;button&gt;</code> element or still attaches globally to <code>document</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Remember portals? Even if a Modal portal renders into <code>document.body</code> outside a card's DOM node, why does clicking inside it still trigger the parent's React <code>onClick</code>? (React propagates synthetic events through the <strong>React component/Fiber tree</strong>, not physical DOM ancestors!)
        </p>
      </article>

      <!-- RE-025 -->
      <article id="q-re-025" data-question-id="RE-025" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">effects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-025: Compare <code>useInsertionEffect</code>, <code>useLayoutEffect</code>, and <code>useEffect</code>—who actually needs <code>useInsertionEffect</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>useInsertionEffect</code> fires <strong>before React mutates the DOM</strong> (and therefore before <code>ref.current</code> nodes even attach!), built strictly for CSS-in-JS runtime libraries to inject dynamic <code>&lt;style&gt;</code> rules before <code>useLayoutEffect</code> computes bounding boxes so layout doesn't recalculate twice. Normal application code should almost never use <code>useInsertionEffect</code>—prefer static CSS/Tailwind, or <code>useLayoutEffect</code> / <code>useEffect</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Calling state setters or reading DOM <code>ref.current</code> measurements inside <code>useInsertionEffect</code> is unsafe because refs have not been updated yet for the current commit.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Hook</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Commit Timing</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">DOM Refs Attached?</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Primary Owner</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">useInsertionEffect</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Before DOM mutations</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">No</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">CSS-in-JS libraries injecting <code>&lt;style&gt;</code></td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">useLayoutEffect</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">After DOM commit, before paint</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Yes</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">DOM measurements / positioning</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">useEffect</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">After browser paint</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Yes</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Network, listeners, analytics, focus</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact three-hook commit progression and knowing refs don't exist yet inside <code>useInsertionEffect</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Trying to measure <code>elRef.current.offsetHeight</code> inside <code>useInsertionEffect</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> In React 19, if you inject a dynamic <code>&lt;style href="..." precedence="medium"&gt;</code> declaratively inside JSX instead of runtime JS injection, why can you often skip <code>useInsertionEffect</code> too?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 4: ERROR BOUNDARIES, TYPES, FOCUS & TESTING         -->
    <!-- ========================================================= -->
    <section class="space-y-8">
      <h2 id="error-boundaries-types-testing" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Error Boundaries, Focus, TypeScript &amp; Testing (RE-026–RE-030)
      </h2>

      <!-- RE-026 -->
      <article id="q-re-026" data-question-id="RE-026" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">error-handling</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-026: What errors do React Error Boundaries catch vs miss, and how do you handle async/event-handler errors?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Class components implementing <code>static getDerivedStateFromError()</code> / <code>componentDidCatch()</code> catch synchronous exceptions thrown during <strong>rendering, lifecycle methods, and child constructors</strong>—rendering a safe fallback UI cleanly. However, Error Boundaries <strong>do NOT catch</strong> errors inside event handlers (<code>onClick</code>), asynchronous callbacks (<code>setTimeout</code>, Promise rejections), SSR server code, or errors thrown inside the Error Boundary itself. Handle event/async errors using local <code>try/catch</code> + error state (or <code>useActionState</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note: while React itself has not added a functional hook replacement for <code>getDerivedStateFromError</code> yet, lightweight battle-tested wrappers like <code>react-error-boundary</code> keep app code clean with reset keys.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { Component, type ReactNode } from 'react';
import { render, screen } from '@testing-library/react';

class PanelBoundary extends Component&lt;{ children: ReactNode }, { failed: boolean }&gt; {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? &lt;div role="alert"&gt;Fallback Card&lt;/div&gt; : this.props.children;
  }
}

function CrashWidget(): ReactNode {
  throw new Error('render crash');
}

// Suppress noisy expected boundary console output during verification
const origErr = console.error;
console.error = () =&gt; {};
try {
  render(
    &lt;PanelBoundary&gt;
      &lt;CrashWidget /&gt;
    &lt;/PanelBoundary&gt;
  );
} finally {
  console.error = origErr;
}

console.log('fallback rendered:', screen.getByRole('alert').textContent);

// Expected output:
// fallback rendered: Fallback Card</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact catch boundaries (render/lifecycle vs event/async/SSR misses) and practical fallback recovery patterns.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Wrapping a checkout form inside an Error Boundary expecting rejected <code>fetch()</code> promises inside <code>onSubmit</code> to render fallback UI automatically.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When React 19 renders an error inside a tree wrapped with an Error Boundary, what extra optional root callback lets observability tools distinguish caught vs uncaught errors? (<code>onCaughtError</code> &amp; <code>onUncaughtError</code> options in <code>createRoot</code>!)
        </p>
      </article>

      <!-- RE-027 -->
      <article id="q-re-027" data-question-id="RE-027" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">testing</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-027: Why does React Testing Library recommend <code>screen.getByRole()</code> and <code>userEvent</code> over shallow rendering or <code>data-testid</code> / <code>fireEvent</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> RTL tests components the same way real users and screen readers experience them—querying visible accessible landmarks via <code>getByRole('button', { name: ... })</code> ensures both functionality and WAI-ARIA labels stay intact when internal hooks or class names refactor. Always prefer async <code>userEvent</code> over low-level <code>fireEvent</code> because <code>userEvent.type()</code> / <code>click()</code> simulates full browser event chains (<code>pointerdown</code>, focus, keydown, input, blur) and rejects clicking disabled buttons realistically.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Only fall back to <code>getByTestId</code> when an element genuinely lacks any user-accessible text or semantic role (like custom chart canvas hosts).
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function QuantityPicker() {
  const [qty, setQty] = useState(1);
  return (
    &lt;div&gt;
      &lt;span role="status"&gt;Qty: {qty}&lt;/span&gt;
      &lt;button onClick={() =&gt; setQty((q) =&gt; q + 1)}&gt;Add unit&lt;/button&gt;
    &lt;/div&gt;
  );
}

render(&lt;QuantityPicker /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button', { name: /add unit/i }));

console.log('accessible status:', screen.getByRole('status').textContent);

// Expected output:
// accessible status: Qty: 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Testing accessible behavioral contracts instead of internal hook/state implementation details, plus realistic <code>userEvent</code> dispatch over raw <code>fireEvent</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Asserting internal <code>wrapper.state()</code> counts with mocked component trees or dispatching synthetic <code>fireEvent.change</code> directly on disabled controls.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Among <code>getByRole</code>, <code>queryByRole</code>, and <code>findByRole</code>, which one should you use to assert absence vs async appearance? (<code>queryBy*</code> returns <code>null</code> without throwing for absence checks; <code>await findBy*</code> waits asynchronously!)
        </p>
      </article>

      <!-- RE-028 -->
      <article id="q-re-028" data-question-id="RE-028" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">typescript</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-028: In TypeScript with React, compare <code>React.ReactNode</code>, <code>React.ReactElement</code>, <code>JSX.Element</code>, and <code>ComponentPropsWithoutRef&lt;'button'&gt;</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Use <code>React.ReactNode</code> for flexible <code>children</code> props because it accepts elements, strings, numbers, arrays, fragments, booleans, and <code>null</code>. <code>React.ReactElement</code> (and <code>JSX.Element</code>) is strictly an instantiated JSX tag object—rejecting plain strings or <code>null</code>! When wrapping native DOM elements cleanly without manual boilerplate, extend <code>React.ComponentPropsWithoutRef&lt;'button'&gt;</code> (or <code>ComponentPropsWithRef&lt;'button'&gt;</code> in React 19 when accepting forwarded <code>ref</code> directly as a prop).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Plain typed function declarations (<code>function Button(props: ButtonProps)</code>) are preferred over <code>React.FC</code> so generic component props stay concise and explicit.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300 dark:border-slate-700">
            <thead>
              <tr class="bg-slate-100 dark:bg-slate-800 text-left">
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">TypeScript Type</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Accepts Strings / <code>null</code> / Arrays?</th>
                <th class="p-2.5 border border-slate-300 dark:border-slate-700">Recommended Usage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">React.ReactNode</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Yes (everything React can render)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Standard <code>children</code> and slot props</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">ReactElement / JSX.Element</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">No (JSX tag objects only)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Single strict element icons/cloning APIs</td>
              </tr>
              <tr>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700 font-mono">ComponentPropsWithRef&lt;'button'&gt;</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">N/A (props object)</td>
                <td class="p-2.5 border border-slate-300 dark:border-slate-700">Reusable wrappers forwarding native HTML attributes + React 19 <code>ref</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Choosing <code>ReactNode</code> over overly restrictive <code>JSX.Element</code> and forwarding native attributes idiomatically.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Typing <code>children: JSX.Element</code> and breaking callers that pass plain text <code>&lt;Card&gt;Hello&lt;/Card&gt;</code> or conditional <code>null</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When custom prop <code>variant</code> collides with a native DOM attribute or requires widening defaults cleanly, why do TypeScript React libraries use <code>Omit&lt;ComponentPropsWithRef&lt;'button'&gt;, 'variant'&gt;</code>?
        </p>
      </article>

      <!-- RE-029 -->
      <article id="q-re-029" data-question-id="RE-029" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">performance</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-029: When does <code>React.memo(Component)</code> actually skip a re-render, and how do inline object/function props silently break it?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>React.memo</code> performs a shallow <code>Object.is</code> equality check across every prop key; if all prop references stay identical when the parent re-renders, React skips executing the child render body. Passing inline objects (<code>style={{ color: 'red' }}</code>), new inline arrow callbacks, or JSX <code>children</code> creates brand-new object references every parent render—causing <code>React.memo</code> to do extra comparison work and still re-render every time!
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice also that <code>React.memo</code> never stops renders triggered by internal <code>useState</code> or subscribed <code>useContext</code> updates inside the child itself. Read more in our <a href="/blogs/react-performance" class="text-sky-700 dark:text-sky-400 font-semibold hover:underline">React Performance guide</a>.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { memo, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

let stableHits = 0;
let brokenHits = 0;
const StableChild = memo(function StableChild({ label }: { label: string }) {
  stableHits += 1;
  return &lt;span&gt;{label}&lt;/span&gt;;
});
const BrokenChild = memo(function BrokenChild({ opts }: { opts: { size: number } }) {
  brokenHits += 1;
  return &lt;span&gt;{opts.size}&lt;/span&gt;;
});

function Host() {
  const [n, setN] = useState(0);
  return (
    &lt;div&gt;
      &lt;button onClick={() =&gt; setN((x) =&gt; x + 1)}&gt;Inc {n}&lt;/button&gt;
      &lt;StableChild label="Static" /&gt;
      &lt;BrokenChild opts={{ size: 12 }} /&gt;
    &lt;/div&gt;
  );
}

render(&lt;Host /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button'));
await user.click(screen.getByRole('button'));

console.log('stableHits:', stableHits, 'brokenHits:', brokenHits);

// Expected output:
// stableHits: 1 brokenHits: 3</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Exact shallow <code>Object.is</code> behavior, spotting reference-churn anti-patterns, and knowing Context updates bypass parent memoization.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>React.memo</code> performs a deep recursive check across nested prop objects or freezes context-triggered renders.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does React Compiler (<code>1.0+</code>) eliminate most manual <code>React.memo</code> + <code>useMemo</code> + <code>useCallback</code> wiring automatically at build time?
        </p>
      </article>

      <!-- RE-030 -->
      <article id="q-re-030" data-question-id="RE-030" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">accessibility</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          RE-030: How do you manage keyboard focus safely (such as returning focus when closing a modal) without breaking SSR or calling <code>focus()</code> during render?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Never call <code>ref.current?.focus()</code> directly inside the render body—side effects belong in event handlers or <code>useEffect</code> (after commit), where <code>document</code> exists safely on the client without touching SSR renders. Capture the opener element ref (or <code>document.activeElement</code>) before opening a dialog, move focus into the dialog on open, and restore focus to the opener inside the close handler or cleanup, pairing dynamic messages with <code>aria-live="polite"</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keeping <code>focus()</code> scoped inside user-driven event handlers and commit effects also keeps server-rendered HTML identical and keyboard navigation seamless for screen-reader users.
        </p>
        <pre data-runner="react-jsdom" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-tsx">import { useEffect, useRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

function AccessibleDialog() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef&lt;HTMLButtonElement&gt;(null);
  const closeRef = useRef&lt;HTMLButtonElement&gt;(null);

  useEffect(() =&gt; {
    if (open) closeRef.current?.focus();
  }, [open]);

  function handleClose() {
    setOpen(false);
    // Queue focus restore until React unmounts/renders closed state or run post-commit
    queueMicrotask(() =&gt; triggerRef.current?.focus());
  }

  return (
    &lt;div&gt;
      &lt;button ref={triggerRef} onClick={() =&gt; setOpen(true)}&gt;Open Modal&lt;/button&gt;
      {open &amp;&amp; (
        &lt;div role="dialog" aria-label="Filters"&gt;
          &lt;button ref={closeRef} onClick={handleClose}&gt;Close Modal&lt;/button&gt;
        &lt;/div&gt;
      )}
    &lt;/div&gt;
  );
}

render(&lt;AccessibleDialog /&gt;);
const user = userEvent.setup();
await user.click(screen.getByRole('button', { name: 'Open Modal' }));
const insideDialogFocus = document.activeElement?.textContent;
await user.click(screen.getByRole('button', { name: 'Close Modal' }));
const restoredFocus = document.activeElement?.textContent;

console.log('opened focus:', insideDialogFocus, 'restored focus:', restoredFocus);

// Expected output:
// opened focus: Close Modal restored focus: Open Modal</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            SSR-safe post-commit focus transitions, returning focus cleanly to triggers on close, and accessible ARIA patterns.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>ref.current.focus()</code> inside the render body or leaving keyboard users stranded on <code>document.body</code> when modals close.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When announcing background form save confirmations without moving user focus away from an active input, what ARIA attributes handle announcements cleanly? (<code>role="status"</code> / <code>aria-live="polite"</code>!)
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 5: TRAINING, MENTORS & RELATED GUIDES               -->
    <!-- ========================================================= -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        5. Training, 1-on-1 React Mentors &amp; Related Guides
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Practice React Hooks, Architecture &amp; Mock Interviews 1-on-1</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Strengthen your hooks mental model, state management design, and TypeScript component patterns through live code reviews with senior frontend engineers.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm pt-2">
          <a href="/interview/react" class="block p-3.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 font-semibold text-sky-200 transition">
            Interactive React Prep (100 Qs) →
          </a>
          <a href="/training/react-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-200 transition">
            React Training (1:1 &amp; Group) →
          </a>
          <a href="/training/full-stack-mern-training" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-cyan-200 transition">
            Full Stack MERN Training →
          </a>
          <a href="/blogs/javascript-interview-questions" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-amber-200 transition">
            JavaScript Interview Bank →
          </a>
        </div>
        <div class="flex flex-wrap gap-4 pt-2 text-xs">
          <a href="/blogs/mastering-useeffect" class="underline text-sky-200 hover:text-white">React useEffect Guide</a>
          <a href="/blogs/beyond-useeffect" class="underline text-sky-200 hover:text-white">useEffectEvent Deep Dive</a>
          <a href="/blogs/react-performance" class="underline text-sky-200 hover:text-white">React Performance Optimization</a>
          <a href="/blogs/mastering-use-hook" class="underline text-sky-200 hover:text-white">Mastering the use() Hook</a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Practice React mock interviews &amp; PR reviews 1-on-1:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/mentors/react-mentors-in-online" class="underline text-sky-200 hover:text-white">Online React Mentors</a>
            <a href="/mentors/react-mentors-in-india" class="underline text-sky-200 hover:text-white">React Mentors in India</a>
            <a href="/mentors/react-mentors-in-usa" class="underline text-sky-200 hover:text-white">React Mentors in USA</a>
          </div>
          <p class="text-slate-400 m-0 pt-1">
            Part 1 of the React Interview Question Bank (<code>RE-001</code>–<code>RE-030</code>) • Verified against React <code>19.2.3</code>, RTL <code>16.3.3</code> &amp; <code>jsdom</code>.
          </p>
        </div>
      </div>
    </section>
  </div>
`,
};
