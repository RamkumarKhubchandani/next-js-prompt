const LAST_UPDATED = "December 28, 2026";
const PUBLISHED_AT = "2026-12-28T19:30:00+05:30";

export const javascriptInterviewQuestionsAdvanced = {
  title: "35 Advanced JavaScript Interview Questions (Part 3)",
  description:
    "35 senior JavaScript questions on Proxy, WeakMap, memory leaks, currying, debounce, prototype pollution, and debugging scenarios.",
  slug: "javascript-interview-questions-advanced",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "38 min read",
  difficulty: "Advanced",
  image:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
  tags: [
    "JavaScript",
    "Proxy & Reflect",
    "Memory Leaks",
    "JavaScript Security",
    "Performance",
    "Debugging",
  ],
  keywords: [
    "advanced javascript interview questions",
    "javascript proxy reflect weakmap interview",
    "javascript debounce throttle curry memoize",
    "javascript memory leaks prototype pollution xss",
    "senior javascript debugging scenarios",
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://www.outlinedev.com/blogs/javascript-interview-questions-advanced#article",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id":
            "https://www.outlinedev.com/blogs/javascript-interview-questions-advanced",
        },
        headline: "35 Advanced JavaScript Interview Questions (Part 3)",
        description:
          "35 senior JavaScript questions on Proxy, WeakMap, memory leaks, currying, debounce, prototype pollution, and debugging scenarios.",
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
            name: "35 Advanced JavaScript Interview Questions (Part 3)",
            item: "https://www.outlinedev.com/blogs/javascript-interview-questions-advanced",
          },
        ],
      },
    ],
  },
  toc: [
    {
      id: "proxy-and-reflect",
      label: "1. Proxy & Reflect (JS-066–JS-068)",
    },
    {
      id: "weakmap-weakref-memory",
      label: "2. WeakMap, WeakRef & Memory Leaks (JS-069–JS-074)",
    },
    {
      id: "coding-implementations",
      label: "3. Coding Implementations: Debounce, Curry, LRU & More (JS-075–JS-083)",
    },
    {
      id: "performance-concurrency-cors",
      label: "4. Performance, Concurrency & CORS (JS-084–JS-087)",
    },
    {
      id: "security-basics",
      label: "5. Security Basics: XSS, Prototype Pollution & ReDoS (JS-088–JS-092)",
    },
    {
      id: "debugging-scenarios",
      label: "6. Real-World Debugging Scenarios (JS-093–JS-100)",
    },
    {
      id: "next-steps-and-mentors",
      label: "7. Series Navigation & 1-on-1 Practice",
    },
  ],
  content: `
  <div class="space-y-12 font-sans text-slate-800 dark:text-slate-200">
    <header class="border-l-8 border-rose-600 bg-rose-50/70 dark:bg-rose-950/20 p-6 md:p-8 rounded-r-2xl shadow-sm">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-3">
        <span>Last updated: \${LAST_UPDATED}</span>
        <span>•</span>
        <span>Reading time: 38 min</span>
        <span>•</span>
        <span>Verified with Node v22.13.1 &amp; ECMAScript 2025</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-4">
        35 Advanced JavaScript Interview Questions (Part 3)
      </h1>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
        <strong>Who this guide is for:</strong> Senior frontend, full-stack, and Node.js engineers preparing for meta-programming, memory diagnostics, utility live-coding, runtime performance, security, and production incident triage rounds.
      </p>
      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
        <strong>How to use it:</strong> Explain the runtime mechanism first—internal slots, invariant rules, GC reachability, event-loop starvation, or security boundaries—then verify your intuition against the runnable test cases and defensive code patterns below.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white/80 dark:bg-slate-900/70 p-4 rounded-xl border border-rose-200 dark:border-rose-800/50">
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Series Navigation:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <strong>Part of the JavaScript Interview Bank:</strong> <a href="/blogs/javascript-interview-questions" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">100-Question Series Hub &amp; Top 20</a></li>
            <li>• <strong>Previous:</strong> <a href="/blogs/javascript-interview-questions-intermediate" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Part 2 — Intermediate JavaScript (JS-031–JS-065)</a></li>
            <li>• <strong>Part 1:</strong> <a href="/blogs/javascript-interview-questions-fundamentals" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">30 Fundamentals (JS-001–JS-030)</a></li>
          </ul>
        </div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white block mb-1">Interactive Practice &amp; Markers:</span>
          <ul class="space-y-1 text-slate-600 dark:text-slate-300 list-none pl-0 m-0">
            <li>• <a href="/interview/javascript" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Interactive JavaScript Interview Hub (/interview/javascript)</a></li>
            <li>• <strong>Part 3 (This Page):</strong> Advanced &amp; Scenarios (<code>JS-066</code>–<code>JS-100</code>)</li>
            <li>• <strong>Top 4 Most Asked in Part 3:</strong> Badged inline below</li>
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
          <a href="#proxy-and-reflect" class="font-bold text-slate-900 dark:text-white block mb-1">1. Proxy &amp; Reflect</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-066" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-066 (receiver)</a>
            <a href="#q-js-067" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-067 (Internal Slots)</a>
            <a href="#q-js-068" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-068 (Invariants)</a>
          </div>
        </div>
        <div>
          <a href="#weakmap-weakref-memory" class="font-bold text-slate-900 dark:text-white block mb-1">2. WeakMap, WeakRef &amp; Memory Leaks</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-069" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-069 (WeakMap/WeakSet)</a>
            <a href="#q-js-070" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-070 (WeakRef/FR)</a>
            <a href="#q-js-071" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-071 (4 Common Leaks)</a>
            <a href="#q-js-072" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-072 (Sibling Closures)</a>
            <a href="#q-js-073" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-073 (Listener Cleanup)</a>
            <a href="#q-js-074" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-074 (Map LRU Cache)</a>
          </div>
        </div>
        <div>
          <a href="#coding-implementations" class="font-bold text-slate-900 dark:text-white block mb-1">3. Coding Implementations</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-075" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-075 (debounce)</a>
            <a href="#q-js-076" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-076 (throttle)</a>
            <a href="#q-js-077" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-077 (curry)</a>
            <a href="#q-js-078" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-078 (memoize)</a>
            <a href="#q-js-079" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-079 (compose/pipe)</a>
            <a href="#q-js-080" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-080 (deepClone)</a>
            <a href="#q-js-081" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-081 (once)</a>
            <a href="#q-js-082" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-082 (EventEmitter)</a>
            <a href="#q-js-083" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-083 (flatten)</a>
          </div>
        </div>
        <div>
          <a href="#performance-concurrency-cors" class="font-bold text-slate-900 dark:text-white block mb-1">4. Performance, Workers &amp; CORS</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-084" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-084 (Layout &amp; INP)</a>
            <a href="#q-js-085" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-085 (V8 Shapes)</a>
            <a href="#q-js-086" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-086 (Workers &amp; Transfer)</a>
            <a href="#q-js-087" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-087 (CORS 200 Fail)</a>
          </div>
        </div>
        <div>
          <a href="#security-basics" class="font-bold text-slate-900 dark:text-white block mb-1">5. Security Basics</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-088" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-088 (XSS)</a>
            <a href="#q-js-089" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-089 (Prototype Pollution)</a>
            <a href="#q-js-090" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-090 (Storage vs Cookies)</a>
            <a href="#q-js-091" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-091 (ReDoS)</a>
            <a href="#q-js-092" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-092 (Redirects &amp; CSPRNG)</a>
          </div>
        </div>
        <div>
          <a href="#debugging-scenarios" class="font-bold text-slate-900 dark:text-white block mb-1">6. Real-World Debugging Scenarios</a>
          <div class="flex flex-wrap gap-2">
            <a href="#q-js-093" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-093 (Race Condition)</a>
            <a href="#q-js-094" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-094 (Stale Closure)</a>
            <a href="#q-js-095" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-095 (Shared Default)</a>
            <a href="#q-js-096" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-096 (Async try/catch)</a>
            <a href="#q-js-097" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-097 (Error JSON)</a>
            <a href="#q-js-098" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-098 (500 API Pool)</a>
            <a href="#q-js-099" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-099 (5k List Delegation)</a>
            <a href="#q-js-100" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs">JS-100 (50MB Loop Stall)</a>
          </div>
        </div>
      </div>
    </details>

    <!-- Desktop Quick Jump Index -->
    <nav aria-label="Question jump links by topic" class="hidden lg:block bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div class="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Jump Index (JS-066 to JS-100)</div>
      <div class="grid grid-cols-2 xl:grid-cols-3 gap-4 text-xs">
        <div>
          <a href="#proxy-and-reflect" class="font-bold text-slate-900 dark:text-white hover:text-rose-600 block mb-1">1. Proxy &amp; Reflect</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-066" class="underline decoration-slate-300 hover:text-rose-600">066</a>
            <a href="#q-js-067" class="underline decoration-slate-300 hover:text-rose-600">067</a>
            <a href="#q-js-068" class="underline decoration-slate-300 hover:text-rose-600">068</a>
          </div>
        </div>
        <div>
          <a href="#weakmap-weakref-memory" class="font-bold text-slate-900 dark:text-white hover:text-rose-600 block mb-1">2. WeakMap &amp; Memory Leaks</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-069" class="underline decoration-slate-300 hover:text-rose-600">069</a>
            <a href="#q-js-070" class="underline decoration-slate-300 hover:text-rose-600">070</a>
            <a href="#q-js-071" class="underline decoration-slate-300 hover:text-rose-600">071</a>
            <a href="#q-js-072" class="underline decoration-slate-300 hover:text-rose-600">072</a>
            <a href="#q-js-073" class="underline decoration-slate-300 hover:text-rose-600">073</a>
            <a href="#q-js-074" class="underline decoration-slate-300 hover:text-rose-600">074</a>
          </div>
        </div>
        <div>
          <a href="#coding-implementations" class="font-bold text-slate-900 dark:text-white hover:text-rose-600 block mb-1">3. Implementations</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-075" class="underline decoration-slate-300 hover:text-rose-600">075</a>
            <a href="#q-js-076" class="underline decoration-slate-300 hover:text-rose-600">076</a>
            <a href="#q-js-077" class="underline decoration-slate-300 hover:text-rose-600">077</a>
            <a href="#q-js-078" class="underline decoration-slate-300 hover:text-rose-600">078</a>
            <a href="#q-js-079" class="underline decoration-slate-300 hover:text-rose-600">079</a>
            <a href="#q-js-080" class="underline decoration-slate-300 hover:text-rose-600">080</a>
            <a href="#q-js-081" class="underline decoration-slate-300 hover:text-rose-600">081</a>
            <a href="#q-js-082" class="underline decoration-slate-300 hover:text-rose-600">082</a>
            <a href="#q-js-083" class="underline decoration-slate-300 hover:text-rose-600">083</a>
          </div>
        </div>
        <div>
          <a href="#performance-concurrency-cors" class="font-bold text-slate-900 dark:text-white hover:text-rose-600 block mb-1">4. Performance &amp; CORS</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-084" class="underline decoration-slate-300 hover:text-rose-600">084</a>
            <a href="#q-js-085" class="underline decoration-slate-300 hover:text-rose-600">085</a>
            <a href="#q-js-086" class="underline decoration-slate-300 hover:text-rose-600">086</a>
            <a href="#q-js-087" class="underline decoration-slate-300 hover:text-rose-600">087</a>
          </div>
        </div>
        <div>
          <a href="#security-basics" class="font-bold text-slate-900 dark:text-white hover:text-rose-600 block mb-1">5. Security</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-088" class="underline decoration-slate-300 hover:text-rose-600">088</a>
            <a href="#q-js-089" class="underline decoration-slate-300 hover:text-rose-600">089</a>
            <a href="#q-js-090" class="underline decoration-slate-300 hover:text-rose-600">090</a>
            <a href="#q-js-091" class="underline decoration-slate-300 hover:text-rose-600">091</a>
            <a href="#q-js-092" class="underline decoration-slate-300 hover:text-rose-600">092</a>
          </div>
        </div>
        <div>
          <a href="#debugging-scenarios" class="font-bold text-slate-900 dark:text-white hover:text-rose-600 block mb-1">6. Debugging Scenarios</a>
          <div class="flex flex-wrap gap-1.5">
            <a href="#q-js-093" class="underline decoration-slate-300 hover:text-rose-600">093</a>
            <a href="#q-js-094" class="underline decoration-slate-300 hover:text-rose-600">094</a>
            <a href="#q-js-095" class="underline decoration-slate-300 hover:text-rose-600">095</a>
            <a href="#q-js-096" class="underline decoration-slate-300 hover:text-rose-600">096</a>
            <a href="#q-js-097" class="underline decoration-slate-300 hover:text-rose-600">097</a>
            <a href="#q-js-098" class="underline decoration-slate-300 hover:text-rose-600">098</a>
            <a href="#q-js-099" class="underline decoration-slate-300 hover:text-rose-600">099</a>
            <a href="#q-js-100" class="underline decoration-slate-300 hover:text-rose-600">100</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- ========================================================= -->
    <!-- TOPIC 1: PROXY & REFLECT                                  -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="proxy-and-reflect" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        1. Proxy &amp; Reflect (JS-066–JS-068)
      </h2>

      <!-- JS-066 -->
      <article id="q-js-066" data-question-id="JS-066" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">proxy-reflect</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-066: How do <code>Proxy</code> and <code>Reflect</code> work together, and why must handlers forward via <code>Reflect.get(target, prop, receiver)</code> instead of <code>target[prop]</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>Proxy</code> intercepts fundamental internal object operations (<code>[[Get]]</code>, <code>[[Set]]</code>, <code>[[HasProperty]]</code>) via trap functions, while <code>Reflect</code> exposes the exact corresponding default internal behavior as functions returning clean booleans where appropriate. Forwarding inside a <code>get</code> trap via <code>Reflect.get(target, prop, receiver)</code> passes the proxy as <code>this</code> into any getter on <code>target</code>; writing <code>target[prop]</code> executes getters with <code>this === target</code>, silently bypassing dependency tracking for secondary properties like <code>this.otherProp</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The same <code>receiver</code> bug strikes prototypes and reactive state libraries (such as Vue 3 reactivity): if object <code>child</code> inherits from proxied object <code>parent</code> and accesses a getter on <code>parent</code>, passing <code>receiver</code> preserves <code>this === child</code> while walking the prototype chain cleanly (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-013" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-013</a>). Similarly, <code>Reflect.set(target, prop, value, receiver)</code> returns a strict boolean indicating whether writing succeeded (without throwing on sloppy writes and respecting non-writable invariants), which matches the contract expected by the <code>set</code> trap.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const account = {
  _first: 'Ada',
  _last: 'Lovelace',
  get fullName() {
    return \`\${this._first} \${this._last}\`;
  },
};

function trackReads(obj, mode) {
  const reads = [];
  const proxy = new Proxy(obj, {
    get(target, prop, receiver) {
      reads.push(String(prop));
      return mode === 'reflect' ? Reflect.get(target, prop, receiver) : target[prop];
    },
  });
  return { proxy, reads };
}

const broken = trackReads(account, 'direct');
const working = trackReads(account, 'reflect');
broken.proxy.fullName;
working.proxy.fullName;

console.log('direct reads:', broken.reads.join(','));
console.log('reflect reads:', working.reads.join(','));

// Expected output:
// direct reads: fullName
// reflect reads: fullName,_first,_last</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Deep grasp of <code>[[Get]](P, Receiver)</code> dispatch, nested <code>this</code> tracking inside getters, and why <code>Reflect</code> traps share 1-to-1 parameter signatures and boolean return contracts.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>return target[prop]</code> inside a <code>get</code> trap assuming <code>Reflect.get</code> is merely cosmetic verbosity.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens inside a strict-mode caller if your <code>Proxy</code> <code>set</code> trap updates a property yet forgets <code>return true</code> (returning <code>undefined</code>)?
        </p>
      </article>

      <!-- JS-067 -->
      <article id="q-js-067" data-question-id="JS-067" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">proxy-reflect</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-067: Why does wrapping <code>Map</code>, <code>Set</code>, <code>Date</code>, or classes with <code>#private</code> fields in a naive <code>Proxy</code> throw <code>TypeError</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Built-ins like <code>Map</code>, <code>Set</code>, and <code>Date</code> store internal state in hidden engine slots (such as <code>[[MapData]]</code> and <code>[[DateValue]]</code>), and ES2022 class methods read <code>#private</code> slots (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-016" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-016</a>) strictly on the exact object reference matching <code>this</code>. Because a <code>Proxy</code> is a distinct exotic object without its target's internal slots, calling <code>proxy.get('k')</code> invokes <code>Map.prototype.get</code> with <code>this === proxy</code>, failing the slot brand check and throwing <code>TypeError</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Fix this in the <code>get</code> trap whenever forwarding a function property on slot-bearing targets: bind the returned method back to the underlying <code>target</code> (<code>value.bind(target)</code>)—and remember to cache bound wrappers carefully or handle return chaining (<code>map.set(...)</code> returns <code>target</code> instead of <code>proxy</code> unless intercepted). Note also that accessor getters/setters reading <code>this.#secret</code> similarly fail unless bound or invoked against <code>target</code> when passing <code>Reflect.get(target, prop, target)</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const rawMap = new Map([['role', 'staff']]);

const brokenProxy = new Proxy(rawMap, {});
try {
  brokenProxy.get('role');
} catch (err) {
  console.log('naive proxy Map.get:', err.name);
}

const safeProxy = new Proxy(rawMap, {
  get(target, prop) {
    // Forward target as receiver so internal-slot getters (size) and methods see [[MapData]]
    const val = Reflect.get(target, prop, target);
    return typeof val === 'function' ? val.bind(target) : val;
  },
});

console.log('bound proxy Map.get:', safeProxy.get('role'));
console.log('bound proxy size:', safeProxy.size);

// Expected output:
// naive proxy Map.get: TypeError
// bound proxy Map.get: staff
// bound proxy size: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing both methods AND slot getters (<code>Map.prototype.size</code>) inspect <code>[[MapData]]</code> via <code>this</code>/<code>receiver</code>, so forwarding <code>target</code> as receiver is needed alongside <code>.bind(target)</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>new Proxy(new Map(), {})</code> works transparently as a zero-overhead pass-through wrapper.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why did calling <code>safeProxy.size</code> with <code>Reflect.get(target, prop, receiver)</code> throw <code>TypeError: Method get Map.prototype.size called on incompatible receiver</code>?
        </p>
      </article>

      <!-- JS-068 -->
      <article id="q-js-068" data-question-id="JS-068" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">proxy-reflect</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-068: Design a negative-index array wrapper with <code>Proxy</code>, and explain Proxy invariants on non-configurable or non-writable properties.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Wrapping an array in a <code>Proxy</code> lets integer-like negative keys (<code>arr[-1]</code>) map cleanly to <code>arr[target.length + index]</code> before delegating through <code>Reflect.get</code>. However, ECMAScript enforces strict <strong>Proxy invariants</strong> on every trap: if an underlying target property is both non-configurable and non-writable (such as a frozen property or array <code>length</code>), the <code>get</code> trap <em>must</em> return the exact target value—otherwise the engine throws <code>TypeError</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Why do Proxy invariants exist? Without them, callers relying on <code>Object.freeze()</code> or <code>configurable: false</code> security guarantees could be tricked by a spoofed Proxy trap lying about descriptors, keys (<code>ownKeys</code> must include every own non-configurable key), or prototype identity (<code>Object.isExtensible</code>). Note that ES2022 also introduced native <code>Array.prototype.at(-1)</code> for simple negative indexing without Proxy overhead.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function withNegativeIndex(arr) {
  return new Proxy(arr, {
    get(target, prop, receiver) {
      if (typeof prop === 'string' &amp;&amp; /^-\\d+$/.test(prop)) {
        const idx = target.length + Number(prop);
        return idx &gt;= 0 ? target[idx] : undefined;
      }
      return Reflect.get(target, prop, receiver);
    },
  });
}

const list = withNegativeIndex(['a', 'b', 'c']);
console.log('last:', list[-1], '| first:', list[-3]);

const frozen = Object.freeze({ version: 1 });
const violating = new Proxy(frozen, {
  get() {
    return 999; // violates invariant for non-configurable, non-writable property!
  },
});

try {
  violating.version;
} catch (err) {
  console.log('invariant check:', err.name);
}

// Expected output:
// last: c | first: a
// invariant check: TypeError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Practical trap design (<code>get</code> numeric index conversion) and understanding ECMAScript's invariant checks across frozen / non-configurable descriptors.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming a <code>Proxy</code> can intercept a frozen property and return any spoofed value or hide non-configurable keys from <code>ownKeys</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When do you use <code>Proxy.revocable(target, handler)</code> instead of <code>new Proxy(target, handler)</code>?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 2: WEAKMAP, WEAKSET, WEAKREF & MEMORY LEAKS         -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="weakmap-weakref-memory" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        2. WeakMap, WeakSet, WeakRef &amp; Memory Leaks (JS-069–JS-074)
      </h2>

      <!-- JS-069 -->
      <article id="q-js-069" data-question-id="JS-069" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">weakmap-weakref</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-069: How do <code>WeakMap</code> and <code>WeakSet</code> differ from <code>Map</code> and <code>Set</code> regarding garbage collection, key rules, and non-iterability?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>WeakMap</code> keys and <code>WeakSet</code> values must be objects (or unregistered Symbols since ES2023), never strings or numbers—and those references are held <em>weakly</em> so they never prevent garbage collection once all strong references disappear. Neither structure exposes <code>.size</code>, <code>.keys()</code>, or <code>.forEach()</code> because exposing entry counts or keys would leak non-deterministic GC timing into program logic.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Important nuance on ephemeron semantics: inside a <code>WeakMap</code>, the <em>value</em> is still kept alive as long as the key is reachable—meaning if your mapped value itself holds a strong reference back to the key object, standard GC still collects cycles cleanly when no external reference remains, yet storing large caches indexed by global singleton objects defeats weak eviction! Use <code>WeakMap</code> for per-DOM-node or per-request private metadata and memoized object computations without leaking removed nodes.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const meta = new WeakMap();
const visited = new WeakSet();

let sessionObj = { userId: 42 };
meta.set(sessionObj, { requestCount: 1 });
visited.add(sessionObj);

// Non-registered Symbol() allowed in ES2023+, registered Symbol.for() rejected
const localSym = Symbol('ephemeral');
meta.set(localSym, 'ok');

let stringKeyErr = 'none';
try {
  meta.set('plain-string', 1);
} catch (err) {
  stringKeyErr = err.name;
}

console.log('has meta:', meta.has(sessionObj), '| visited:', visited.has(sessionObj));
console.log('size prop:', meta.size, '| string key:', stringKeyErr, '| localSym:', meta.get(localSym));

// Expected output:
// has meta: true | visited: true
// size prop: undefined | string key: TypeError | localSym: ok</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Non-preventing GC semantics, why <code>.keys()</code>/<code>.size</code> intentionally do not exist, valid key constraints (objects + unregistered Symbols), and per-instance metadata use cases.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying <code>WeakMap</code> accepts string IDs as keys or expecting <code>.clear()</code> and <code>.size</code> on <code>WeakMap</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Core <code>WeakMap</code>/<code>WeakSet</code> are universal (ES2015); unregistered <code>Symbol()</code> keys (ES2023) require Chrome 109+, Edge 109+, Firefox 146+, modern V8/Node (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Why are globally registered symbols (<code>Symbol.for('k')</code>) disallowed as <code>WeakMap</code> keys even though <code>Symbol('k')</code> works?
        </p>
      </article>

      <!-- JS-070 -->
      <article id="q-js-070" data-question-id="JS-070" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">weakmap-weakref</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-070: Explain <code>WeakRef</code> and <code>FinalizationRegistry</code>, why critical cleanup must avoid them, and a valid cache pattern.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>WeakRef(target)</code> holds a weak reference whose <code>.deref()</code> returns either the live object or <code>undefined</code> once collected, while <code>FinalizationRegistry</code> registers an optional post-GC callback to clean up associated metadata (such as removing stale keys from an image-bytes cache). Because ECMAScript guarantees neither <em>when</em> nor <em>whether</em> GC or finalizer callbacks ever run (especially before process exit), never rely on <code>FinalizationRegistry</code> to close files, sockets, or DB transactions—use <code>try/finally</code> or <code>using</code> (<a href="/blogs/js-explicit-resource-management" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Explicit Resource Management</a>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice one vital ECMAScript guarantee for <code>WeakRef.prototype.deref()</code>: whenever <code>ref.deref()</code> returns an object inside the current synchronous turn, the engine pins that object alive <em>at least until the current synchronous turn completes</em>—preventing mid-function vanishing between two calls inside the same function! Always guard for <code>undefined</code> immediately after calling <code>.deref()</code> in a fresh turn.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function createWeakCache(loader) {
  const cache = new Map(); // string key -&gt; WeakRef(heavyObject)
  const registry = new FinalizationRegistry((key) =&gt; {
    const current = cache.get(key);
    // Guard against race: delete only if entry still points to collected ref
    if (current &amp;&amp; current.deref() === undefined) {
      cache.delete(key);
    }
  });

  return function getOrLoad(key) {
    const existing = cache.get(key)?.deref();
    if (existing) return existing;
    const fresh = loader(key);
    cache.set(key, new WeakRef(fresh));
    registry.register(fresh, key);
    return fresh;
  };
}

let loads = 0;
const getAsset = createWeakCache((k) =&gt; ({ key: k, seq: ++loads }));
const a = getAsset('hero');
const b = getAsset('hero'); // same synchronous turn -&gt; guaranteed pinned hit!
console.log('same instance:', a === b, '| loads:', loads);

// Expected output:
// same instance: true | loads: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Turn-level pinning semantics of <code>deref()</code>, race protection inside <code>FinalizationRegistry</code> callbacks, and why deterministic disposal uses <code>try/finally</code> rather than finalizers.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Using <code>FinalizationRegistry</code> to close database connections or flush temporary files, or calling <code>cache.delete(key)</code> unconditionally in the finalizer callback without checking if <code>key</code> was already replaced!
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> ES2021 <code>WeakRef</code> &amp; <code>FinalizationRegistry</code> — Node &gt;= 14.6.0; Chrome 84+, Edge 84+, Firefox 79+, Safari 14.1+ (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Why must the cleanup callback in <code>createWeakCache</code> re-check <code>cache.get(key)?.deref() === undefined</code> before deleting <code>key</code>?
        </p>
      </article>

      <!-- JS-071 -->
      <article id="q-js-071" data-question-id="JS-071" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">memory-leaks</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-071: Name the four most common JavaScript memory leaks in SPAs and Node.js services, and how to confirm them in Heap Snapshots.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> The four recurring leak culprits are (1) forgotten timers/event listeners (<code>setInterval</code>, <code>window.addEventListener</code>, WebSocket/PubSub handlers), (2) <strong>detached DOM trees</strong> still referenced by JS caches or closures after component unmount, (3) unbounded module-level caches/<code>Map</code>s without capacity limits, and (4) closures accidentally capturing huge intermediate buffers. Confirm them via Chromium's three-snapshot comparison method: snapshot baseline, repeat the open/close flow several times, take snapshots, and filter <em>Objects allocated between Snapshot 1 and 2</em> plus search for <code>Detached</code> DOM nodes and inspect the <strong>Retainers</strong> path.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In Node.js services, trigger the exact same heap comparison workflow over Chrome DevTools via <code>node --inspect</code> or write programmatic snapshots with <code>v8.writeHeapSnapshot()</code> under staged load tests before reading the <em>Retainers</em> tree up to GC roots (typically an ever-growing module-level array, unresolved Promise chain, or leaked <code>EventEmitter</code> listener list).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Structured diagnosis (Detached DOM filter, Allocation Timeline, 3-snapshot delta comparison, tracing Retainers up to GC roots) rather than guessing blindly.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Saying "all closures leak memory" or recommending forcing garbage collection in production instead of finding retaining references.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Workflow targets <strong>Chromium-only / Chrome DevTools</strong> Memory Panel ("Detached" filter, Allocation Sampling &amp; Retainers tree; Node <code>--inspect</code> connects directly to Chrome DevTools; Firefox/Safari use different profiler views).<br/>
          <strong>Follow-up they may ask:</strong> When tracing a leaked <code>Detached HTMLDivElement</code> in Retainers, why does a tiny inline <code>onclick</code> closure on a child node hold the entire detached tree alive?
        </p>
      </article>

      <!-- JS-072 -->
      <article id="q-js-072" data-question-id="JS-072" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">memory-leaks</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-072: Why can two sibling closures inside the same outer function retain a huge buffer even when only one closure references it?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> In engines such as <strong>V8</strong>, multiple closures defined within the same outer function scope often share a single allocated lexical <code>Context</code> object rather than creating separate scope copies per inner function. Consequently, if <code>helperA</code> keeps running (holding a pointer to that shared Context) while <code>unusedHandlerB</code> closed over a huge 50MB buffer in that same outer scope, the shared Context retains the 50MB buffer even if <code>unusedHandlerB</code> itself is no longer referenced!
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Note this is an <strong>engine-specific implementation detail (V8)</strong>, not an ECMAScript requirement (SpiderMonkey and JavaScriptCore can optimize closure slots differently). Fix the retention hazard defensively in long-lived handlers by nulling temporary buffers once processed (<code>hugeBuffer = null</code>), keeping large temporary inputs inside a separate helper function scope, or returning only minimal primitive projections into the returned closure.
        </p>
        <pre data-node-flags="--expose-gc" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Run with: node --expose-gc
let activeHeartbeat = null;
let bufferRef = null;

function mountLeakyStep() {
  const hugePayload = new Uint8Array(50 * 1024 * 1024);
  bufferRef = new WeakRef(hugePayload);
  const previous = activeHeartbeat;

  // unusedCleanup captures hugePayload AND previous via V8's shared Context:
  function unusedCleanup() {
    if (previous) hugePayload[0] = 1;
  }

  // logTick never touches hugePayload, yet in V8 it shares the same Context object as unusedCleanup, so the buffer stays reachable.
  activeHeartbeat = function logTick() { return previous ? 1 : 0; };
}

mountLeakyStep();
global.gc();
await new Promise((r) => setTimeout(r, 10));
global.gc();
console.log('buffer retained:', Boolean(bufferRef.deref()));

// Expected output:
// buffer retained: true</code></pre>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>Fix:</strong> Isolate <code>hugePayload</code> inside a separate helper function scope (or set <code>hugePayload = null</code> before returning) so it never enters the shared <code>Context</code> held by <code>logTick</code>. Keep in mind this shared-<code>Context</code> retention is V8 behaviour, not required by ECMAScript.
        </p>
        <pre data-node-flags="--expose-gc" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Run with: node --expose-gc
let activeHeartbeat = null;
let bufferRef = null;

function processStepPayload(previous) {
  const hugePayload = new Uint8Array(50 * 1024 * 1024);
  bufferRef = new WeakRef(hugePayload);
  if (previous) hugePayload[0] = 1;
}

function mountFixedStep() {
  const previous = activeHeartbeat;
  processStepPayload(previous);

  // hugePayload is scoped to processStepPayload, so logTick cannot retain it:
  activeHeartbeat = function logTick() { return previous ? 1 : 0; };
}

mountFixedStep();
global.gc();
await new Promise((r) => setTimeout(r, 10));
global.gc();
console.log('buffer retained:', Boolean(bufferRef.deref()));

// Expected output:
// buffer retained: false</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing why recursive closures/intervals replacing <code>previous</code> handlers in V8 can build a retained linked chain of Contexts unless broken explicitly.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming every inner function only ever retains the exact variable identifiers listed inside its own braces.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Engine-specific behavior — describes <strong>V8</strong> shared Context allocation in Chromium and Node.js; other engines may optimize closure capture per function differently.<br/>
          <strong>Follow-up they may ask:</strong> How does placing direct <code>eval(...)</code> anywhere inside a function worsen closure retention?
        </p>
      </article>

      <!-- JS-073 -->
      <article id="q-js-073" data-question-id="JS-073" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">memory-leaks</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-073: Fix a widget or <code>EventTarget</code> class that leaks listeners across mount/unmount cycles using <code>AbortController</code> or <code>WeakMap</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Registering <code>target.addEventListener('click', this.onClick.bind(this))</code> creates an unrecoverable anonymous wrapper every time, so calling <code>removeEventListener('click', this.onClick.bind(this))</code> later fails silently because the bound reference differs. Fix this cleanly by creating one <code>AbortController</code> per mount lifecycle, passing <code>{ signal: this.#ac.signal }</code> to every <code>addEventListener</code> call, and running <code>this.#ac.abort()</code> on unmount to unregister all listeners in one call.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Pairing <code>addEventListener(..., { signal })</code> with storing per-instance private metadata in a <code>WeakMap</code> prevents both forgotten global listeners and stale element references across repeated UI mounts. Remember to allocate a fresh <code>AbortController</code> if the widget is mounted a second time cleanly after <code>destroy()</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">class SafeWidget {
  #controller = null;
  constructor(bus) {
    this.bus = bus;
    this.hits = 0;
  }
  mount() {
    this.#controller = new AbortController();
    const { signal } = this.#controller;
    this.bus.addEventListener('ping', () =&gt; {
      this.hits += 1;
    }, { signal });
    this.bus.addEventListener('sync', () =&gt; {
      this.hits += 10;
    }, { signal });
  }
  unmount() {
    this.#controller?.abort(); // removes BOTH listeners at once, even arrow wrappers!
  }
}

const bus = new EventTarget();
const widget = new SafeWidget(bus);
widget.mount();
bus.dispatchEvent(new Event('ping'));
widget.unmount();
bus.dispatchEvent(new Event('ping'));
bus.dispatchEvent(new Event('sync'));

console.log('hits after unmount:', widget.hits);

// Expected output:
// hits after unmount: 1</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Spotting the <code>.bind(this)</code> mismatch in <code>removeEventListener</code> and using <code>{ signal }</code> on <code>EventTarget</code> for guaranteed multi-listener teardown.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Calling <code>removeEventListener('click', this.handler.bind(this))</code> or registering <code>{ once: true }</code> thinking that frees listeners that never fired before unmount.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>addEventListener(..., { signal })</code> — Chrome 90+, Edge 90+, Firefox 86+, Safari 16.0+; Node.js <code>EventTarget</code> &gt;= 15.0.0 (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> For Node's older <code>events.EventEmitter</code> (which lacks DOM <code>addEventListener</code>), what modern helper in <code>node:events</code> provides equivalent abort-based cleanup?
        </p>
      </article>

      <!-- JS-074 -->
      <article id="q-js-074" data-question-id="JS-074" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">memory-leaks</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-074: Implement an <code>O(1)</code> bounded LRU cache using JavaScript <code>Map</code> so long-running caches cannot leak unbounded memory.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Because JavaScript <code>Map</code> strictly preserves key insertion order in <code>O(1)</code> average hash operations, calling <code>map.delete(key)</code> followed by <code>map.set(key, value)</code> moves an accessed or updated key cleanly to the most-recent tail, while <code>map.keys().next().value</code> identifies the oldest least-recently-used head key in <code>O(1)</code> whenever size reaches capacity.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Unlike naive arrays tracked with <code>indexOf()</code> + <code>splice()</code> (<code>O(n)</code> per read), <code>Map</code> keeps reads, writes, and evictions constant-time with minimal code. Always check <code>if (!this.#cache.has(key))</code> instead of truthiness (<code>if (!val)</code>) so valid falsy cache hits such as <code>0</code>, <code>false</code>, or <code>null</code> are never treated as cache misses.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">class LRUCache {
  #cap;
  #map = new Map();

  constructor(capacity = 2) {
    if (capacity &lt;= 0) throw new RangeError('Capacity must be positive');
    this.#cap = capacity;
  }

  get(key) {
    if (!this.#map.has(key)) return undefined;
    const val = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, val); // promote to MRU tail
    return val;
  }

  set(key, value) {
    if (this.#map.has(key)) {
      this.#map.delete(key);
    } else if (this.#map.size &gt;= this.#cap) {
      const oldestKey = this.#map.keys().next().value;
      this.#map.delete(oldestKey);
    }
    this.#map.set(key, value);
  }

  keysInOrder() {
    return [...this.#map.keys()];
  }
}

const lru = new LRUCache(2);
lru.set('a', 0); // falsy value 0 must still hit!
lru.set('b', 2);
const hit = lru.get('a'); // promotes 'a', so 'b' becomes LRU
lru.set('c', 3); // evicts 'b'

console.log('hit a:', hit, '| get b:', lru.get('b'), '| keys:', lru.keysInOrder().join(','));

// Expected output:
// hit a: 0 | get b: undefined | keys: a,c</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Leveraging <code>Map</code> insertion ordering cleanly, <code>.has()</code> checks instead of truthy value checks, and <code>map.keys().next().value</code> eviction in <code>O(1)</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Maintaining a separate key history array with <code>.indexOf()</code> + <code>.splice()</code> (<code>O(n)</code>) or returning misses on cached <code>0</code> / <code>""</code> values.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens if cached objects hold huge payloads and capacity is set to 1,000 items—how would you bound memory by byte budget or TTL instead of entry count alone?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 3: CODING IMPLEMENTATIONS                           -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="coding-implementations" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        3. Coding Implementations: Debounce, Throttle, Curry, Memoize &amp; More (JS-075–JS-083)
      </h2>

      <!-- JS-075 -->
      <article id="q-js-075" data-question-id="JS-075" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation-patterns</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-075: Implement <code>debounce(fn, delay, { leading, trailing })</code> with preserved <code>this</code>/args and <code>.cancel()</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>debounce</code> delays execution until <code>delay</code> milliseconds elapse without another call, resetting its timer on every call and forwarding <code>this</code> and latest arguments via <code>fn.apply(lastThis, lastArgs)</code>. Supporting <code>{ leading: true }</code> fires immediately when no timer is active, suppresses double-firing on trailing cooldown if no additional calls occurred during the window, and exposes <code>.cancel()</code> to tear down pending timers on unmount cleanly.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why using a regular <code>function debounced(...args)</code> instead of an arrow function matters: if a debounced helper is attached as an object method (<code>input.onInput = debounce(fn, 200)</code>), capturing <code>const ctx = this</code> ensures <code>fn</code> receives the method receiver cleanly (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-009" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-009</a>). Below we test both trailing-edge coalescing and <code>.cancel()</code> deterministically via <code>node:test</code> <code>mock.timers</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import { mock } from 'node:test';

function debounce(fn, delay, { leading = false, trailing = true } = {}) {
  let timerId = null;
  let pendingTrailing = false;
  let lastThis = null;
  let lastArgs = null;

  function debounced(...args) {
    lastThis = this;
    lastArgs = args;
    const callNow = leading &amp;&amp; timerId === null;
    if (timerId !== null) clearTimeout(timerId);

    pendingTrailing = !callNow;
    timerId = setTimeout(() =&gt; {
      timerId = null;
      if (trailing &amp;&amp; pendingTrailing) {
        pendingTrailing = false;
        fn.apply(lastThis, lastArgs);
      }
    }, delay);

    if (callNow) fn.apply(lastThis, lastArgs);
  }

  debounced.cancel = () =&gt; {
    if (timerId !== null) clearTimeout(timerId);
    timerId = null;
    pendingTrailing = false;
  };

  return debounced;
}

mock.timers.enable({ apis: ['setTimeout'] });
try {
  const log = [];
  const obj = {
    prefix: 'q',
    run: debounce(function (v) { log.push(\`\${this.prefix}:\${v}\`); }, 100, { leading: true, trailing: true }),
  };

  obj.run('a'); // fires leading immediately -> q:a
  obj.run('ab'); // schedules trailing
  mock.timers.tick(100); // fires trailing -> q:ab
  obj.run('b'); // fires leading -> q:b
  obj.run('cancelled-trailing'); // queued trailing
  obj.run.cancel(); // cancels pending trailing timer cleanly
  mock.timers.tick(200);
  console.log('calls:', log.join(','));
} finally {
  mock.timers.reset();
}

// Expected output:
// calls: q:a,q:ab,q:b</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Preserving dynamic <code>this</code>, suppressing duplicate single-call trailing runs when <code>leading: true</code>, resetting pending timers, and exposing <code>.cancel()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Using an arrow wrapper <code>(...args) =&gt; ...</code> that breaks method <code>this</code>, or calling <code>fn</code> twice on a single burst when <code>leading: true, trailing: true</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When testing a trailing-only search box, how would you verify <code>.cancel()</code> prevents the callback after unmount? (Answer: call <code>run('x'); run.cancel(); tick(100);</code> with <code>leading: false</code>—<code>log</code> remains empty.)
        </p>
      </article>

      <!-- JS-076 -->
      <article id="q-js-076" data-question-id="JS-076" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation-patterns</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-076: Implement <code>throttle(fn, wait)</code> with a trailing-call guarantee for the final arguments after a burst.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Unlike <code>debounce</code> (which waits for silence), <code>throttle</code> guarantees at most one invocation per <code>wait</code> interval during continuous scroll or resize activity. A naive timestamp guard (<code>if (now - last &gt;= wait)</code>) drops the very last burst event arriving inside the cooldown window; adding a trailing timer ensures the final scroll coordinate is delivered once the cooldown expires.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Track two simple pieces of state: <code>inCooldown</code> (or remaining wait derived from an interval timer) and <code>queuedArgs</code> / <code>queuedThis</code>. Notice below how driving <code>throttle</code> via <code>setTimeout</code> cooldowns lets us test burst events deterministically using <code>mock.timers</code> without relying on flaky wall-clock <code>Date.now()</code> comparisons!
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import { mock } from 'node:test';

function throttle(fn, wait) {
  let cooldownTimer = null;
  let queued = null;

  function startCooldown() {
    cooldownTimer = setTimeout(() =&gt; {
      cooldownTimer = null;
      if (queued) {
        const { ctx, args } = queued;
        queued = null;
        fn.apply(ctx, args);
        startCooldown(); // keep pacing after trailing flush
      }
    }, wait);
  }

  return function throttled(...args) {
    if (cooldownTimer === null) {
      fn.apply(this, args);
      startCooldown();
    } else {
      queued = { ctx: this, args };
    }
  };
}

mock.timers.enable({ apis: ['setTimeout'] });
try {
  const seen = [];
  const onScroll = throttle((y) =&gt; seen.push(y), 100);

  onScroll(10); // immediate leading invoke
  mock.timers.tick(30);
  onScroll(25); // queued
  mock.timers.tick(30);
  onScroll(50); // overwrites queued with latest arg 50
  mock.timers.tick(40); // hits 100ms -&gt; flushes trailing 50
  console.log('throttled:', seen.join(','));
} finally {
  mock.timers.reset();
}

// Expected output:
// throttled: 10,50</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing when throttle fits (scroll progress/rate-limiting) vs debounce (search-as-you-type), and never dropping the final event of a burst.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing a leading-only timestamp check <code>if (Date.now() - prev &gt;= wait)</code> that silently loses the user's final scroll stop position.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When throttled bursts end cleanly with no trailing args queued, why does calling <code>cooldownTimer.unref?.()</code> (or exposing <code>.cancel()</code>) matter in CLI tools and tests?
        </p>
      </article>

      <!-- JS-077 -->
      <article id="q-js-077" data-question-id="JS-077" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation-patterns</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-077: Implement <code>curry(fn)</code> supporting arbitrary argument grouping until <code>fn.length</code> is met, and explain default/rest parameter pitfalls.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>curry(fn)</code> collects arguments across chained calls: once <code>args.length &gt;= fn.length</code>, it invokes <code>fn.apply(this, args)</code>; otherwise it returns a new function merging prior arguments with incoming ones. However, <code>Function.prototype.length</code> stops counting before the first parameter with a default value (<code>function(a, b = 1, c)</code> has <code>length === 1</code>) and excludes rest parameters (<code>...rest</code>), so passing explicit arity (<code>curry(fn, arity = fn.length)</code>) prevents premature invocation on variadic or defaulted functions.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice also preserving <code>this</code> across partial invocations (<code>fn.apply(this, args)</code> and forwarding <code>this</code> inside the partial wrapper): if a curried helper is attached to an object namespace, keeping dynamic <code>this</code> avoids breaking method contexts.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function curry(fn, arity = fn.length) {
  return function curried(...args) {
    if (args.length &gt;= arity) {
      return fn.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

const sum3 = (a, b, c) =&gt; a + b + c;
const cSum = curry(sum3);
const withDefault = (a, b = 10, c = 20) =&gt; a + b + c;

console.log('grouped:', cSum(1)(2, 3), cSum(1)(2)(3), cSum(1, 2, 3));
console.log('fn.length with defaults:', withDefault.length, '| forced arity:', curry(withDefault, 3)(1)(2)(3));

// Expected output:
// grouped: 6 6 6
// fn.length with defaults: 1 | forced arity: 6</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Recursive partial accumulation against <code>arity</code>, supporting both <code>f(1)(2, 3)</code> and <code>f(1)(2)(3)</code>, and knowing ECMAScript's <code>fn.length</code> edge cases.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>fn.length</code> always equals the total number of declared parameters (forgetting rest params and defaults stop counting).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How does currying differ strictly from partial application (<code>fn.bind(null, arg1)</code>) in functional programming?
        </p>
      </article>

      <!-- JS-078 -->
      <article id="q-js-078" data-question-id="JS-078" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation-patterns</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-078: Implement <code>memoize(fn)</code> for multi-argument primitive and object inputs without <code>args.join()</code> or <code>JSON.stringify</code> collision bugs.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Serializing arguments via <code>args.join(',')</code> collides on <code>[1, '2']</code> vs <code>['1,2']</code>, while <code>JSON.stringify(args)</code> collapses functions/<code>undefined</code>, treats cycles with <code>TypeError</code>, and turns distinct objects with matching shapes into false cache hits. Instead, use a nested <strong>trie of Maps / WeakMaps</strong> indexed by argument reference/primitive value directly (<code>Map</code> for primitives, <code>WeakMap</code> for objects/Symbols), distinguishing <code>'2'</code> from <code>2</code> with zero serialization overhead!
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also store the final computed value under a dedicated internal <code>RESULT_SYMBOL</code> slot on the terminal trie node rather than directly on the node value—so caching a zero-argument call <code>fn()</code> and a one-argument call <code>fn(obj)</code> never collide at the same node, and valid falsy results like <code>undefined</code> or <code>0</code> remain cached accurately via <code>node.has(RESULT)</code>. In production caches accepting unbounded user strings, pair with an LRU bound (<a href="#q-js-074" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-074</a>) and avoid caching rejected Promises permanently.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function memoize(fn) {
  const RESULT = Symbol('result');
  const root = { primitives: new Map(), objects: new WeakMap() };
  const makeNode = () =&gt; ({ primitives: new Map(), objects: new WeakMap() });

  return function (...args) {
    let node = root;
    for (const arg of args) {
      const isWeak = (typeof arg === 'object' &amp;&amp; arg !== null) || typeof arg === 'function';
      const store = isWeak ? node.objects : node.primitives;
      if (!store.has(arg)) store.set(arg, makeNode());
      node = store.get(arg);
    }
    if (node.primitives.has(RESULT)) return node.primitives.get(RESULT);
    const val = fn.apply(this, args);
    node.primitives.set(RESULT, val);
    return val;
  };
}

let calls = 0;
const formatPair = memoize((a, b) =&gt; {
  calls += 1;
  return \`\${typeof a}:\${a}|\${typeof b}:\${b?.id ?? b}\`;
});

const objA = { id: 1 };
const objB = { id: 1 };
console.log(formatPair(1, '2'), formatPair('1', 2)); // distinct types -&gt; NO collision!
console.log(formatPair(objA, 5), formatPair(objA, 5), formatPair(objB, 5)); // objA hits, objB misses
console.log('total compute calls:', calls);

// Expected output:
// number:1|string:2 string:1|number:2
// object:[object Object]|number:5 object:[object Object]|number:5 object:[object Object]|number:5
// total compute calls: 4</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Spotting serialization collisions (<code>join</code>/<code>JSON.stringify</code>), building a <code>Map</code> + <code>WeakMap</code> argument trie, and using a sentinel key (<code>Symbol</code>) for cached results.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Joining keys with <code>args.join('|')</code> (<code>[1, 'a|b']</code> collides with <code>[1, 'a', 'b']</code>) or checking <code>if (cache[key])</code> which misses falsy return values.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> If an async function is memoized and rejects on a transient network outage, what happens if you do not evict the rejected Promise from the cache?
        </p>
      </article>

      <!-- JS-079 -->
      <article id="q-js-079" data-question-id="JS-079" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation-patterns</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-079: Implement synchronous <code>compose</code> / <code>pipe</code> and an <code>asyncPipe(...fns)</code> supporting mixed sync and Promise steps.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>pipe(...fns)</code> applies functions left-to-right (<code>fns.reduce((v, fn) =&gt; fn(v), initial)</code>), matching top-to-bottom reading order, whereas <code>compose(...fns)</code> applies right-to-left (<code>reduceRight</code>), matching mathematical <code>f(g(x))</code>. For <code>asyncPipe(...fns)</code>, seed the reduction with <code>Promise.resolve(initial)</code> and chain <code>.then(fn)</code>—because <code>.then()</code> unwraps both synchronous return values and returned Promises seamlessly.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always test the zero-function edge case (<code>pipe()(x) === x</code>): seeding <code>reduce</code> with the initial argument returns the identity value cleanly without throwing! When supporting multiple initial arguments on the first step, extract <code>(...args) =&gt; fns.slice(1).reduce((v, fn) =&gt; fn(v), fns[0](...args))</code> cleanly (after handling <code>fns.length === 0</code>).
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const pipe = (...fns) =&gt; (x) =&gt; fns.reduce((acc, fn) =&gt; fn(acc), x);
const compose = (...fns) =&gt; (x) =&gt; fns.reduceRight((acc, fn) =&gt; fn(acc), x);
const asyncPipe = (...fns) =&gt; (x) =&gt;
  fns.reduce((chain, fn) =&gt; chain.then(fn), Promise.resolve(x));

const add1 = (n) =&gt; n + 1;
const dbl = (n) =&gt; n * 2;
const asyncAdd10 = async (n) =&gt; n + 10;

console.log('pipe(add1, dbl)(3):', pipe(add1, dbl)(3));
console.log('compose(add1, dbl)(3):', compose(add1, dbl)(3));
console.log('empty pipe(5):', pipe()(5));
console.log('asyncPipe(3):', await asyncPipe(add1, asyncAdd10, dbl)(3));

// Expected output:
// pipe(add1, dbl)(3): 8
// compose(add1, dbl)(3): 7
// empty pipe(5): 5
// asyncPipe(3): 28</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Correct direction (<code>reduce</code> vs <code>reduceRight</code>), empty list identity fallback, and Promise chaining in <code>asyncPipe</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Swapping <code>compose</code> and <code>pipe</code> evaluation order or throwing when <code>compose()</code> receives zero functions.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How would you cancel subsequent steps in <code>asyncPipe</code> cleanly if the caller passes an <code>AbortSignal</code>?
        </p>
      </article>

      <!-- JS-080 -->
      <article id="q-js-080" data-question-id="JS-080" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">structuredClone</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-080: Implement a cycle-safe <code>deepClone(value, seen = new WeakMap())</code> handling nested objects, arrays, <code>Date</code>, and <code>RegExp</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> To deep-clone arbitrary object graphs without blowing the call stack on circular references, look up <code>value</code> in a <code>WeakMap</code> before recursing, allocate the empty target shell (<code>Array</code>, plain/prototype-preserving object), <strong>store <code>seen.set(value, clone)</code> immediately before populating children</strong>, and handle built-ins such as <code>Date</code> and <code>RegExp</code> explicitly. For standard data cloning without custom prototype or Symbol copying needs, built-in <code>structuredClone()</code> replaces manual code (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-029" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-029</a>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Remember two subtle details interviewers probe on custom clones: (1) cloning a <code>RegExp</code> should preserve both <code>source</code>/<code>flags</code> and <code>lastIndex</code>, and (2) using <code>Reflect.ownKeys(value)</code> copies own enumerable Symbol keys cleanly in addition to string keys—avoiding <code>for...in</code>, which drags in inherited prototype keys.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) {
    const re = new RegExp(value.source, value.flags);
    re.lastIndex = value.lastIndex;
    return re;
  }

  const clone = Array.isArray(value)
    ? []
    : Object.create(Object.getPrototypeOf(value));
  seen.set(value, clone); // register BEFORE recursing to handle cycles!

  for (const key of Reflect.ownKeys(value)) {
    const desc = Object.getOwnPropertyDescriptor(value, key);
    if (desc &amp;&amp; desc.enumerable) {
      clone[key] = deepClone(value[key], seen);
    }
  }
  return clone;
}

const orig = { when: new Date('2026-06-01T00:00:00.000Z'), pattern: /ok/gi, nested: [1, 2] };
orig.self = orig;

const copy = deepClone(orig);
copy.nested.push(3);

console.log('cycle preserved:', copy.self === copy &amp;&amp; copy !== orig);
console.log('Date &amp; RegExp:', copy.when instanceof Date, copy.pattern.flags);
console.log('orig untouched:', orig.nested.join(','));

// Expected output:
// cycle preserved: true
// Date &amp; RegExp: true gi
// orig untouched: 1,2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Registering <code>seen.set(value, clone)</code> before recursion, handling built-ins (<code>Date</code>, <code>RegExp</code>), avoiding inherited keys, and knowing when native <code>structuredClone</code> suffices.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing a naive recursive clone without a <code>WeakMap</code> (infinite recursion <code>RangeError</code> on circular objects) or missing <code>Date</code> / <code>RegExp</code> constructors.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How would you extend <code>deepClone</code> above to also preserve <code>Map</code> and <code>Set</code> entries including circular keys or values?
        </p>
      </article>

      <!-- JS-081 -->
      <article id="q-js-081" data-question-id="JS-081" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation-patterns</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-081: Implement <code>once(fn)</code> that invokes <code>fn</code> at most once, preserves <code>this</code>, and handles exceptions deliberately.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> <code>once(fn)</code> tracks a boolean <code>called</code> flag via closure (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-003" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-003</a>): on the first invocation it computes <code>result = fn.apply(this, args)</code>, flips <code>called = true</code>, clears <code>fn = null</code> so captured resources can be garbage collected, and returns the cached <code>result</code> on every subsequent call. Clarify error policy upfront: mark <code>called = true</code> <em>after</em> <code>fn</code> succeeds if transient first-run errors should allow retrying, or <em>before</em> if one-shot side effects must never re-run.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Clearing <code>fn = null</code> after execution is a subtle pro detail: if a caller wraps a large initialization closure in <code>once(bigInit)</code>, keeping a reference to <code>fn</code> around forever retains everything inside <code>bigInit</code>'s closure scope needlessly even after returning a small primitive result.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (called) return result;
    result = fn.apply(this, args); // flip called AFTER success so thrown errors remain retryable
    called = true;
    fn = null;
    return result;
  };
}

let count = 0;
const init = once(function (label) {
  count += 1;
  if (label === 'fail') throw new Error('boot-err');
  return \`\${this.env}:\${label}\`;
});

const ctx = { env: 'prod' };
try {
  init.call(ctx, 'fail');
} catch {}

console.log('retry ok:', init.call(ctx, 'ready'));
console.log('cached replay:', init.call(ctx, 'other'), '| exec count:', count);

// Expected output:
// retry ok: prod:ready
// cached replay: prod:ready | exec count: 2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Returning the cached first result (not <code>undefined</code>), preserving <code>this</code>, releasing <code>fn = null</code>, and thinking explicitly about throw/retry semantics.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Returning <code>undefined</code> on the second call instead of the first return value, or dropping <code>this</code> context with an arrow wrapper.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How would you extend <code>once</code> for an <code>async</code> initializer so concurrent callers awaiting before settlement share the same in-flight Promise and clear it on rejection?
        </p>
      </article>

      <!-- JS-082 -->
      <article id="q-js-082" data-question-id="JS-082" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">implementation-patterns</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-082: Implement an <code>EventEmitter</code> (<code>on</code>, <code>once</code>, <code>off</code>, <code>emit</code>) without skipping adjacent listeners when <code>.once()</code> unsubscribes mid-emit.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> When iterating over a live listener array during <code>emit(event, ...args)</code>, any <code>.once</code> wrapper calling <code>off()</code> shifts subsequent indices down—causing a classic indexed loop <code>for (let i = 0; i &lt; list.length; i++)</code> to silently skip the adjacent handler! Snapshotting listeners via <code>[...listeners]</code> (or using a <code>Set</code>, or iterating a shallow copy) during <code>emit</code> guarantees every registered callback at emit time runs reliably—and tracking a property on the <code>once</code> wrapper lets <code>emitter.off(event, originalFn)</code> unsubscribe even before firing.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice also storing <code>wrapper.origin = fn</code> so <code>off('save', fn)</code> removes a listener registered with <code>once('save', fn)</code> cleanly without exposing the internal wrapper reference to callers!
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">class MiniEmitter {
  #events = new Map();

  on(event, fn) {
    if (!this.#events.has(event)) this.#events.set(event, []);
    this.#events.get(event).push(fn);
    return () =&gt; this.off(event, fn);
  }

  once(event, fn) {
    const wrapper = (...args) =&gt; {
      this.off(event, wrapper);
      fn(...args);
    };
    wrapper.origin = fn;
    return this.on(event, wrapper);
  }

  off(event, fn) {
    const list = this.#events.get(event);
    if (!list) return;
    this.#events.set(
      event,
      list.filter((entry) =&gt; entry !== fn &amp;&amp; entry.origin !== fn)
    );
  }

  emit(event, ...args) {
    const list = this.#events.get(event);
    if (!list) return;
    for (const handler of [...list]) handler(...args); // snapshot prevents skip bug!
  }
}

const bus = new MiniEmitter();
const log = [];
bus.once('tick', (v) =&gt; log.push(\`once:\${v}\`));
bus.on('tick', (v) =&gt; log.push(\`always:\${v}\`));

bus.emit('tick', 1);
bus.emit('tick', 2);
console.log(log.join(' | '));

// Expected output:
// once:1 | always:1 | always:2</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Snapshotting listener arrays inside <code>emit</code> so <code>.once</code> never skips the next listener, and supporting <code>.off(event, originalFn)</code> via <code>.origin</code> tracking.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Looping <code>for (let i = 0; i &lt; list.length; i++)</code> while <code>list.splice(i, 1)</code> mutates <code>list</code> underneath it, skipping <code>always</code> on <code>emit('tick', 1)</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How should errors thrown by one listener be handled so downstream listeners still receive the event?
        </p>
      </article>

      <!-- JS-083 -->
      <article id="q-js-083" data-question-id="JS-083" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">arrays-objects</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-083: Implement <code>flatten(arr, depth = 1)</code> cleanly without mutating the input, and compare with <code>Array.prototype.flat(depth)</code>.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A stack-based iterative <code>flatten(arr, depth = 1)</code> avoids stack-overflow errors on deeply nested <code>depth = Infinity</code> inputs while leaving input arrays untouched. Note two subtle spec behaviors matching <code>Array.prototype.flat(depth)</code>: sparse empty slots (<code>[1, , 3]</code>) are dropped from the result rather than converted into <code>undefined</code>, and negative or <code>0</code> depths return a clean shallow copy.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Never flatten arrays using <code>arr.join(',').split(',')</code>: string joining coerces numbers, booleans, and objects into flat comma-split strings, destroying types and breaking values containing commas!
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function flatten(arr, depth = 1) {
  const stack = [];
  // Iterate backwards via indices so sparse holes are skipped cleanly without extra arrays
  for (let i = arr.length - 1; i &gt;= 0; i -= 1) {
    if (Object.hasOwn(arr, i)) stack.push([arr[i], depth]);
  }
  const out = [];
  while (stack.length &gt; 0) {
    const [item, d] = stack.pop();
    if (Array.isArray(item) &amp;&amp; d &gt; 0) {
      for (let i = item.length - 1; i &gt;= 0; i -= 1) {
        if (Object.hasOwn(item, i)) stack.push([item[i], d - 1]);
      }
    } else {
      out.push(item);
    }
  }
  return out;
}

const sparse = [1, , [2, [3, [4]]]];
console.log('depth 1:', JSON.stringify(flatten(sparse, 1)));
console.log('depth Inf:', JSON.stringify(flatten(sparse, Infinity)));

// Expected output:
// depth 1: [1,2,[3,[4]]]
// depth Inf: [1,2,3,4]</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Avoiding recursion call-stack limits with iterative stacks, preserving types, and matching <code>flat()</code>'s sparse-hole removal behavior.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>arr.toString().split(',')</code> (converts numbers to strings) or forgetting depth decrementing (<code>depth - 1</code>).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Native <code>Array.prototype.flat()</code> (ES2019) — Node &gt;= 11.0.0; Chrome 69+, Edge 79+, Firefox 62+, Safari 12+ (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> Why did ECMAScript name the native method <code>.flat()</code> instead of <code>.flatten()</code>?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 4: PERFORMANCE, CONCURRENCY & CORS                  -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="performance-concurrency-cors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        4. Performance, Concurrency &amp; Browser Networking (JS-084–JS-087)
      </h2>

      <!-- JS-084 -->
      <article id="q-js-084" data-question-id="JS-084" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">performance</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-084: What causes main-thread Long Tasks (&gt;50ms) and layout thrashing, and how do batching reads/writes and <code>scheduler.yield()</code> fallbacks fix UI jank?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Any synchronous JS task running past 50ms blocks event dispatch and frame paint, hurting Interaction to Next Paint (INP). <strong>Layout thrashing</strong> happens when code reads layout metrics (<code>offsetHeight</code>, <code>getBoundingClientRect()</code>) right after mutating DOM styles inside a loop, forcing the browser to recompute layout synchronously on every single iteration. Batch all DOM geometry reads <em>before</em> applying DOM writes, and split large CPU loops via <code>scheduler.yield()</code> (with <code>setTimeout</code> fallback for non-Chromium browsers).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why progressive enhancement matters on <code>scheduler.yield()</code>: while Chromium browsers prioritize resuming the yielded continuation ahead of unrelated background tasks, non-Chromium engines without support need a clean <code>setTimeout(resolve, 0)</code> fallback (also covered in <a href="/blogs/javascript-interview-questions-intermediate#q-js-032" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-032</a>). Avoid writing inline animation measurements inside loops—cache measurements first or switch animations to compositor-friendly CSS properties such as <code>transform</code> and <code>opacity</code>.
        </p>
        <pre data-run="no-run" data-skip-reason="Browser DOM API (element.offsetHeight layout thrashing and style mutation require browser DOM)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Browser DOM example (layout thrashing vs read-then-write batching)
function applyEqualHeightsSafe(cards) {
  // 1. Batch ALL layout reads upfront (single layout pass)
  const heights = cards.map((el) =&gt; el.offsetHeight);
  const maxHeight = Math.max(...heights);

  // 2. Batch ALL style writes afterwards inside one frame
  cards.forEach((el) =&gt; {
    el.style.minHeight = \`\${maxHeight}px\`;
  });
}

async function yieldTaskChunk() {
  if (typeof globalThis.scheduler?.yield === 'function') {
    return globalThis.scheduler.yield();
  }
  return new Promise((resolve) =&gt; setTimeout(resolve, 0));
}</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Spotting read-after-write DOM reflow loops, connecting main-thread Long Tasks (&gt;50ms) to INP lag, and feature-detecting <code>scheduler.yield()</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Blaming backend API latency for typing/scroll lag or reading <code>el.offsetHeight</code> inside every iteration after mutating <code>el.style</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>scheduler.yield()</code> is <strong>Chromium-only / non-universal</strong> (Chrome/Edge 129+, Firefox 142+; absent in Safari and Node.js); Long Tasks API &amp; INP diagnostics reflect Chromium DevTools/Web Vitals tooling. Always provide a <code>setTimeout</code> fallback (verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> Which CSS properties can animate purely on the GPU compositor thread without triggering Layout or Paint even if JS is briefly busy?
        </p>
      </article>

      <!-- JS-085 -->
      <article id="q-js-085" data-question-id="JS-085" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">performance</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-085: Why do consistent object shapes improve JS engine property access vs dynamic key addition or <code>delete obj.prop</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Modern JIT engines optimize dynamic objects by associating identical property sequences with shared internal shape descriptors (called <strong>Hidden Classes / Maps</strong> in V8, Shapes in SpiderMonkey, Structures in JavaScriptCore). When every instance of a class or factory initializes the exact same keys in the exact same order, Inline Caches (ICs) at call sites stay <em>monomorphic</em> (direct memory offset loads). Adding properties conditionally out of order or using <code>delete obj.prop</code> fragments shapes (going polymorphic/megamorphic or transitioning objects to slow dictionary mode).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Two practical rules apply across hot paths in Node.js and browsers: (1) initialize optional fields upfront in constructors/factories with <code>null</code> or <code>undefined</code> rather than conditionally appending properties later, and (2) clear an optional field by assigning <code>obj.field = null</code> rather than running <code>delete obj.field</code>—or use a <code>Map</code> when keys are genuinely dynamic dictionaries (<a href="/blogs/javascript-interview-questions-intermediate#q-js-052" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-052</a>).
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Polymorphic factory (bad for hot paths): keys added conditionally or in different orders
function createPointInconsistent(x, y, z) {
  const p = { x, y };
  if (z !== undefined) p.z = z;
  return p;
}

// Monomorphic factory (friendly to engine shapes / ICs): identical shape every time
function createPointConsistent(x, y, z = null) {
  return { x, y, z };
}

const p1 = createPointConsistent(1, 2);
const p2 = createPointConsistent(3, 4, 5);
console.log('same key layout:', Object.keys(p1).join(',') === Object.keys(p2).join(','));
console.log('inconsistent differs:', Object.keys(createPointInconsistent(1, 2)).join(','));

// Expected output:
// same key layout: true
// inconsistent differs: x,y</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding monomorphic vs polymorphic Inline Cache transitions, preferring <code>field = null</code> over <code>delete obj.field</code>, and using <code>Map</code> for dynamic dictionaries.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming JavaScript objects are statically laid out at parse time or calling <code>delete</code> inside hot loops thinking it helps GC.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Engine-specific JIT internals — "Hidden Classes / Maps" and dictionary-mode transitions reflect <strong>V8</strong> (Chrome / Node.js); SpiderMonkey ("Shapes") and JavaScriptCore ("Structures") use analogous optimization passes.<br/>
          <strong>Follow-up they may ask:</strong> When clearing millions of temporary cache records rather than fixed-shape DTOs, why does <code>Map.delete()</code> avoid hurting object-shape ICs?
        </p>
      </article>

      <!-- JS-086 -->
      <article id="q-js-086" data-question-id="JS-086" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">performance</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-086: When do you offload CPU work to Web Workers or Node <code>worker_threads</code>, and compare structured clone vs Transferable buffers vs <code>SharedArrayBuffer</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Offload heavy synchronous CPU work (image filtering, crypto, 50MB+ CSV/JSON parsing, tree search) to browser Web Workers or Node <code>worker_threads</code> so UI rendering and server health checks remain unblocked—noting workers have no DOM access. Default <code>postMessage(data)</code> copies payloads in <code>O(n)</code> via structured cloning; listing an <code>ArrayBuffer</code> in the transfer array (<code>postMessage(msg, [buffer])</code>) detaches and hands zero-copy ownership in <code>O(1)</code>; <code>SharedArrayBuffer</code> shares live bytes concurrently via <code>Atomics</code> (requiring cross-origin isolation headers in browsers).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Do not spin up workers per tiny 1KB calculation—worker startup and serialization overhead easily exceed small synchronous execution times; keep a fixed pool matched to <code>navigator.hardwareConcurrency</code> or <code>os.availableParallelism()</code>. For deeper guides on binary concurrency and Node workers, see <a href="/blogs/js-shared-memory" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Typed Arrays &amp; Shared Memory</a> and <a href="/blogs/node-worker-threads" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Node.js Worker Threads</a>.
        </p>
        <pre data-run="no-run" data-skip-reason="Browser Web Worker API (new Worker requires browser worker script origin)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Browser Web Worker zero-copy Transferable example
const worker = new Worker(new URL('./parse.worker.js', import.meta.url), { type: 'module' });
const bytes = new Uint8Array(1024 * 1024);

// Ownership moves in O(1): sender's bytes.buffer.byteLength becomes 0 immediately
worker.postMessage({ payload: bytes }, [bytes.buffer]);</code></pre>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Runnable Transferable detachment demonstration using structuredClone({ transfer })
const buf = new Uint8Array([10, 20, 30]).buffer;
const cloned = structuredClone({ data: new Uint8Array(buf) }, { transfer: [buf] });

console.log('original byteLength after transfer:', buf.byteLength);
console.log('transferred data:', cloned.data.join(','));

// Expected output:
// original byteLength after transfer: 0
// transferred data: 10,20,30</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            <code>O(n)</code> copy vs <code>O(1)</code> transferable detachment vs <code>SharedArrayBuffer</code> COOP/COEP isolation, zero DOM access in workers, and worker pooling.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Trying to pass functions or DOM nodes via <code>postMessage</code>, expecting <code>postMessage</code> to speed up small network requests, or reading a transferred buffer after detaching it (<code>byteLength === 0</code>).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>node:worker_threads</code> Node &gt;= 12.0.0; <code>SharedArrayBuffer</code> in browsers requires cross-origin isolation (<code>Cross-Origin-Opener-Policy: same-origin</code> + <code>Cross-Origin-Embedder-Policy: require-corp</code> in Chrome 92+, Firefox 79+, Safari 15.2+; verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Why can calling <code>structuredClone(..., { transfer: [buf] })</code> throw <code>DataCloneError</code> if you pass the same <code>ArrayBuffer</code> twice or try accessing <code>buf</code> after transfer?
        </p>
      </article>

      <!-- JS-087 -->
      <article id="q-js-087" data-question-id="JS-087" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">fetch-cors</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-087: Why does <code>fetch</code> fail with a CORS error although the server returned <code>200</code>? Explain simple vs preflighted requests, credentials, and required headers.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> CORS is enforced by the <em>browser</em>, not by curl or Node.js: on a cross-origin request, if the server sends HTTP <code>200</code> without an <code>Access-Control-Allow-Origin</code> header matching the page's origin, the browser blocks JavaScript from reading the response and rejects <code>fetch()</code> with a <code>TypeError</code>. Adding custom headers (such as <code>Authorization</code> or <code>Content-Type: application/json</code>) triggers an automatic <code>OPTIONS</code> preflight first; when sending <code>credentials: 'include'</code>, wildcard <code>Access-Control-Allow-Origin: *</code> is forbidden—the server must send the exact origin plus <code>Access-Control-Allow-Credentials: true</code>.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why debugging CORS catches engineers off guard: on a "simple" cross-origin <code>POST</code> (e.g., <code>Content-Type: text/plain</code>), the server actually executes the request and commits the row (returning <code>200</code> in server logs!) even though browser JS crashes trying to read the response. Remember also that setting <code>mode: 'no-cors'</code> does <em>not</em> unlock cross-origin APIs—it produces an opaque response whose status is <code>0</code> and whose body cannot be read by JS at all.
        </p>
        <pre data-run="no-run" data-skip-reason="Browser CORS security enforcement (Node.js fetch does not enforce browser same-origin CORS restrictions)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Browser cross-origin fetch triggering an OPTIONS preflight + cookie credentials
await fetch('https://api.example.com/v1/orders', {
  method: 'POST',
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json', // triggers preflight
    Authorization: 'Bearer token',
  },
  body: JSON.stringify({ sku: 'A1' }),
});

// Server MUST respond on BOTH OPTIONS preflight and POST response with:
// Access-Control-Allow-Origin: https://app.example.com   (never * with credentials!)
// Access-Control-Allow-Credentials: true
// Access-Control-Allow-Methods: GET, POST, OPTIONS
// Access-Control-Allow-Headers: Content-Type, Authorization</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing browser JS response blocking from server execution (<code>200</code>), preflight <code>OPTIONS</code> triggers, and exact-origin requirement under <code>credentials: 'include'</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming CORS prevents simple requests from reaching the server, setting <code>Access-Control-Allow-Origin: *</code> alongside <code>Allow-Credentials: true</code>, or trying <code>mode: 'no-cors'</code> to parse JSON.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Browser-only same-origin security enforcement (WHATWG Fetch standard); server-side runtimes such as Node.js <code>fetch()</code> do not apply browser CORS checks (verified 2026-12-28 via MDN).<br/>
          <strong>Follow-up they may ask:</strong> Which response header lets a browser expose custom headers like <code>X-Request-Id</code> to <code>response.headers.get()</code> on a cross-origin request?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 5: SECURITY BASICS                                  -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="security-basics" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        5. Security Basics: XSS, Prototype Pollution, Tokens &amp; ReDoS (JS-088–JS-092)
      </h2>

      <!-- JS-088 -->
      <article id="q-js-088" data-question-id="JS-088" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">security</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-088: Explain DOM-based &amp; Stored XSS, why <code>innerHTML</code> / <code>javascript:</code> URLs are dangerous, and compare <code>textContent</code>, sanitization, and escaping.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Stored XSS injects executable markup saved in a database into other users' browsers, while DOM-based XSS passes untrusted client sources (like <code>location.search</code>) directly into DOM execution sinks such as <code>innerHTML</code>, <code>eval</code>, or unvalidated <code>href</code> attributes (<code>javascript:</code> URLs). Prefer <code>element.textContent</code> (inserts literal text without HTML parsing), validate URLs strictly against an <code>https:</code> / <code>http:</code> allow-list via <code>new URL()</code>, and when rich HTML is mandatory, parse through a vetted sanitizer such as DOMPurify—never naive regex stripping.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also pair safe sinks with a strict Content Security Policy (<code>script-src 'self'</code> / nonces) as defense-in-depth, and avoid dangerous patterns highlighted in <a href="/blogs/ai-coding-assistants-secure-frontend-code-csrf-xss" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">securing AI-assisted frontend code</a> and <a href="/blogs/node-security-first" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">Zero-Trust Node.js security</a>. Notice below how an allow-list URL sanitizer rejects <code>javascript:</code> and <code>data:</code> schemes cleanly without touching DOM globals.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function safeExternalHref(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl).trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch {}
  return '#';
}

function escapeHtmlText(str) {
  return String(str).replace(/[&amp;&lt;&gt;"']/g, (ch) =&gt; ({
    '&amp;': '&amp;amp;',
    '&lt;': '&amp;lt;',
    '&gt;': '&amp;gt;',
    '"': '&amp;quot;',
    "'": '&amp;#39;',
  }[ch]));
}

console.log('https ok:', safeExternalHref('https://outlinedev.com/blogs'));
console.log('js scheme blocked:', safeExternalHref('  JaVaScRiPt:alert(1)'));
console.log('escaped:', escapeHtmlText('&lt;img onerror="x"&gt;'));

// Expected output:
// https ok: https://outlinedev.com/blogs
// js scheme blocked: #
// escaped: &amp;lt;img onerror=&amp;quot;x&amp;quot;&amp;gt;</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Distinguishing DOM vs Stored XSS, using <code>textContent</code>, allow-listing protocols via <code>new URL()</code>, and avoiding ad-hoc regex HTML filtering.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Writing <code>el.innerHTML = str.replace('&lt;script&gt;', '')</code> thinking blocking <code>&lt;script&gt;</code> prevents event-handler (<code>onerror</code>/<code>onload</code>) or SVG XSS.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Even if user HTML strips all <code>&lt;script&gt;</code> tags, why is allowing an untrusted <code>&lt;a href="..."&gt;</code> without protocol validation still XSS?
        </p>
      </article>

      <!-- JS-089 -->
      <article id="q-js-089" data-question-id="JS-089" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">security</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-089: What is prototype pollution (<code>__proto__</code>, <code>constructor.prototype</code>), show the recursive merge bug, and three ways to prevent it.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Prototype pollution occurs when recursive <code>deepMerge</code> or dot-path assignment helpers traverse untrusted keys named <code>"__proto__"</code>, <code>"constructor"</code>, or <code>"prototype"</code>, mutating shared <code>Object.prototype</code> properties seen by every plain object in the runtime! Note that <code>JSON.parse('{"__proto__":{"isAdmin":true}}')</code> only creates a harmless <em>own</em> property on the parsed payload; the vulnerability fires when your recursive merge follows <code>target['__proto__']</code> up to <code>Object.prototype</code>. Prevent it by: (1) explicitly blocking <code>__proto__</code>/<code>constructor</code>/<code>prototype</code> keys and checking <code>Object.hasOwn</code>, (2) storing dictionaries in <code>Map</code> or <code>Object.create(null)</code>, and (3) validating untrusted input shapes upfront with a strict schema (e.g., Zod).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why checking <code>Object.hasOwn(src, key)</code> alone is <strong>not enough</strong> for parsed JSON payloads: <code>JSON.parse</code> creates <code>"__proto__"</code> as an <em>own</em> enumerable property on <code>src</code>! You must also guard <code>const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype'])</code> before indexing into <code>target[key]</code>.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function safeDeepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (FORBIDDEN_KEYS.has(key) || !Object.hasOwn(source, key)) continue;
    const srcVal = source[key];
    if (srcVal &amp;&amp; typeof srcVal === 'object' &amp;&amp; !Array.isArray(srcVal)) {
      if (!Object.hasOwn(target, key) || typeof target[key] !== 'object' || target[key] === null) {
        target[key] = {};
      }
      safeDeepMerge(target[key], srcVal);
    } else {
      target[key] = srcVal;
    }
  }
  return target;
}

const untrusted = JSON.parse('{"__proto__":{"isAdmin":true},"theme":"dark"}');
const merged = safeDeepMerge({}, untrusted);

console.log('theme:', merged.theme, '| Object.prototype.isAdmin:', {}.isAdmin);

// Expected output:
// theme: dark | Object.prototype.isAdmin: undefined</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Knowing <code>JSON.parse</code> produces an own <code>__proto__</code> data property that recursive merges promote to <code>Object.prototype</code>, plus blocking all three dangerous keys and <code>Map</code>/<code>null</code>-proto dictionaries.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming <code>JSON.parse</code> mutates <code>Object.prototype</code> automatically or thinking <code>Object.hasOwn(src, key)</code> alone stops <code>__proto__</code> from parsed JSON!
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Even if you block <code>"__proto__"</code>, how can an attacker still pollute <code>Object.prototype</code> if your merge only rejects <code>"__proto__"</code> and forgets <code>"constructor"</code>?
        </p>
      </article>

      <!-- JS-090 -->
      <article id="q-js-090" data-question-id="JS-090" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">security</span>
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300 dark:border-amber-700">Most asked</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-090: Compare storing auth tokens in <code>localStorage</code> vs <code>HttpOnly; Secure; SameSite</code> cookies—what threats does each defend against or expose?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Any JavaScript running on your origin (including third-party analytics scripts or a single XSS bug) can call <code>localStorage.getItem('token')</code> and exfiltrate long-lived JWTs directly—making <code>localStorage</code> vulnerable to token theft under XSS (though immune to passive CSRF). Storing session/refresh tokens in <code>HttpOnly; Secure; SameSite=Lax</code> (or <code>Strict</code>) cookies prevents JavaScript from ever reading the cookie value via <code>document.cookie</code>, eliminating simple JS exfiltration—while requiring CSRF protections (<code>SameSite</code> + Origin/CSRF token checks) because browsers attach cookies automatically on cross-site requests.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep both halves balanced in senior architecture answers: <code>HttpOnly</code> cookies protect the raw credential from exfiltration even if XSS occurs, yet an XSS payload can still issue authenticated API calls from the victim's open tab—so you still fix XSS strictly (<a href="#q-js-088" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-088</a>) alongside setting <code>HttpOnly; Secure; SameSite</code> and CSRF verification on state-changing routes.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Clear XSS vs CSRF threat matrix (<code>localStorage</code> leaks tokens to any JS on origin; <code>HttpOnly</code> blocks JS reading yet needs <code>SameSite</code>/CSRF tokens).
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming <code>localStorage</code> is "safe from XSS because it is scoped to one origin" (XSS runs inside your origin!).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What is the difference between <code>SameSite=Lax</code> and <code>SameSite=Strict</code> when a user follows an external link into your logged-in app?
        </p>
      </article>

      <!-- JS-091 -->
      <article id="q-js-091" data-question-id="JS-091" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">security</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-091: Why is Regular Expression Denial of Service (ReDoS) a real risk on JavaScript's single thread, and how do you eliminate catastrophic backtracking?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> JavaScript's built-in NFA regex engine executes nested or ambiguous overlapping quantifiers such as <code>^(a+)+$</code> by trying exponentially many split paths (<code>O(2^n)</code>) whenever a long input ends in a mismatching character. Because regex matching runs synchronously on the main thread, a single malicious 40-character input locks an entire Express/Node.js server or browser tab at 100% CPU. Defend by avoiding nested quantifiers (<code>^[a-z]+$</code>), bounding input lengths first, or replacing complex regexes with linear-time parsing (<code>new URL()</code>, string splits, or RE2).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Watch for subtle disguised nesting beyond <code>(a+)+</code>: overlapping character classes (<code>^(\s+|\S|\w)+$</code>) and repeated optional suffixes on email/URL validators are notorious ReDoS vectors. Always test regexes against non-matching long inputs before shipping.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Safe linear validation helper: enforces max length and avoids nested quantifiers
const SAFE_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isValidSlug(input) {
  if (typeof input !== 'string' || input.length === 0 || input.length &gt; 80) {
    return false;
  }
  return SAFE_SLUG_RE.test(input);
}

console.log('valid:', isValidSlug('js-interview-part-3'));
console.log('invalid fast fail:', isValidSlug('a'.repeat(40) + '!'));

// Expected output:
// valid: true
// invalid fast fail: false</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding exponential NFA backtracking stalling the single-threaded event loop, length bounds, and eliminating ambiguous nested quantifiers.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Assuming every regex matches in fast linear <code>O(n)</code> time or believing increasing Node's HTTP timeout fixes blocked event-loop CPU starvation.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> How can ESLint or static CI checks flag vulnerable nested-quantifier regex literals automatically before deployment?
        </p>
      </article>

      <!-- JS-092 -->
      <article id="q-js-092" data-question-id="JS-092" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">security</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-092: How do open-redirect bugs arise from naive path checks (<code>//evil.com</code>, <code>javascript:</code>, control chars), and why must security tokens use <code>crypto.getRandomValues</code> / <code>crypto.randomUUID()</code> instead of <code>Math.random()</code>?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Validating login redirects with only <code>url.startsWith('/')</code> is unsafe because browsers resolve protocol-relative paths (<code>//evil.com</code>), backslashes (<code>/\evil.com</code>), and stripped ASCII control characters (<code>/\tevil.com</code>) to external attacker domains—or execute <code>javascript:</code> if full URLs slip through. Meanwhile, <code>Math.random()</code> uses a non-cryptographic PRNG (<code>xorshift128+</code> in V8) whose internal state can be predicted from observed outputs; always generate session tokens, CSRF nonces, and reset tokens via Web Crypto CSPRNG (<code>crypto.getRandomValues()</code> or <code>crypto.randomUUID()</code>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice how a strict relative-redirect validator combines explicit syntax guards (rejecting <code>//</code>, backslashes, <code>://</code>, and ASCII control/whitespace characters anywhere in the candidate string) with resolving against a fixed origin if desired and returning a safe default route such as <code>"/dashboard"</code> on mismatch.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function safeCallbackPath(url, fallback = '/dashboard') {
  if (typeof url !== 'string' || !url.startsWith('/')) return fallback;
  if (url.startsWith('//') || url.includes('://')) return fallback;
  if (/[\\u0000-\\u001f\\u007f\\s\\\\]/.test(url)) return fallback;
  return url;
}

function generateSecureTokenHex(byteLen = 16) {
  const bytes = new Uint8Array(byteLen);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) =&gt; b.toString(16).padStart(2, '0')).join('');
}

console.log('ok path:', safeCallbackPath('/profile?tab=1'));
console.log('proto-rel:', safeCallbackPath('//evil.com'));
console.log('backslash:', safeCallbackPath('/\\\\evil.com'));
console.log('tab char:', safeCallbackPath('/\\tevil.com'));
console.log('uuid format:', /^[0-9a-f-]{36}$/.test(globalThis.crypto.randomUUID()));
console.log('csprng hex len:', generateSecureTokenHex(16).length);

// Expected output:
// ok path: /profile?tab=1
// proto-rel: /dashboard
// backslash: /dashboard
// tab char: /dashboard
// uuid format: true
// csprng hex len: 32</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Catching <code>//</code>, <code>/\</code>, <code>javascript:</code>, and whitespace/control-char open redirects, and replacing predictable <code>Math.random()</code> tokens with CSPRNG APIs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Validating with <code>next.startsWith('/')</code> alone or generating reset tokens with <code>Math.random().toString(36).slice(2)</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>crypto.randomUUID()</code> requires a Secure Context (HTTPS) in browsers (Chrome 92+, Firefox 95+, Safari 15.4+) and Node &gt;= 14.17.0 via <code>node:crypto</code> (<code>globalThis.crypto</code> unflagged in Node &gt;= 19.0.0); <code>crypto.getRandomValues()</code> is universal in browsers &amp; Node &gt;= 19.0.0 global (verified 2026-12-28 via MDN / Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> If an attacker sends URL-encoded characters like <code>/%2f/evil.com</code> or <code>/dashboard?next=https://...</code>, how should you normalize or guard before redirecting?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 6: REAL-WORLD DEBUGGING SCENARIOS                   -->
    <!-- ========================================================= -->
    <section class="space-y-10">
      <h2 id="debugging-scenarios" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        6. Real-World Debugging Scenarios (JS-093–JS-100)
      </h2>

      <!-- JS-093 -->
      <article id="q-js-093" data-question-id="JS-093" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-093: Scenario: An autocomplete search input renders stale results for <code>"re"</code> after newer results for <code>"react"</code> resolve. Diagnose and fix the race condition.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Network responses resolve out of order: if query <code>"re"</code> takes 400ms while newer query <code>"react"</code> finishes in 80ms, <code>"re"</code> overwrites <code>"react"</code> cleanly unless cancelled or version-checked. Debouncing helps reduce request count yet cannot prevent overlapping in-flight races once fired. Fix it by aborting the previous request via <code>AbortController</code> on each keystroke <em>and</em> guarding results with a monotonically incrementing <code>latestSeq</code> counter before committing UI state.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Combining both patterns handles every transport cleanly: <code>AbortController</code> saves server/client bandwidth on <code>fetch()</code>, while checking <code>if (seq !== latestSeq) return;</code> guarantees even non-abortable RPC transports never commit stale responses.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function createSearchCoordinator(searchApi) {
  let latestSeq = 0;
  let activeController = null;
  let rendered = '';

  async function onQuery(query) {
    latestSeq += 1;
    const seq = latestSeq;
    activeController?.abort();
    activeController = new AbortController();

    try {
      const data = await searchApi(query, activeController.signal);
      if (seq !== latestSeq) return; // stale guard even if abort happened mid-parse
      rendered = data;
    } catch (err) {
      if (err.name !== 'AbortError') throw err;
    }
  }

  return { onQuery, getRendered: () =&gt; rendered };
}

// Simulate 're' resolving slower (30ms) than 'react' (5ms)
const mockApi = (q, signal) =&gt;
  new Promise((resolve, reject) =&gt; {
    const id = setTimeout(() =&gt; resolve(\`results:\${q}\`), q === 're' ? 30 : 5);
    signal.addEventListener('abort', () =&gt; {
      clearTimeout(id);
      reject(Object.assign(new Error('Aborted'), { name: 'AbortError' }));
    }, { once: true });
  });

const ui = createSearchCoordinator(mockApi);
const p1 = ui.onQuery('re');
const p2 = ui.onQuery('react');
await Promise.all([p1, p2]);
console.log('final UI:', ui.getRendered());

// Expected output:
// final UI: results:react</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Recognizing async response interleaving cannot be solved by debounce alone, using <code>AbortController</code> + monotonic request IDs, and ignoring expected <code>AbortError</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Claiming adding a 300ms <code>debounce</code> eliminates all out-of-order response bugs.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> What happens in logs if your catch block ignores <code>AbortError</code> cleanly yet fails to rethrow genuine <code>500</code> / <code>TypeError</code> network failures?
        </p>
      </article>

      <!-- JS-094 -->
      <article id="q-js-094" data-question-id="JS-094" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-094: Scenario: A periodic autosave interval or DOM subscription callback saves stale draft text from 30 seconds ago. Diagnose the stale closure and name two fixes.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> If setup code creates a snapshot primitive variable (<code>const draftText = state.text</code>) and captures that local variable inside a long-lived <code>setInterval</code> or event listener, later updates that replace <code>state</code> with a new object never reach the timer callback—because closures capture the lexical binding at creation time (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-003" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-003</a>). Fix it either by reading through a shared mutable container / getter function (<code>stateRef.current</code> or <code>getDraft()</code>) inside the callback, or by cancelling and re-registering the subscription whenever state updates.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice how clearly separating immutable <em>values</em> from mutable <em>reference cells</em> fixes stale closures in pure vanilla modules without complicating architecture: replacing <code>box.current = nextDraft</code> updates the single box captured by the long-lived listener.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Buggy pattern: captures initial snapshot string draftSnapshot inside callback
function buggySetup(initialDraft) {
  const draftSnapshot = initialDraft;
  return () =&gt; \`saved:\${draftSnapshot}\`; // stale forever even if caller updates elsewhere!
}

// Fix 1: read through a stable mutable reference box (or getter) inside the callback
function fixedSetup(stateBox) {
  return () =&gt; \`saved:\${stateBox.current}\`;
}

const staleSave = buggySetup('v1');
const stateBox = { current: 'v1' };
const liveSave = fixedSetup(stateBox);

stateBox.current = 'v2-edited';
console.log('stale:', staleSave(), '| fixed:', liveSave());

// Expected output:
// stale: saved:v1 | fixed: saved:v2-edited</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Pinpointing captured stale local snapshots in long-lived callbacks vs reading live getters/ref boxes or renewing the subscription on change.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Blaming timer queue jitter or garbage collection instead of identifying lexical snapshot capture.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When choosing the second fix (clearing and re-subscribing the listener on updates), why must you guard teardown cleanly so duplicate listeners don't pile up?
        </p>
      </article>

      <!-- JS-095 -->
      <article id="q-js-095" data-question-id="JS-095" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Easy</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-095: Scenario: Editing a user's settings draft mutates the shared default template across all sessions in memory. Find the bug and fix it.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Shallow-copying a shared module constant (<code>const draft = { ...DEFAULT_SETTINGS }</code>) duplicates only top-level primitives while sharing nested arrays and objects (<code>DEFAULT_SETTINGS.alerts</code>) across every session in memory! Mutating <code>draft.alerts.push('sms')</code> silently poisons the global default template for all future users. Fix it by deep-cloning data templates via <code>structuredClone(DEFAULT_SETTINGS)</code> (<a href="/blogs/javascript-interview-questions-fundamentals#q-js-029" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-029</a>) or replacing default constants with fresh factory functions <code>createDefaultSettings()</code> plus deep-freezing defaults in tests.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Using a fresh factory function paired with <code>structuredClone()</code> ensures callers cannot leak mutations across tabs, users, or Express request handlers sharing one process heap.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">const DEFAULT_SETTINGS = Object.freeze({
  theme: 'light',
  alerts: ['email'],
});

const user1 = { ...DEFAULT_SETTINGS }; // BUG: shallow spread shares alerts array!
const user2 = structuredClone(DEFAULT_SETTINGS); // SAFE: independent nested copy

user2.alerts.push('push');
console.log('user2 alerts:', user2.alerts.join(','));
console.log('default safe?:', DEFAULT_SETTINGS.alerts.join(','));

user1.alerts.push('oops-shared');
console.log('shallow spread polluted default:', DEFAULT_SETTINGS.alerts.join(','));

// Expected output:
// user2 alerts: email,push
// default safe?: email
// shallow spread polluted default: email,oops-shared</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Spotting shared nested array/object references under shallow spread or <code>Object.freeze</code>, and fixing via <code>structuredClone</code> or factory functions.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Adding another top-level <code>{ ...config }</code> spread or assuming <code>Object.freeze(DEFAULT_SETTINGS)</code> freezes nested <code>alerts</code>.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why did <code>Object.freeze(DEFAULT_SETTINGS)</code> fail to block <code>user1.alerts.push('oops-shared')</code>?
        </p>
      </article>

      <!-- JS-096 -->
      <article id="q-js-096" data-question-id="JS-096" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-096: Scenario: A Node.js background script throws an uncaught <code>TypeError</code> inside <code>setTimeout</code> despite an outer <code>try/catch</code>. Why, and how do you fix error boundaries?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> A synchronous <code>try / catch</code> wraps only frames on the <em>current</em> call stack—it exits cleanly right after registering <code>setTimeout(cb, 0)</code> or starting an un-awaited Promise. When the timer callback runs later on a fresh empty call stack, exceptions inside <code>cb</code> unwind past zero local catch blocks and crash the worker as an uncaught exception. Fix it by handling errors inside the callback itself, or promisifying/awaiting the async work inside an <code>async</code> function's <code>try/catch</code> (<a href="/blogs/javascript-interview-questions-intermediate#q-js-038" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-038</a>).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          In Express v4 vs v5, this exact stack-boundary rule explains why Express 4 dropped uncaught async errors unless wrapped in <code>next(err)</code>, whereas Express 5 awaits returned Promises from route handlers automatically! In raw Node.js timers or queues, always promisify via <code>timers/promises</code> (<code>setTimeout(ms)</code>) when sequential <code>try/catch</code> awaits are required.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">import { setTimeout as delay } from 'node:timers/promises';

// Anti-pattern: outer try/catch finishes BEFORE callback runs:
// try { setTimeout(() =&gt; { throw new Error('uncaught!'); }, 0); } catch {}

// Fix: await inside an async function so try/catch guards the continuation
async function runSafeJob() {
  try {
    await delay(1);
    throw new TypeError('invalid job payload');
  } catch (err) {
    return \`caught cleanly: \${err.name}\`;
  }
}

console.log(await runSafeJob());

// Expected output:
// caught cleanly: TypeError</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Understanding call-stack lifetime of synchronous <code>try/catch</code> vs async macrotasks/microtasks, and bridging callbacks cleanly via <code>timers/promises</code> or internal boundaries.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Wrapping <code>setTimeout(() =&gt; { ... })</code> or an un-awaited Promise call inside a synchronous <code>try/catch</code> assuming it traps future callback throws.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When registering process-wide <code>uncaughtException</code> / <code>unhandledRejection</code> listeners in Node.js, why is restarting the process gracefully recommended over keeping it running?
        </p>
      </article>

      <!-- JS-097 -->
      <article id="q-js-097" data-question-id="JS-097" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-097: Scenario: <code>JSON.stringify(err)</code> logs <code>"{}"</code> and <code>Object.keys(err)</code> returns <code>[]</code> during production debugging. Why, and how do you serialize errors cleanly?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Built-in <code>Error</code> properties—<code>name</code> (inherited), <code>message</code>, <code>stack</code>, and <code>cause</code>—are created with <code>enumerable: false</code> descriptors (<a href="/blogs/javascript-interview-questions-intermediate#q-js-052" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-052</a>). Because <code>Object.keys()</code> and <code>JSON.stringify()</code> only inspect own <em>enumerable</em> keys, structured logs passing raw <code>{ err }</code> serialize silently to <code>{"err":{}}</code>! Serialize errors deliberately by extracting <code>name</code>, <code>message</code>, nested <code>cause</code>, and <code>stack</code> (or reading <code>Object.getOwnPropertyNames(err)</code> while scrubbing secrets).
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Always cap recursion depth when serializing nested <code>err.cause</code> chains and redact sensitive headers or tokens attached by HTTP clients (e.g., <code>err.config.headers</code>) before shipping logs to external aggregators.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">function serializeError(err, depth = 0) {
  if (!(err instanceof Error) || depth &gt; 3) return String(err);
  return {
    name: err.name,
    message: err.message,
    code: err.code,
    ...(err.cause ? { cause: serializeError(err.cause, depth + 1) } : {}),
  };
}

const rawErr = new Error('query failed', {
  cause: Object.assign(new TypeError('null socket'), { code: 'ECONN' }),
});

console.log('raw JSON:', JSON.stringify(rawErr), '| Object.keys:', Object.keys(rawErr).length);
console.log('serialized:', JSON.stringify(serializeError(rawErr)));

// Expected output:
// raw JSON: {} | Object.keys: 0
// serialized: {"name":"Error","message":"query failed","cause":{"name":"TypeError","message":"null socket","code":"ECONN"}}</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Connecting non-enumerable built-in property descriptors (<code>Error.message</code>, <code>stack</code>, <code>cause</code>) to empty <code>{}</code> JSON logs, and walking nested <code>cause</code> chains safely.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Passing <code>{ err }</code> straight into <code>JSON.stringify</code> or spreading <code>{ ...err }</code> expecting <code>message</code> and <code>stack</code> to survive!
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> Why is <code>err.name</code> missing even from <code>Object.getOwnPropertyNames(err)</code>? (Answer: <code>name</code> lives on <code>Error.prototype</code> unless overwritten directly on the instance.)
        </p>
      </article>

      <!-- JS-098 -->
      <article id="q-js-098" data-question-id="JS-098" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-098: Scenario: <code>Promise.all</code> over 500 API calls crashes with <code>EMFILE</code> / HTTP 429s, while sequential <code>for...of</code> takes 45 seconds. How do you fix it?
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Unbounded <code>Promise.all(items.map(...))</code> opens 500 concurrent sockets at once—exhausting OS file descriptors (<code>EMFILE</code>) and tripping upstream API rate limiters (<code>429</code>). Meanwhile, sequential <code>for...of</code> serializes network RTTs cleanly (<code>500 * 90ms = 45s</code>). Replace both extremes with a sliding worker pool bounding concurrency to <code>5–10</code> (<a href="/blogs/javascript-interview-questions-intermediate#q-js-040" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-040</a>), retry transient <code>429</code>/<code>503</code> responses with exponential backoff + jitter + <code>Retry-After</code> (<a href="/blogs/javascript-interview-questions-intermediate#q-js-044" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-044</a>), and preserve partial successes with <code>Promise.allSettled</code> semantics.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Notice why honoring upstream <code>Retry-After</code> headers alongside HTTP keep-alive connection pooling cuts latency even further: reusing TCP/TLS sockets eliminates handshake overhead across all 500 requests without tripping connection limits.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Combining bounded concurrency pools (<code>limit = 5..10</code>), retry with jitter on 429/503, and partial-failure resilience instead of unbounded <code>Promise.all</code> or 1-by-1 <code>for...of</code>.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Leaving unbounded <code>Promise.all</code> with <code>try/catch</code> or slowing down to <code>for...of</code> (<code>concurrency = 1</code>).
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Follow-up they may ask:</strong> When chunking into batches of 10 with <code>Promise.all</code> per slice vs a worker queue, why is the worker queue faster?
        </p>
      </article>

      <!-- JS-099 -->
      <article id="q-js-099" data-question-id="JS-099" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">Medium</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-099: Scenario: A list of 5,000 items each has its own click listener; explain event delegation, bubbling vs capturing, <code>stopPropagation</code> pitfalls, and the fix.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Attaching 5,000 per-row click listeners allocates 5,000 closure objects and listener slots unnecessarily, and breaks on dynamically added rows. Fix it via <strong>event delegation</strong>: attach a single click listener on the parent list container (<code>listEl</code>) during the default bubbling phase, resolve the clicked item reliably via <code>event.target.closest('[data-item-id]')</code> (still working when clicking nested <code>&lt;span&gt;</code> or <code>&lt;svg&gt;</code> icons inside the row), and avoid calling <code>event.stopPropagation()</code> inside child buttons unless strictly necessary—because stopping bubbling silently starves analytics listeners, modal outside-click dismiss handlers, and outer delegates.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Keep DOM event phases sharp: events travel top-down during <strong>capturing</strong> (<code>window -&gt; document -&gt; listEl</code>, triggered only by <code>{ capture: true }</code> listeners), hit the target node, then bubble back up (<code>row -&gt; listEl -&gt; document</code>). Notice also that non-bubbling events such as <code>focus</code> and <code>blur</code> require either <code>focusin</code>/<code>focusout</code> (which bubble) or <code>{ capture: true }</code> when delegating!
        </p>
        <pre data-run="no-run" data-skip-reason="Browser DOM API (list event delegation / Element.closest requires browser DOM)" class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-slate-800"><code class="language-javascript">// Single delegated listener handles 5,000+ rows &amp; dynamically inserted rows
listEl.addEventListener('click', (event) =&gt; {
  const deleteBtn = event.target.closest('[data-action="delete"]');
  const row = event.target.closest('[data-item-id]');
  if (!row || !listEl.contains(row)) return;

  const itemId = row.dataset.itemId;
  if (deleteBtn) {
    // Handle button action via selector branching instead of child stopPropagation()!
    removeItem(itemId);
    return;
  }
  selectItem(itemId);
});</code></pre>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Using parent delegation + <code>event.target.closest(...)</code> + <code>listEl.contains(row)</code>, knowing capture vs target vs bubble phases, and explaining why <code>stopPropagation()</code> causes hidden bugs.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Reading <code>event.target.dataset.itemId</code> directly (breaks on clicks over nested <code>&lt;span&gt;</code> or icon elements) or calling <code>stopPropagation()</code> inside every nested button.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> Browser DOM Web API (<code>addEventListener</code> capture/bubbling phases and <code>Element.prototype.closest()</code> — Chrome 41+, Firefox 35+, Safari 9+, Edge 12+; DOM-only; verified 2026-12-28 via MDN / CanIUse).<br/>
          <strong>Follow-up they may ask:</strong> What is the difference between <code>event.stopPropagation()</code> and <code>event.stopImmediatePropagation()</code>?
        </p>
      </article>

      <!-- JS-100 -->
      <article id="q-js-100" data-question-id="JS-100" class="scroll-mt-28 p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span class="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Hard</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">debugging-scenario</span>
        </div>
        <h3 class="text-xl font-bold text-slate-900 dark:text-white m-0">
          JS-100: Scenario: A Node.js HTTP service stalls and fails health checks whenever parsing 50MB uploaded CSV/JSON files. Diagnose and propose a zero-stall fix.
        </h3>
        <p class="text-sm md:text-base leading-relaxed">
          <strong>Short answer:</strong> Calling synchronous <code>JSON.parse(text)</code> or synchronous string splitting across 50MB on the main thread monopolizes Node's single JavaScript execution thread for hundreds of milliseconds—blocking incoming HTTP <code>/healthz</code> handlers and timers from being polled by libuv. Fix it by streaming uploads incrementally through chunked <code>Readable</code> / NDJSON transform pipelines (keeping memory and per-turn JS parse slices tiny) or offloading CPU-bound parsing into a bounded pool of <code>worker_threads</code> (<a href="#q-js-086" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-086</a>) while keeping main-thread request routing responsive.
        </p>
        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Also monitor event-loop lag proactively using <code>perf_hooks.monitorEventLoopDelay()</code> in Node.js so spikes trigger alerts or backpressure (returning HTTP <code>503</code> / queuing uploads cleanly) long before orchestrator health-check probes restart the pod! Adding the <code>async</code> keyword in front of a synchronous parser helps zero—<code>async</code> functions run synchronously until their first <code>await</code> (<a href="/blogs/javascript-interview-questions-intermediate#q-js-033" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JS-033</a>).
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <strong class="block text-blue-900 dark:text-blue-300 mb-1">What the interviewer is checking</strong>
            Tracing main-thread CPU starvation on Node's single JS loop, distinguishing streaming backpressure vs <code>worker_threads</code> pools, and measuring event-loop delay.
          </div>
          <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <strong class="block text-rose-900 dark:text-rose-300 mb-1">Common wrong answer</strong>
            Wrapping synchronous <code>JSON.parse</code> inside an <code>async</code> function thinking <code>async</code> executes CPU work on another thread automatically.
          </div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 m-0">
          <strong>Compatibility:</strong> <code>perf_hooks.monitorEventLoopDelay()</code> — Node.js &gt;= 11.10.0; <code>node:worker_threads</code> Node.js &gt;= 12.0.0 (verified 2026-12-28 via Node.js docs).<br/>
          <strong>Follow-up they may ask:</strong> When buffering 50MB files into memory before sending them to a worker, what prevents 20 concurrent upload requests from hitting an out-of-memory crash?
        </p>
      </article>
    </section>

    <!-- ========================================================= -->
    <!-- TOPIC 7: SERIES NAVIGATION, TRAINING & MENTORS            -->
    <!-- ========================================================= -->
    <section class="space-y-8 pt-4">
      <h2 id="next-steps-and-mentors" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
        7. Series Navigation, Training &amp; 1-on-1 JavaScript Practice
      </h2>

      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-lg space-y-4">
        <h3 class="text-xl font-bold text-white m-0">Complete the 100-Question Bank &amp; Practice Live</h3>
        <p class="text-sm text-slate-300 leading-relaxed m-0">
          Return to the 100-question Pillar Hub for the Top-20 most asked cheat sheet, review Part 2 on async internals and modules, or practice live whiteboarding and senior JavaScript debugging sessions with an engineering mentor.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm pt-2">
          <a href="/blogs/javascript-interview-questions-intermediate" class="block p-3.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 font-semibold text-rose-200 transition">
            ← Previous: Part 2 (JS-031–JS-065)
          </a>
          <a href="/blogs/javascript-interview-questions" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-emerald-300 transition">
            100-Question Bank Hub →
          </a>
          <a href="/interview/javascript" class="block p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-amber-300 transition">
            Interactive JS Interview Hub →
          </a>
        </div>
        <div class="pt-3 border-t border-white/10 text-xs text-slate-300 space-y-2">
          <p class="font-semibold text-white m-0">Structured training &amp; vetted 1-on-1 JavaScript mentors:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/training/full-stack-mern-training" class="underline text-cyan-300 hover:text-white">Full Stack MERN Training (1:1 &amp; Group)</a>
            <a href="/mentors/javascript-interview-help-in-online" class="underline text-rose-200 hover:text-white">Online JavaScript Interview Help</a>
            <a href="/mentors/javascript-mentors-in-india" class="underline text-rose-200 hover:text-white">JavaScript Mentors in India</a>
            <a href="/mentors/javascript-mentors-in-usa" class="underline text-rose-200 hover:text-white">JavaScript Mentors in USA</a>
          </div>
        </div>
      </div>
    </section>
  </div>
`,
};
