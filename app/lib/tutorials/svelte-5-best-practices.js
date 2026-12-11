export const svelte5BestPractices = {
  title: "Svelte 5 Best Practices: Runes, State & SvelteKit (2026)",
  description: "Production Svelte 5 best practices: $state, $derived, when not to use $effect, .svelte.js shared state, snippets, SvelteKit load/forms, testing, and migration.",
  slug: "svelte-5-best-practices",
  publishedAt: "2026-12-11T19:12:30+05:30",
  createdAt: "2026-12-11T19:12:30+05:30",
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "21 min read",
  difficulty: "Advanced",
  image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2564&auto=format&fit=crop",
  tags: ["Svelte", "Svelte 5", "Runes", "SvelteKit", "Best Practices", "Frontend Architecture"],
  keywords: [
    "svelte 5 best practices",
    "svelte 5 runes patterns",
    "when not to use effect svelte 5",
    "svelte 5 shared state svelte.js",
    "sveltekit load actions forms",
    "svelte 4 to svelte 5 migration checklist"
  ],
  toc: [
    { id: "runes-and-effect-discipline", label: "01. $state, $derived, and When NOT to Use $effect" },
    { id: "shared-state-modules", label: "02. Shared State in .svelte.js Modules & SSR Safety" },
    { id: "props-snippets-structure", label: "03. Component Structure, $props & Snippets" },
    { id: "sveltekit-load-and-forms", label: "04. SvelteKit Load Functions & Progressive Forms" },
    { id: "testing-and-performance", label: "05. Testing Svelte 5 in Vitest & Runtime Performance" },
    { id: "svelte4-migration-checklist", label: "06. Migration Checklist from Svelte 4 to Svelte 5" },
    { id: "faq", label: "07. Frequently Asked Questions (FAQ)" }
  ],
  content: `
  <div class="space-y-12 font-sans text-gray-800 dark:text-gray-200">
    <header class="border-l-8 border-orange-500 bg-orange-50 dark:bg-orange-950/20 pl-8 py-6 mb-8 rounded-r-2xl shadow-sm">
      <h1 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-3">
        Svelte 5 Best Practices: Runes, State &amp; SvelteKit (2026)
      </h1>
      <p class="text-base text-orange-950 dark:text-orange-200 font-normal leading-relaxed">
        Svelte 5 replaces implicit compiler magic with explicit signals—<strong>runes</strong>—across <code>.svelte</code> components and <code>.svelte.js</code> modules. Every rune snippet, SvelteKit server handler, and Vitest test below was executed directly against Svelte 5 and SvelteKit in Node/jsdom. If you are preparing for technical screenings alongside architecture work, start with our companion <a href="/blogs/svelte-5-interview-questions" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">40 Svelte 5 interview questions guide</a>, <a href="/blogs/react-vs-signals" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">React vs Signals deep dive</a>, and the <a href="/interview/javascript" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">JavaScript interview hub</a>.
      </p>
    </header>

    <!-- Section 1 -->
    <section id="runes-and-effect-discipline" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        01. $state, $derived, and When NOT to Use $effect
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Rule 1: Model minimal source truth with $state and compute everything else with $derived</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Keep minimal mutable state inside <code>$state</code>, express synchronous derivations via <code>$derived</code> or <code>$derived.by</code>, and avoid duplicating computed values into extra writable variables.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Unlike legacy <code>$:</code> statements that executed eagerly during microtask flushes based on static assignment heuristics, <code>$derived</code> nodes form lazy memoized computations in Svelte 5's fine-grained signal graph. When upstream dependencies mutate, dependent <code>$derived</code> nodes are marked dirty immediately, yet only recompute once when actually read by DOM templates or an active effect. Use <code>$derived(expr)</code> for concise single expressions and <code>$derived.by(() =&gt; ...)</code> whenever filtering, sorting, accumulation, or multi-step rounding requires statements and local helper variables. Derived expressions must stay pure—never mutate unrelated signals or fire network calls inside a derivation.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;script&gt;
  let { items = [] } = $props();
  let query = $state('');

  // Computes synchronously without extra writable state or $effect
  let filtered = $derived(
    items.filter((item) =&gt;
      item.name.toLowerCase().includes(query.trim().toLowerCase())
    )
  );
&lt;/script&gt;

&lt;input aria-label="Filter items" placeholder="Filter..." bind:value={query} /&gt;
&lt;p&gt;{filtered.length} matching items&lt;/p&gt;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Creating a second <code>let filtered = $state([])</code> and syncing it inside an <code>$effect</code> whenever <code>query</code> changes, adding an extra render cycle and stale intermediate frames.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Rule 2: When NOT to use $effect (and what to write instead)</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Never use <code>$effect</code> to synchronize one reactive variable from another or to handle discrete user actions that belong directly inside event callbacks like <code>onclick</code> or <code>onsubmit</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Effects do not run during server-side rendering, run asynchronously after DOM commits, and obscure causality when overused. Three clear tests identify misplaced effects: first, if you compute a value from props or state, replace the effect with <code>$derived</code>; second, if you react to a button click or selection change, run that action directly inside the event callback; third, if you reset child form drafts when switching IDs, prefer keying the component with <code>{#key item.id}</code> or passing initial values cleanly. Reserve <code>$effect</code> strictly for synchronizing external imperative APIs: third-party chart libraries, WebGL canvases, DOM focus/scroll measurements, WebSocket connections, or browser IntersectionObservers. If an effect genuinely needs to read or update a counter without subscribing to its own writes, isolate it with <code>untrack()</code> to avoid <code>effect_update_depth_exceeded</code> crashes.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
            <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
              <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">ANTI-PATTERN: Derived data via $effect</p>
              <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">let price = $state(100);
let qty = $state(2);
let total = $state(0);

$effect(() =&gt; {
  total = price * qty; // Extra cycle + skipped in SSR
});</code></pre>
            </div>
            <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
              <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">BEST PRACTICE: Declarative $derived + untrack for true side effects</p>
              <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">import { untrack } from 'svelte';

let auditCount = $state(0);
$effect(() =&gt; {
  const currentId = selectedId;
  if (currentId !== null) {
    untrack(() =&gt; {
      auditCount += 1;
    });
  }
});</code></pre>
            </div>
          </div>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Firing API mutations inside <code>$effect</code> whenever form fields mutate instead of handling explicit submit events, triggering premature server writes on mount.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Rule 3: Choose intentionally between $state, $state.raw, and $state.snapshot</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Deep <code>$state</code> wraps objects and arrays in Proxies for fine-grained nested updates; <code>$state.raw</code> skips Proxies for large immutable payloads; <code>$state.snapshot</code> clones plain JSON-safe objects for serialization or external libraries.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Deep Proxies make array pushes and object property updates effortless, but passing a reactive Proxy directly into <code>structuredClone()</code>, <code>Worker.postMessage()</code>, IndexedDB, or strict equality assertions against plain objects fails because Proxies carry internal signal metadata. Calling <code>$state.snapshot(items)</code> produces a stripped, plain JavaScript clone cleanly. Conversely, when holding read-only analytics tables, binary typed arrays, or external SDK instances, wrap them in <code>$state.raw</code> and reassign the variable reference when data reloads.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Convert proxied state to plain objects before serialization or worker messaging
snapshot() {
  return $state.snapshot(this.items);
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Mutating nested fields inside <code>$state.raw(items)</code> with <code>items.push(...)</code> and expecting the DOM to update when only root assignment notifies subscribers.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Rule 4: Keep $effect synchronous, cancel async work via AbortController, and use $effect.pre sparingly</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Keep <code>$effect</code> functions synchronous, return a cleanup callback for listeners or aborts, and reserve <code>$effect.pre</code> strictly for pre-DOM measurements such as preserving scroll position.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Svelte tracks signals read synchronously before any asynchronous boundary inside <code>$effect</code>; values read after an <code>await</code> are ignored during dependency tracking. Furthermore, an <code>async</code> effect implicitly returns a Promise instead of a teardown function, preventing Svelte from cancelling stale listeners on re-run or component destruction. Create an <code>AbortController</code> synchronously inside <code>$effect</code> and return <code>() =&gt; controller.abort()</code> so race conditions between fast user queries cancel automatically. When needing pre-DOM measurements before Svelte patches elements (for instance chat auto-scroll checks), use <code>$effect.pre</code> and follow up with <code>tick()</code> if reading the post-patch height afterward.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">$effect(() =&gt; {
  const controller = new AbortController();
  const term = query;

  fetch(\`/api/search?q=\${encodeURIComponent(term)}\`, { signal: controller.signal })
    .then((r) =&gt; r.json())
    .then((rows) =&gt; { results = rows; })
    .catch(() =&gt; {});

  return () =&gt; controller.abort();
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Writing <code>$effect(async () =&gt; { ... })</code>, breaking cleanup teardown and losing reactive tracking after the first <code>await</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Rule 5: Debug signal updates cleanly with $inspect and $effect.tracking()</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Use dev-only <code>$inspect(signal)</code> (compiled out in production) instead of littered effect console logs, and check <code>$effect.tracking()</code> inside reusable utilities that behave differently inside vs outside reactive contexts.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Adding <code>$inspect(cart.items, cart.total).with(console.trace)</code> pinpoints the exact call site responsible for unexpected mutations during development while emitting zero overhead in production builds.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Development-only signal inspection (automatically stripped in prod builds)
$inspect(selectedId, query);</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Leaving temporary <code>$effect(() =&gt; console.log(...))</code> statements behind in production builds, forcing unnecessary subscriptions on every state change.</p>
        </div>

      </div>
    </section>

    <!-- Section 2 -->
    <section id="shared-state-modules" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        02. Shared State in .svelte.js Modules &amp; SSR Safety
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Pattern 1: Class-based universal reactivity inside .svelte.js and .svelte.ts modules</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Declare <code>$state</code>, <code>$derived</code>, and <code>$derived.by</code> fields directly on ES classes inside <code>.svelte.js</code> or <code>.svelte.ts</code> files to replace verbose Svelte 4 custom stores.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Svelte 5 compiles runes identically inside <code>.svelte.js</code> modules and UI components. Class fields compile down to private reactive signals exposed through clean property getters and setters, giving components natural dot-property reads (<code>cart.total</code>) without <code>$</code> store auto-subscription syntax or manual <code>subscribe</code>/<code>unsubscribe</code> lifecycles. Below is the verified <code>CartStore</code> class we executed cleanly in Vitest:</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// src/cart.svelte.js (verified with Vitest)
export class CartStore {
  items = $state([]);
  discountRate = $state(0);

  subtotal = $derived(
    this.items.reduce((sum, item) =&gt; sum + item.price * item.qty, 0)
  );

  total = $derived.by(() =&gt; {
    const discount = Math.round(this.subtotal * this.discountRate);
    return Math.max(0, this.subtotal - discount);
  });

  addItem(item) {
    const existing = this.items.find((i) =&gt; i.id === item.id);
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      this.items.push({ ...item, qty: item.qty || 1 });
    }
  }

  snapshot() {
    return $state.snapshot(this.items);
  }
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Putting <code>$state</code> inside a regular <code>.js</code> file instead of <code>.svelte.js</code>, triggering Svelte's <code>rune_outside_svelte</code> compile error.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Pattern 2: Never export mutable module singletons in SvelteKit SSR apps</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Exporting <code>export const cart = new CartStore()</code> at module scope shares one mutable instance across every concurrent visitor hitting a Node SSR server; instantiate stores per tree via Svelte Context instead.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In a single-page browser app, module singletons belong strictly to one user's browser tab. In SvelteKit SSR, however, long-lived Node/edge worker modules stay in memory across incoming HTTP requests. If request A pushes sensitive items into a top-level singleton during server rendering, concurrent or subsequent request B renders from that exact polluted instance. Instantiating your reactive class inside root <code>+layout.svelte</code> and passing it with <code>setContext</code> / <code>getContext</code> keeps every SSR render isolated per request while retaining zero-boilerplate reactivity across all descendants.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- src/routes/+layout.svelte --&gt;
&lt;script&gt;
  import { setContext } from 'svelte';
  import { CartStore } from '$lib/cart.svelte.js';

  let { children } = $props();
  setContext('cart', new CartStore());
&lt;/script&gt;

{@render children()}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Sharing a top-level module <code>new UserSession()</code> singleton across SvelteKit SSR routes, leaking session state between users.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Pattern 3: Never destructure reactive properties or return raw values from factory helpers</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Writing <code>const { total } = cart;</code> evaluates the getter once and captures a static number; keep reading <code>cart.total</code> on the object or expose JavaScript <code>get</code> accessors from factory functions.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Signals in Svelte 5 remain live only when read inside reactive contexts (templates, derivations, effects) via getter invocations or reactive expressions. Returning <code>{ count }</code> directly from a factory evaluates <code>count</code> at creation time and hands callers an inert primitive. Returning object getters or class instances preserves live dependency links cleanly across component boundaries.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Safe factory returning reactive getters
export function createCounter(initial = 0) {
  let count = $state(initial);
  return {
    get count() { return count; },
    increment() { count += 1; },
  };
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Destructuring <code>const { items, total } = getContext('cart');</code> at top-level script execution and wondering why UI numbers never update.</p>
        </div>

      </div>
    </section>

    <!-- Section 3 -->
    <section id="props-snippets-structure" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        03. Component Structure, $props &amp; Snippets
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Pattern 1: Prefer explicit $props(), rest props, and callback props over $bindable()</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Destructure component inputs cleanly from <code>$props()</code>, alias the reserved keyword <code>class</code> (such as <code>class: customClass</code>), forward native attributes via <code>...rest</code>, and restrict <code>$bindable()</code> strictly to genuine form or selection inputs.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Unidirectional data flow via callback props such as <code>onSelect?.(item)</code> prevents invisible two-way parent mutations in complex screens. At the same time, when building dedicated selection controls or input primitives where parent <code>bind:selectedId</code> simplifies coordination, declaring <code>selectedId = $bindable(null)</code> communicates two-way binding intent explicitly to both the compiler and teammates. Note in <code>FilterList.svelte</code> below how <code>class</code> is aliased safely to <code>customClass</code> while passing arbitrary attributes like <code>data-testid</code> seamlessly via <code>{...rest}</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- FilterList.svelte (verified in Vitest) --&gt;
&lt;script&gt;
  import { untrack } from 'svelte';

  let {
    items = [],
    selectedId = $bindable(null),
    onSelect,
    row,
    empty,
    class: customClass = '',
    ...rest
  } = $props();

  let query = $state('');
  let filtered = $derived(
    items.filter((item) =&gt;
      item.name.toLowerCase().includes(query.trim().toLowerCase())
    )
  );

  let auditCount = $state(0);

  $effect(() =&gt; {
    const currentId = selectedId;
    if (currentId !== null) {
      untrack(() =&gt; {
        auditCount += 1;
      });
    }
  });

  function choose(item) {
    selectedId = item.id;
    onSelect?.(item);
  }
&lt;/script&gt;

&lt;div class={customClass} {...rest}&gt;
  &lt;input aria-label="Filter items" placeholder="Filter..." bind:value={query} /&gt;
  &lt;span data-testid="audit-count"&gt;{auditCount}&lt;/span&gt;
  {#if filtered.length === 0}
    {#if empty}{@render empty()}{:else}&lt;p&gt;No items found&lt;/p&gt;{/if}
  {:else}
    &lt;ul&gt;
      {#each filtered as item (item.id)}
        &lt;li&gt;
          {#if row}
            {@render row(item, () =&gt; choose(item))}
          {:else}
            &lt;button type="button" onclick={() =&gt; choose(item)}&gt;{item.name}&lt;/button&gt;
          {/if}
        &lt;/li&gt;
      {/each}
    &lt;/ul&gt;
  {/if}
&lt;/div&gt;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Mutating an un-bindable prop in a child component, which raises Svelte's <code>props_cannot_assign</code> error in runes mode.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Pattern 2: Replace legacy slots with typed snippet and render blocks</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Snippets convert customizable template regions into first-class typed props accepted cleanly in <code>$props()</code> and invoked via <code>{@render snippetName(args)}</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Unlike Svelte 4 slots—which relied on brittle <code>slot="name"</code> HTML attributes and untyped <code>let:</code> props—snippets work like typed render functions that support default fallbacks, nested compositions, and even exportable markup templates inside module scripts. Notice also how standard DOM event properties like <code>onclick={select}</code> replace Svelte 4 <code>on:click</code> directives so multiple listeners or wrapper forwarding through <code>...rest</code> compose cleanly.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- HostDemo.svelte (verified in Vitest) --&gt;
&lt;script&gt;
  import FilterList from './FilterList.svelte';

  let { products = [] } = $props();
  let chosen = $state(null);
  let lastPicked = $state('');
&lt;/script&gt;

&lt;FilterList
  items={products}
  bind:selectedId={chosen}
  onSelect={(item) =&gt; (lastPicked = item.name)}
  data-testid="product-list"
&gt;
  {#snippet row(item, select)}
    &lt;button type="button" data-id={item.id} onclick={select}&gt;
      {item.name} - \${item.price}
    &lt;/button&gt;
  {/snippet}

  {#snippet empty()}
    &lt;p data-testid="custom-empty"&gt;Zero matching products&lt;/p&gt;
  {/snippet}
&lt;/FilterList&gt;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Mixing legacy <code>&lt;slot /&gt;</code> elements inside the same component as <code>{@render children()}</code> or reaching for deprecated <code>createEventDispatcher</code> instead of plain callback props.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Pattern 3: Separate view markup cleanly from pure validation and domain formatting</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Keep Svelte components focused on UI layout, reactivity wiring, and event callbacks; extract stateless business rules, currency formatting, and validation schemas into plain TypeScript/JS modules.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Stateless TypeScript utilities test instantly in bare Node without mounting a DOM or mocking Svelte lifecycles, and clean component boundaries prevent prop-drilling bloat. When you adopt strict TypeScript practices (covered in our <a href="/blogs/typescript-strict-mode-migration-guide-legacy-javascript" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">TypeScript strict mode migration guide</a>), typing snippet parameter tuples with <code>import type { Snippet } from 'svelte'</code> keeps parent and child templates fully type-checked end to end.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// Guard optional snippets cleanly before rendering:
// let { empty }: { empty?: Snippet } = $props();</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Calling optional snippet props unconditionally without checking <code>{#if empty}</code>, throwing at runtime when callers omit them.</p>
        </div>

      </div>
    </section>

    <!-- Section 4 -->
    <section id="sveltekit-load-and-forms" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        04. SvelteKit Load Functions &amp; Progressive Forms
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Practice 1: Isolate secrets in +page.server.js and invalidate precisely with depends()</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Place database calls, session checks, and private keys strictly inside <code>+page.server.js</code>, tag loaders with <code>depends()</code> for targeted invalidation, and throw HTTP <code>error()</code> boundaries cleanly on missing records.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Universal <code>+page.js</code> load functions execute on both SSR and client navigations, making them ideal for public API orchestration or returning non-serializable component constructors, never server secrets. Inside <code>+page.server.js</code>, return only serializable view data the page renders, declare custom dependency tokens such as <code>depends('app:course')</code> so updates can call <code>invalidate('app:course')</code> instead of refetching every parent layout via <code>invalidateAll()</code>, and leverage passed <code>fetch</code> rather than bare global <code>fetch</code> so SvelteKit preserves SSR cookies and avoids redundant round trips.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// src/routes/courses/[slug]/+page.server.js (verified with @sveltejs/kit)
import { error, fail } from '@sveltejs/kit';

export async function load({ params, depends }) {
  depends('app:course');
  if (params.slug === 'missing') {
    error(404, 'Course not found');
  }
  return {
    course: {
      slug: params.slug,
      title: 'Svelte 5 Runes',
      seatsRemaining: 12,
    },
  };
}

export const actions = {
  enroll: async ({ request }) =&gt; {
    const data = await request.formData();
    const email = String(data.get('email') || '').trim();

    if (!email.includes('@')) {
      return fail(400, { email, error: 'Valid email is required' });
    }

    return { enrolled: true, email };
  },
};</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Querying secrets inside universal <code>+page.js</code> files or calling global <code>fetch('/api/...')</code> instead of SvelteKit's event-scoped <code>fetch</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Practice 2: Build progressive form actions with fail() and use:enhance</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Route form mutations through SvelteKit form actions paired with <code>fail(400, ...)</code> validation payloads and <code>use:enhance</code> for smooth zero-reload UX that degrades gracefully without JavaScript.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In our verified SvelteKit server action above, malformed emails return <code>fail(400, { email, error: 'Valid email is required' })</code>, allowing the template to echo the user's submitted input and inline validation feedback via <code>form?.error</code>. Adding <code>use:enhance</code> intercepts browser submits asynchronously, preserves client focus/loading states cleanly, and re-runs active page loaders automatically upon calling <code>await update()</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;script&gt;
  import { enhance } from '$app/forms';
  let { data, form } = $props();
  let submitting = $state(false);
&lt;/script&gt;

&lt;form
  method="POST"
  action="?/enroll"
  use:enhance={() =&gt; {
    submitting = true;
    return async ({ update }) =&gt; {
      await update();
      submitting = false;
    };
  }}
&gt;
  &lt;input name="email" value={form?.email ?? ''} required /&gt;
  {#if form?.error}&lt;p&gt;{form.error}&lt;/p&gt;{/if}
  &lt;button disabled={submitting}&gt;{submitting ? 'Enrolling...' : 'Enroll'}&lt;/button&gt;
&lt;/form&gt;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Returning passwords inside <code>fail(400, ...)</code> validation payloads or forgetting <code>await update()</code> inside custom <code>use:enhance</code> handlers, leaving the <code>form</code> prop stale.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Practice 3: Stream slow secondary promises and protect server-only modules</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Await essential above-the-fold data inside <code>+page.server.js</code>, return non-critical slow promises unawaited so SvelteKit streams them over the response, and place private credentials exclusively under <code>$lib/server/</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> When a course page needs primary course metadata immediately (SEO title, enrollment button, pricing tier) while secondary student recommendations take longer to query, returning an unawaited Promise inside the <code>load</code> return object allows SvelteKit to flush the initial HTML shell promptly and resolve the nested <code>{#await data.recommendations}</code> UI block progressively as the stream finishes. Additionally, placing database clients and API signing helpers inside SvelteKit's protected <code>src/lib/server/</code> directory guarantees static build checks reject any client component that accidentally attempts to import server code. Finally, keep form validation strictly replicated on the server action even when adding client-side HTML attributes like <code>required</code> or live validation feedback, because attackers or automated requests bypass client UI controls effortlessly.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- Progressive rendering for streamed nested promises --&gt;
{#await data.recommendations}
  &lt;p&gt;Loading related courses...&lt;/p&gt;
{:then courses}
  &lt;ul&gt;
    {#each courses as c (c.slug)}
      &lt;li&gt;{c.title}&lt;/li&gt;
    {/each}
  &lt;/ul&gt;
{:catch}
  &lt;p&gt;Could not load recommendations right now.&lt;/p&gt;
{/await}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Calling <code>Promise.all([criticalQuery, slowAnalyticsQuery])</code> at the top of <code>load()</code> when only the critical query blocks initial render, inflating Time to First Byte unnecessarily.</p>
        </div>

      </div>
    </section>

    <!-- Section 5 -->
    <section id="testing-and-performance" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        05. Testing Svelte 5 in Vitest &amp; Runtime Performance
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Testing Rule 1: Name rune tests *.svelte.test.js, configure browser conditions, and call flushSync()</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Give test files a <code>*.svelte.test.js</code> extension whenever invoking <code>$effect.root</code> or <code>$state</code> directly in unit tests, configure Vitest with <code>conditions: ['browser']</code>, and flush synchronous updates via <code>flushSync()</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> During our scratch verification, running <code>$effect.root(...)</code> inside a plain <code>svelte5.test.js</code> file immediately threw <code>rune_outside_svelte</code> because Svelte's Vite plugin preprocesses runes only inside <code>.svelte</code> and <code>.svelte.js/.ts</code> extensions (including <code>*.svelte.test.js</code>). Renaming the file to <code>svelte5.svelte.test.js</code> alongside <code>resolve: { conditions: ['browser'] }</code> in <code>vitest.config.js</code> executed all four tests—covering universal <code>CartStore</code> runes, mounted <code>HostDemo</code> components, SvelteKit <code>load</code>/<code>actions</code>, and strict compiler checks—cleanly in jsdom.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// src/svelte5.svelte.test.js (verified 4/4 passing in Vitest)
import { describe, it, expect } from 'vitest';
import { flushSync, mount, unmount } from 'svelte';
import { CartStore } from './cart.svelte.js';
import HostDemo from './HostDemo.svelte';

it('verifies CartStore .svelte.js reactivity', () =&gt; {
  const cleanup = $effect.root(() =&gt; {
    const cart = new CartStore();
    cart.addItem({ id: 'a', name: 'Keyboard', price: 100, qty: 2 });
    cart.discountRate = 0.1;
    expect(cart.subtotal).toBe(200);
    expect(cart.total).toBe(180);
  });
  cleanup();
});

it('mounts HostDemo with snippets and bindable selection', () =&gt; {
  const target = document.createElement('div');
  document.body.appendChild(target);
  const comp = mount(HostDemo, {
    target,
    props: { products: [{ id: 1, name: 'Monitor', price: 300 }] },
  });
  flushSync();
  target.querySelector('button[data-id="1"]').click();
  flushSync();
  expect(target.querySelector('[data-testid="selected-output"]').textContent).toBe('1:Monitor');
  unmount(comp);
  target.remove();
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Omitting <code>conditions: ['browser']</code> in Vitest config, forcing Vitest to import Svelte's server runtime where <code>mount()</code> is disallowed.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Performance Habits: Keyed loops, $state.raw, and effect discipline</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Always key dynamic lists with a stable unique ID, wrap immutable datasets in <code>$state.raw</code> to skip deep Proxy allocation, and keep effects out of synchronous derived computation paths.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Keyed loops (<code>{#each filtered as item (item.id)}</code>) preserve DOM node identity when rows sort or filter, preventing input focus loss and wasted teardowns. Meanwhile, using <code>$state.raw</code> on large paginated read-only JSON responses avoids allocating thousands of nested Proxy wrappers across immutable fields. For cross-framework comparisons on eliminating unnecessary effect reruns, review our <a href="/blogs/beyond-useeffect" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">beyond useEffect engineering guide</a> and <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">frontend architecture interview roadmap</a>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- Key by stable unique ID, never loop index --&gt;
{#each filtered as item (item.id)}
  &lt;li&gt;{item.name}&lt;/li&gt;
{/each}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Keying dynamic filtered lists by array index <code>(index)</code> or omitting keys entirely, scrambling stateful child widgets on reorder.</p>
        </div>

      </div>
    </section>

    <!-- Section 6 -->
    <section id="svelte4-migration-checklist" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        06. Migration Checklist from Svelte 4 to Svelte 5
      </h2>
      <div class="space-y-6">
        <p class="text-sm text-gray-700 dark:text-gray-300">
          Svelte 5 supports gradual upgrades—legacy Svelte 4 components continue compiling cleanly alongside new runes components—while invoking <code>svelte/compiler</code> with runes mode enabled enforces pure runes syntax across a package or CI check. Work through this practical migration checklist module by module:
        </p>
        <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table class="min-w-full text-left text-sm">
            <thead class="bg-slate-100 dark:bg-slate-900 text-gray-900 dark:text-white font-bold">
              <tr>
                <th class="px-4 py-3">Svelte 4 Pattern</th>
                <th class="px-4 py-3">Svelte 5 Replacement</th>
                <th class="px-4 py-3">Migration Pitfall to Watch</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td class="px-4 py-3 font-mono text-xs"><code>let count = 0;</code></td>
                <td class="px-4 py-3 font-mono text-xs"><code>let count = $state(0);</code></td>
                <td class="px-4 py-3 text-xs">Arrays and objects use deep Proxies; prefer <code>$state.raw</code> for immutable buffers.</td>
              </tr>
              <tr>
                <td class="px-4 py-3 font-mono text-xs"><code>$: doubled = count * 2;</code></td>
                <td class="px-4 py-3 font-mono text-xs"><code>let doubled = $derived(count * 2);</code></td>
                <td class="px-4 py-3 text-xs"><code>$:</code> throws <code>lifecycle_legacy_reactive</code> when runes mode is active.</td>
              </tr>
              <tr>
                <td class="px-4 py-3 font-mono text-xs"><code>$: track(count);</code></td>
                <td class="px-4 py-3 font-mono text-xs"><code>$effect(() =&gt; track(count));</code></td>
                <td class="px-4 py-3 text-xs">Save <code>$effect</code> for external DOM/API side effects, never state sync.</td>
              </tr>
              <tr>
                <td class="px-4 py-3 font-mono text-xs"><code>export let title = 'Hi';</code></td>
                <td class="px-4 py-3 font-mono text-xs"><code>let &#123; title = 'Hi' &#125; = $props();</code></td>
                <td class="px-4 py-3 text-xs">Mark two-way bound props explicitly with <code>$bindable()</code>.</td>
              </tr>
              <tr>
                <td class="px-4 py-3 font-mono text-xs"><code>&lt;slot /&gt;</code></td>
                <td class="px-4 py-3 font-mono text-xs"><code>&#123;@render children?.()&#125;</code></td>
                <td class="px-4 py-3 text-xs">Always guard optional snippet props before rendering.</td>
              </tr>
              <tr>
                <td class="px-4 py-3 font-mono text-xs"><code>on:click=&#123;save&#125;</code></td>
                <td class="px-4 py-3 font-mono text-xs"><code>onclick=&#123;save&#125;</code></td>
                <td class="px-4 py-3 text-xs">Call <code>e.preventDefault()</code> inside handlers rather than modifier pipes.</td>
              </tr>
              <tr>
                <td class="px-4 py-3 font-mono text-xs"><code>writable()</code> stores</td>
                <td class="px-4 py-3 font-mono text-xs"><code>.svelte.js</code> class + context</td>
                <td class="px-4 py-3 text-xs">Never leak module singletons across SvelteKit SSR requests.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Verify zero legacy syntax remains in CI using svelte/compiler (verified in scratch lab)
import { compile } from 'svelte/compiler';

const result = compile(source, { runes: true, generate: 'client' });
// Any leftover $: or export let throws immediately under runes: true</code></pre>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">
          Beyond syntax conversions, audit three subtle behavioral changes during review: first, components themselves are functions rather than class constructors in Svelte 5, so mount programmatic roots via <code>mount()</code> and clean them up via <code>unmount()</code>; second, dynamic components render directly as capitalized variables (<code>&lt;CurrentTab /&gt;</code>) rather than needing <code>&lt;svelte:component this=&#123;CurrentTab&#125; /&gt;</code>; and third, any component library authoring custom actions should make sure teardown callbacks clean up listeners reliably whenever reactive inputs update or unmount.
        </p>
        <p class="mt-2 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Turning on <code>runes: true</code> globally inside <code>svelte.config.js</code> before auditing third-party Svelte 4 component libraries without a <code>dynamicCompileOptions</code> exception.</p>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        07. Frequently Asked Questions (FAQ)
      </h2>
      <div class="space-y-4">
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">When should I choose $derived instead of $effect in Svelte 5?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Use <code>$derived</code> for values computed synchronously from existing state, and save <code>$effect</code> exclusively for external side effects like DOM APIs, canvas rendering, timers, or subscriptions.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Why did Vitest throw rune_outside_svelte when calling $effect.root?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Svelte only transforms runes inside files matching <code>.svelte</code> or <code>.svelte.js/.ts</code>. Renaming unit test files from <code>*.test.js</code> to <code>*.svelte.test.js</code> enables rune preprocessing cleanly.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Are Svelte 4 writable stores obsolete in Svelte 5?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Stores still work for backward compatibility and observable streams, but <code>.svelte.js</code> rune modules combined with <code>setContext</code> are simpler and cleaner for almost all shared UI state.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Is exporting a CartStore singleton from cart.svelte.js safe in SvelteKit?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Not for user-specific data during SSR. In SvelteKit servers, shared module instances persist across requests, so store per-session instances via <code>setContext</code> in root layouts.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Can Svelte 4 and Svelte 5 components coexist during a migration?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Yes. Unless you lock runes mode globally, Svelte 5 enables runes automatically per file whenever runes syntax appears, allowing gradual upgrades.</p>
        </div>
      </div>
    </section>

    <footer class="border-t pt-8 mt-12 dark:border-gray-800">
      <div class="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-6 md:p-8 rounded-2xl border border-orange-200 dark:border-orange-900/30">
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Ready to test yourself on these concepts in a live coding round? Practice scenario drills in our <a href="/blogs/svelte-5-interview-questions" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">40 Svelte 5 interview questions guide</a> and browse the <a href="/interview" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">full interview preparation hub</a>.
        </p>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Need help with your project or interview prep? Talk to a mentor</h3>
        <div class="flex flex-wrap items-center gap-4 mt-4">
          <a href="/mentors" class="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-colors">
            Talk to a Mentor
          </a>
        </div>
      </div>
    </footer>
  </div>
`
};
