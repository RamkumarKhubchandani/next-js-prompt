export const svelte5BestPractices = {
  title: "Svelte 5 Best Practices: Runes, State, Components & SvelteKit",
  description: "Practical Svelte 5 rules for runes, shared state, component design, testing, and SvelteKit apps with runnable Do and Don't code examples.",
  slug: "svelte-5-best-practices",
  publishedAt: "2026-12-12T17:16:00+05:30",
  createdAt: "2026-12-12T17:16:00+05:30",
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "18 min read",
  difficulty: "Intermediate",
  image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2564&auto=format&fit=crop",
  tags: ["Svelte", "Svelte 5", "SvelteKit", "Runes", "Best Practices", "Frontend"],
  keywords: [
    "svelte best practices",
    "svelte 5 best practices",
    "svelte 5 runes best practices",
    "sveltekit best practices",
    "svelte $state $derived $effect",
    "svelte project structure"
  ],
  toc: [
    { id: "runes-state-best-practices", label: "01. Runes & Shared State (Practices 1-4)" },
    { id: "component-design-best-practices", label: "02. Components, Props & Snippets (Practices 5-8)" },
    { id: "sveltekit-best-practices", label: "03. SvelteKit Load, Forms & Secrets (Practices 9-11)" },
    { id: "performance-a11y-testing-migration", label: "04. Performance, Accessibility, Testing & Migration (Practices 12-15)" },
    { id: "complete-booking-outline", label: "05. Complete Example Project Outline: Booking Feature" },
    { id: "faq", label: "06. Frequently Asked Questions (FAQ)" }
  ],
  content: `
  <div class="space-y-12 font-sans text-gray-800 dark:text-gray-200">
    <header class="border-l-8 border-orange-500 bg-orange-50 dark:bg-orange-950/20 pl-8 py-6 mb-8 rounded-r-2xl shadow-sm">
      <h1 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-3">
        Svelte 5 Best Practices: Runes, State, Components &amp; SvelteKit
      </h1>
      <p class="text-xs font-mono uppercase tracking-wider text-orange-700 dark:text-orange-300 mb-3">
        Tested with Svelte 5, SvelteKit 2, Vitest 3.2.7, @testing-library/svelte, Node v22.13.1
      </p>
      <p class="text-base text-orange-950 dark:text-orange-200 font-normal leading-relaxed">
        Every component, <code>.svelte.js</code> store, SvelteKit loader, and <code>@testing-library/svelte</code> test below was executed directly in a live Svelte 5 verification suite. Follow these 15 concrete engineering rules to keep signal graphs minimal, server renders safe, and component trees predictable. If you are preparing for technical interviews alongside production work, read our companion <a href="/blogs/svelte-5-interview-questions" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">40 Svelte 5 interview questions guide</a>, <a href="/blogs/react-vs-signals" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">React vs Signals breakdown</a>, and the <a href="/interview/javascript" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">JavaScript interview hub</a>.
      </p>
    </header>

    <!-- 01. Runes & Shared State -->
    <section class="space-y-10">
      <h2 id="runes-state-best-practices" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        01. Runes &amp; Shared State (Practices 1-4)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">1. Prefer $derived over $effect for computed values; use $effect only for external side effects</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Compute every synchronous value declaratively with <code>$derived</code> or <code>$derived.by</code>, and reserve <code>$effect</code> exclusively for syncing external imperative APIs like canvases, timers, focus, or WebSockets.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  import { untrack } from 'svelte';
  let { maxSeats = 5, selectedId = null } = $props();
  let guestCount = $state(1);
  let remaining = $derived(Math.max(0, maxSeats - guestCount));
  let auditCount = $state(0);

  // Legitimate side effect: sync external tracker safely with untrack
  $effect(() =&gt; {
    const id = selectedId;
    if (id !== null) untrack(() =&gt; { auditCount += 1; });
  });
&lt;/script&gt;</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  let { maxSeats = 5 } = $props();
  let guestCount = $state(1);
  let remaining = $state(4);

  // Anti-pattern: skips SSR and adds an extra update pass
  $effect(() =&gt; {
    remaining = Math.max(0, maxSeats - guestCount);
  });
&lt;/script&gt;</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Svelte 5 compiles <code>$derived</code> into lazy, memoized signal nodes inside the dependency graph. Whenever <code>guestCount</code> or <code>maxSeats</code> changes, Svelte marks <code>remaining</code> dirty synchronously and recomputes it once—only if read by a template or active effect—while producing identical values during SSR HTML generation. By contrast, <code>$effect</code> does not execute on the server at all, runs asynchronously after DOM patches settle, and introduces subtle tearing if another reactive read inspects stale writable state beforehand. When a true external side effect needs to increment diagnostic counters without creating an infinite loop (<code>effect_update_depth_exceeded</code>), wrap the write inside <code>untrack()</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">2. Never use $effect to sync state you can derive or reset in events</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Filter lists, format totals, and transform props directly with <code>$derived</code>, and execute user mutations directly inside event handlers rather than watching state changes in an effect.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  let { items = [] } = $props();
  let query = $state('');
  let filtered = $derived(
    items.filter((i) =&gt; i.name.toLowerCase().includes(query.trim().toLowerCase()))
  );
&lt;/script&gt;</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  let { items = [] } = $props();
  let query = $state('');
  let filtered = $state([]);

  $effect(() =&gt; {
    filtered = items.filter((i) =&gt; i.name.includes(query));
  });
&lt;/script&gt;</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Mirroring props or search criteria into duplicate writable <code>$state</code> via <code>$effect</code> doubles source-of-truth bookkeeping, forces extra post-render reconciliation passes, and breaks SSR rendering of filtered results. Even more importantly, performing network mutations inside effects whenever state mutates obscures when writes fire—for example accidentally firing saves on initial mount. Put discrete user actions inside <code>onclick</code> or <code>onsubmit</code> callbacks, wrap async search inside an inner <code>AbortController</code> if debouncing/fetching, and use <code>{#key item.id}</code> when switching entities cleanly resets child editor drafts.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">3. Use deep $state for mutable collections and $state.raw for immutable payloads</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Use <code>$state</code> when mutating nested fields or pushing array items directly, choose <code>$state.raw</code> for large read-only datasets reassigned wholesale, and call <code>$state.snapshot</code> before serializing proxies externally.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Fine-grained deep Proxy for interactive form items:
let bookings = $state([{ id: 1, guests: 2 }]);
bookings.push({ id: 2, guests: 3 });

// Shallow signal for large immutable API rows (reassign reference):
let auditRows = $state.raw([]);
auditRows = await fetchRows();

// Clean plain clone for IndexedDB, postMessage, or equality checks:
const plain = $state.snapshot(bookings);</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Nested mutation on $state.raw silently skips UI updates:
let auditRows = $state.raw([{ id: 1, status: 'open' }]);
auditRows[0].status = 'closed'; // Ignored!

// Passing deep Proxy straight to structuredClone throws DataCloneError:
structuredClone(bookings);</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Deep <code>$state</code> wraps plain objects and arrays recursively in JavaScript Proxies, allowing ergonomic operations like <code>bookings.push(...)</code> or <code>booking.guests += 1</code> to surgically update only DOM text bound to those fields. However, creating recursive Proxies for 10,000 read-only analytics rows or binary chart datasets wastes memory, so <code>$state.raw</code> gives pure shallow reference tracking. Finally, remember that browser APIs such as <code>structuredClone</code>, Web Workers, and third-party logging SDKs reject Proxy objects unless unwrapped cleanly via <code>$state.snapshot()</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">4. Encapsulate shared state in .svelte.js classes or getters; never export reassigned primitives</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Organize shared reactive state inside <code>.svelte.js</code> or <code>.svelte.ts</code> modules using classes with <code>$state</code>/<code>$derived</code> fields (or getter-returning factory objects), and inject request-scoped instances through Svelte Context in SSR apps.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// src/lib/stores/cart.svelte.js (verified in Vitest)
export class CartStore {
  items = $state([]);
  discountRate = $state(0);
  subtotal = $derived(this.items.reduce((s, i) =&gt; s + i.price * i.qty, 0));
  total = $derived.by(() =&gt; Math.max(0, this.subtotal - Math.round(this.subtotal * this.discountRate)));
  addItem(item) { this.items.push(item); }
}</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Compiler error &amp; stale bindings: cannot export reassigned $state primitives
export let count = $state(0);
export function inc() { count += 1; }

// And in SvelteKit SSR: never share user singletons at module scope!
export const userCart = new CartStore();</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> JavaScript module exports are read-only live bindings to importing consumers unless wrapped behind object properties or getters; exporting a bare reassigned <code>$state</code> variable fails compilation. Class instances inside <code>.svelte.js</code> compile public fields directly into fine-grained signal getters and setters, while factory helpers work smoothly as long as callers do not destructure primitive values (<code>const { count } = store</code> snapshots a static value). Crucially, in SvelteKit SSR servers, top-level module singletons persist across users hitting the Node process—so bind per-request stores with <code>setContext('cart', new CartStore())</code> inside root <code>+layout.svelte</code>.</p>
      </div>
    </section>

    <!-- 02. Components, Props & Snippets -->
    <section class="space-y-10">
      <h2 id="component-design-best-practices" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        02. Components, Props &amp; Snippets (Practices 5-8)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">5. Use $props() with defaults cleanly and keep $bindable() rare</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Destructure component inputs from <code>$props()</code> with explicit defaults, forward HTML attributes via <code>...rest</code>, and restrict <code>$bindable()</code> strictly to dedicated input or selection controls where two-way sync simplifies parent wiring.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  let {
    items = [],
    selectedId = $bindable(null),
    onSelect,
    class: customClass = '',
    ...rest
  } = $props();
&lt;/script&gt;</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  // Don't mutate non-bindable props or overuse $bindable everywhere
  let { items, filterTerm } = $props();
  function clear() { filterTerm = ''; } // Throws props_cannot_assign!
&lt;/script&gt;</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> In Svelte 4, mutating any <code>export let</code> prop silently diverged child state from parent state unless bound explicitly. Svelte 5 rejects child writes to ordinary props unless the parent and child opt in via <code>$bindable()</code>. Keeping two-way binding rare avoids spaghetti state flow across mid-level layout containers where any child could mutate ancestor filters unexpectedly. Default to top-down props plus optional callbacks like <code>onSelect?.(item)</code>, alias reserved JavaScript words such as <code>class: customClass</code>, and spread <code>{...rest}</code> onto the outer wrapper element for clean accessibility attributes.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">6. Replace legacy slots with typed snippets passed via props</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Author customizable template sections with <code>{#snippet}</code> and invoke them inside <code>{#if row}{@render row(item)}{/if}</code> guards instead of legacy <code>&lt;slot&gt;</code> tags.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;!-- Parent passing named snippet with typed item parameter --&gt;
&lt;BookingCard maxSeats={6}&gt;
  {#snippet row(booking)}
    &lt;span&gt;Confirmed #{booking.id} ({booking.guests} guests)&lt;/span&gt;
  {/snippet}
&lt;/BookingCard&gt;</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;!-- Deprecated slot="row" + let:prop pattern --&gt;
&lt;BookingCard&gt;
  &lt;div slot="row" let:booking&gt;{booking.id}&lt;/div&gt;
&lt;/BookingCard&gt;</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Legacy slots required awkward <code>slot="name"</code> HTML attributes, forced wrapper nodes even when only styling inline elements, and lacked strict TypeScript inference on <code>let:</code> slot props. Snippets unify content projection into standard props accepted in <code>$props()</code>—with default <code>children</code> representing content directly inside component tags. Inside TypeScript components, typing optional custom regions with <code>Snippet&lt;[Booking]&gt;</code> verifies argument shapes across parent and child callers at compile time. Always guard optional snippet renders with <code>{#if row}</code> so omitting them never throws.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">7. Handle events via standard onclick attributes and callback props—not createEventDispatcher</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Attach standard DOM event properties like <code>onclick</code> and <code>onsubmit</code> directly on elements, pass plain callback props to children, and avoid deprecated <code>on:click</code> directives or <code>createEventDispatcher</code>.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  let { onBook } = $props();
  function submitBooking(e) {
    e.preventDefault();
    onBook?.({ confirmed: true });
  }
&lt;/script&gt;
&lt;form onsubmit={submitBooking}&gt;
  &lt;button type="submit"&gt;Reserve Seat&lt;/button&gt;
&lt;/form&gt;</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;script&gt;
  import { createEventDispatcher } from 'svelte';
  const dispatch = createEventDispatcher();
&lt;/script&gt;
&lt;form on:submit|preventDefault={() =&gt; dispatch('book')}&gt;
  &lt;button type="submit"&gt;Reserve Seat&lt;/button&gt;
&lt;/form&gt;</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Component events in Svelte 4 relied on runtime <code>CustomEvent</code> wrappers created through <code>createEventDispatcher</code>, losing ergonomic forwarding through <code>...rest</code> props and hiding required arguments from TypeScript unless teams duplicated manual interfaces. Standard <code>onclick</code>/<code>onsubmit</code> HTML attributes and plain callback props behave identically to native DOM handlers, forward cleanly when wrapping third-party buttons, and support explicit <code>e.preventDefault()</code> calls directly inside handler bodies rather than custom directive pipes.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">8. Keep components focused and structure SvelteKit folders by domain</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Extract validation and data mapping out of <code>.svelte</code> files into plain TypeScript utilities under <code>$lib/</code>, isolate server code under <code>$lib/server/</code>, and keep route directories lean.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-text">src/
  lib/
    components/    # Focused UI components (&lt;200 lines each)
    stores/        # .svelte.js reactive classes
    server/        # DB clients &amp; auth helpers (server-only!)
  routes/
    +layout.svelte
    bookings/[slug]/
      +page.server.js
      +page.svelte</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-text">src/
  components/GodBookingDashboard800Lines.svelte
  utils/dbClientOutsideServerDir.js  # Risk of leaking into client chunk</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Large single-file components cramming API calls, domain math, validation rules, and deeply nested markup become slow to reason about and awkward to unit-test. Keeping UI components focused on signal wiring, presentation, and callbacks—while pushing formatting, pricing, and validation schemas into pure TypeScript helpers (see our <a href="/blogs/typescript-strict-mode-migration-guide-legacy-javascript" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">TypeScript strict mode guide</a>)—makes business rules testable in bare Node. Furthermore, putting server-only database drivers inside <code>src/lib/server/</code> enlists SvelteKit's build-time leakage check automatically.</p>
      </div>
    </section>

    <!-- 03. SvelteKit Load, Forms & Secrets -->
    <section class="space-y-10">
      <h2 id="sveltekit-best-practices" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        03. SvelteKit Load, Forms &amp; Secrets (Practices 9-11)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">9. Separate +page.server.js from universal load, trim payloads, and throw error() cleanly</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Put database queries and session reads in <code>+page.server.js</code>, return only the fields the UI actually renders, declare <code>depends()</code> keys for surgical reloads, and invoke SvelteKit's <code>error(404, ...)</code> cleanly.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Verified with @sveltejs/kit
import { error } from '@sveltejs/kit';

export async function load({ params, depends }) {
  depends('app:course');
  if (params.slug === 'missing') error(404, 'Course not found');
  return {
    course: { slug: params.slug, title: 'Svelte 5 Runes', seatsRemaining: 12 },
  };
}</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Don't dump raw user DB records or return null silently on missing routes
export async function load({ params }) {
  const row = await db.findCourse(params.slug);
  return { row }; // Leaks internal tokens + returns HTTP 200 for missing slug!
}</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Universal <code>+page.js</code> loaders execute both during SSR and inside the browser on client navigation—use them only for public API composition or non-serializable values like dynamic component imports. Everything returned from <code>+page.server.js</code> is serialized into SSR HTML hydration payloads, so returning unprojected ORM records exposes sensitive columns and bloats HTML size. Use <code>depends('app:course')</code> for targeted <code>invalidate('app:course')</code> calls, stream slow secondary promises unawaited where appropriate, and throw <code>error(404, ...)</code> rather than rendering soft 200 error banners.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">10. Use SvelteKit form actions with fail(400) and progressive use:enhance</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Back forms with named server <code>actions</code> returning <code>fail(400, ...)</code> validation state, and enhance forms with <code>use:enhance</code> so mutations work seamlessly with or without JavaScript.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Server action (+page.server.js — verified in Vitest)
import { fail } from '@sveltejs/kit';
export const actions = {
  enroll: async ({ request }) =&gt; {
    const data = await request.formData();
    const email = String(data.get('email') || '').trim();
    if (!email.includes('@')) return fail(400, { email, error: 'Valid email is required' });
    return { enrolled: true, email };
  },
};</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;!-- Don't reinvent client fetch wrappers that fail without JS or lose invalidation --&gt;
&lt;form onsubmit={async (e) =&gt; { e.preventDefault(); await fetch('/api/enroll'); }}&gt;
  &lt;input name="email" /&gt;
&lt;/form&gt;</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Standard HTML forms targeting SvelteKit server <code>actions</code> submit reliably even before hydration completes or on spotty mobile connections, and SvelteKit's built-in CSRF/Origin validation protects them automatically. Adding <code>use:enhance</code> intercepts client submits transparently to prevent full page reloads, track submitting states in <code>$state</code>, repopulate user fields via <code>form?.email</code> on <code>fail(400)</code> validation errors, and re-run relevant page loaders when calling <code>await update()</code>. Never echo passwords inside <code>fail()</code> responses.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">11. Separate server secrets from public config with $env/static/private vs public</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Import server API keys only from <code>$env/static/private</code> (or <code>$env/dynamic/private</code>) inside server modules, and restrict browser-safe config exclusively to <code>$env/static/public</code> (<code>PUBLIC_*</code> prefix).</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Inside +page.server.js / +server.js only:
import { STRIPE_SECRET_KEY } from '$env/static/private';
// Safe inside any .svelte browser file:
import { PUBLIC_APP_URL } from '$env/static/public';</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Don't prefix secrets with PUBLIC_ or use process.env arbitrarily in +page.svelte
import { PUBLIC_STRIPE_SECRET } from '$env/static/public';</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Reading raw <code>process.env</code> directly makes code dependent on Node runtime conventions and disables SvelteKit's static leakage checks. SvelteKit's <code>$env/static/private</code> imports fail the build immediately if pulled directly or transitively into any browser-compiled <code>.svelte</code> file or universal loader. Meanwhile, when deploying one immutable container image across multiple environments whose keys change at runtime without rebuilding, swap static modules cleanly for <code>$env/dynamic/private</code> and <code>$env/dynamic/public</code> inside server routes.</p>
      </div>
    </section>

    <!-- 04. Performance, Accessibility, Testing & Migration -->
    <section class="space-y-10">
      <h2 id="performance-a11y-testing-migration" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        04. Performance, Accessibility, Testing &amp; Migration (Practices 12-15)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">12. Optimize runtime performance with keyed loops, minimal effects, and lazy components</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Key every dynamic <code>{#each}</code> block by stable ID, eliminate redundant effect passes, and dynamically <code>import()</code> heavy charts or editors only when opened.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">{#each bookings as booking (booking.id)}
  &lt;li&gt;#{booking.id}: {booking.guests} guests&lt;/li&gt;
{/each}

{#if showAnalytics}
  {#await import('./HeavyChart.svelte') then { default: Chart }}
    &lt;Chart data={bookings} /&gt;
  {/await}
{/if}</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;!-- Unkeyed loops scramble child DOM state on reorder --&gt;
{#each bookings as booking}
  &lt;BookingRow {booking} /&gt;
{/each}</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Unkeyed loops update DOM nodes positionally by array index, scrambling input focus and triggering unnecessary effect cleanups whenever rows filter or prepend. Keying by unique <code>(booking.id)</code> keeps existing DOM nodes attached to their items cleanly. Pairing keyed lists with lazy component imports via Vite/SvelteKit code splitting (see our <a href="/blogs/vite-interview-questions" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">Vite interview guide</a>) ensures heavy rich-text or charting libraries load only when opened.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">13. Respect Svelte compiler accessibility (a11y) warnings, explicit labels, and focus flow</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Use native semantic <code>&lt;button&gt;</code> and <code>&lt;a&gt;</code> elements, bind explicit <code>&lt;label for="..."&gt;</code> associations on every form input, and manage modal/route focus cleanly rather than suppressing compiler a11y checks.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;label for="guest-count"&gt;Guests&lt;/label&gt;
&lt;input id="guest-count" type="number" bind:value={guestCount} /&gt;
&lt;button type="submit"&gt;Reserve Seat&lt;/button&gt;</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-svelte">&lt;!-- Non-keyboard clickable div with missing label --&gt;
&lt;div onclick={submitBooking}&gt;Reserve Seat&lt;/div&gt;
&lt;input placeholder="Guests" /&gt;</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Native buttons and links receive Tab navigation, Enter/Space activation, and screen reader announcements automatically without brittle ARIA shims. When Svelte emits a compile-time warning such as <code>a11y_click_events_have_key_events</code> or missing alt text, fix the underlying semantic markup instead of slapping <code>&lt;!-- svelte-ignore --&gt;</code> comments above broken containers. Inside modals or custom drawers, pair <code>$effect</code> cleanly with <code>element.focus()</code> on open and restore focus to the trigger element inside cleanup teardown.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">14. Test runes components in Vitest using @testing-library/svelte and *.svelte.test.js</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Configure Vitest with <code>resolve: { conditions: ['browser'] }</code>, test user interactions through <code>@testing-library/svelte</code> (<code>render</code>, <code>screen</code>, <code>fireEvent</code>), and name rune unit-test files <code>*.svelte.test.js</code> whenever invoking <code>$effect.root</code> directly.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do (Real Verified Vitest + @testing-library/svelte Test)</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// src/booking.svelte.test.js (verified passing in Vitest 3.2.7)
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/svelte';
import BookingCard from './BookingCard.svelte';

it('updates $derived seats count and submits booking', async () =&gt; {
  const handleBook = vi.fn();
  render(BookingCard, {
    props: { studioName: 'Live Mentorship Slot', maxSeats: 6, onBook: handleBook },
  });

  expect(screen.getByTestId('seats-left').textContent).toBe('5 seats left');
  await fireEvent.input(screen.getByLabelText('Guests'), { target: { value: '3' } });
  expect(screen.getByTestId('seats-left').textContent).toBe('3 seats left');

  await fireEvent.input(screen.getByLabelText('Session Notes'), { target: { value: 'Runes review' } });
  await fireEvent.click(screen.getByRole('button', { name: 'Reserve Seat' }));

  expect(handleBook).toHaveBeenCalledWith({ id: 1, guests: 3, notes: 'Runes review' });
});</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Fails with rune_outside_svelte inside plain .test.js without .svelte.test.js!
const cleanup = $effect.root(() =&gt; { ... });

// Or omitting conditions: ['browser'] in vitest.config.js -&gt; loads server bundle</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Svelte's Vite plugin runs runes compilation exclusively on <code>.svelte</code> and <code>.svelte.js/.ts</code> suffixes (including <code>*.svelte.test.js</code>). In our own scratch lab run, invoking <code>$effect.root</code> inside plain <code>svelte5.test.js</code> failed immediately with <code>rune_outside_svelte</code> until renamed to <code>*.svelte.test.js</code>. Meanwhile, <code>@testing-library/svelte</code> handles flushing reactive ticks cleanly inside async DOM helpers like <code>fireEvent.input</code> and queries elements through accessible labels and roles rather than fragile CSS selectors.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">15. Migrate incrementally from Svelte 4 using npx sv migrate svelte-5 and compiler checks</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Rule:</strong> Run <code>npx sv migrate svelte-5</code> to convert syntax cleanly file by file, audit side effects and bindings manually afterward, and enforce <code>runes: true</code> per package via <code>svelte/compiler</code> once converted.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
            <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">Do (Checklist &amp; Automated CLI)</p>
            <pre class="bg-slate-900 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-bash"># Automated codemod converting export let, $:, and on: directives
npx sv migrate svelte-5

# Migration review checklist:
# 1. Verify $: became $derived (computed) vs $effect (side effect)
# 2. Check &lt;slot&gt; -&gt; {#snippet} / {@render children?.()}
# 3. Replace new Component({ target }) with mount(Component, { target })</code></pre>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
            <p class="text-xs font-bold text-red-700 dark:text-red-400 mb-2">Don't</p>
            <pre class="bg-slate-900 text-red-300 p-3 rounded-lg text-xs font-mono overflow-x-auto"><code class="language-javascript">// Don't lock compilerOptions: { runes: true } globally before migrating
// third-party Svelte 4 packages without dynamicCompileOptions exclusions</code></pre>
          </div>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> Svelte 5 intentionally supports legacy Svelte 4 components alongside modern runes components inside the same app. Running <code>npx sv migrate svelte-5</code> handles repetitive edits across <code>export let</code>, reactive labels, event attributes, and simple slots, freeing engineers to verify tricky spots—like splitting overloaded <code>$:</code> statements into pure <code>$derived</code> declarations, swapping dynamic components from <code>&lt;svelte:component&gt;</code> to capitalized variables, and avoiding strict global <code>runes: true</code> flags on unmigrated UI packages (review our <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">frontend engineering prep roadmap</a> for interview drills).</p>
      </div>
    </section>

    <!-- 05. Complete Example Project Outline -->
    <section class="space-y-6">
      <h2 id="complete-booking-outline" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        05. Complete Example Project Outline: Booking Feature
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300">
        Putting all 15 practices together in a clean SvelteKit mentorship booking feature requires a focused module layout separating server validation, SSR context isolation, reusable UI components, and Vitest specs. On initial navigation, SvelteKit executes <code>+page.server.js</code> exclusively on the server using protected environment credentials, validates route parameters with explicit <code>error(404)</code> handling, and returns only serializable course summary properties. Meanwhile, <code>+layout.svelte</code> instantiates a fresh <code>CartStore</code> inside Svelte Context per SSR request rather than sharing a mutable module singleton across visitors. Inside the page, <code>BookingCard.svelte</code> coordinates reactive guest counts via <code>$state</code> and <code>$derived</code>, renders customizable booking rows through typed snippets, preserves keyboard accessibility with explicit labels and native form semantics, and submits enrollment mutations progressively through <code>use:enhance</code> and named form actions. Finally, companion unit tests inside <code>booking.svelte.test.js</code> mount the runes component directly in jsdom using <code>@testing-library/svelte</code> so regressions fail CI long before deployment.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">src/
  lib/
    stores/
      cart.svelte.js            # Practice 4: class with $state &amp; $derived
    components/
      BookingCard.svelte        # Practices 1-3, 5-7, 12-13: $props, $derived, onclick, labels
      booking.svelte.test.js    # Practice 14: Vitest + @testing-library/svelte specs
  routes/
    +layout.svelte              # Practice 4: setContext() per SSR request
    bookings/[slug]/
      +page.server.js           # Practices 9-11: lean load(), depends(), fail(400), error(404)
      +page.svelte              # Practice 10: progressive form with use:enhance</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// src/routes/bookings/[slug]/+page.server.js (verified with @sveltejs/kit)
import { error, fail } from '@sveltejs/kit';

export async function load({ params, depends }) {
  depends('app:course');
  if (params.slug === 'missing') error(404, 'Course not found');
  return {
    course: { slug: params.slug, title: 'Svelte 5 Runes', seatsRemaining: 12 },
  };
}

export const actions = {
  enroll: async ({ request }) =&gt; {
    const data = await request.formData();
    const email = String(data.get('email') || '').trim();
    if (!email.includes('@')) return fail(400, { email, error: 'Valid email is required' });
    return { enrolled: true, email };
  },
};</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- src/routes/+layout.svelte --&gt;
&lt;script&gt;
  import { setContext } from 'svelte';
  import { CartStore } from '$lib/stores/cart.svelte.js';

  let { children } = $props();
  setContext('cart', new CartStore());
&lt;/script&gt;

{@render children()}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- src/lib/components/BookingCard.svelte (verified 100% passing in Vitest) --&gt;
&lt;script&gt;
  let { studioName = 'OutlineDev Studio', maxSeats = 5, onBook, row } = $props();

  let guestCount = $state(1);
  let slotNotes = $state('');
  let remaining = $derived(Math.max(0, maxSeats - guestCount));
  let bookings = $state([]);

  function submitBooking(e) {
    e.preventDefault();
    const entry = { id: bookings.length + 1, guests: guestCount, notes: slotNotes.trim() };
    bookings.push(entry);
    onBook?.(entry);
    slotNotes = '';
  }
&lt;/script&gt;

&lt;section aria-label={studioName}&gt;
  &lt;h2&gt;{studioName}&lt;/h2&gt;
  &lt;p data-testid="seats-left"&gt;{remaining} seats left&lt;/p&gt;

  &lt;form onsubmit={submitBooking}&gt;
    &lt;label for="guest-count"&gt;Guests&lt;/label&gt;
    &lt;input id="guest-count" type="number" min="1" max={maxSeats} bind:value={guestCount} /&gt;

    &lt;label for="slot-notes"&gt;Session Notes&lt;/label&gt;
    &lt;input id="slot-notes" type="text" bind:value={slotNotes} /&gt;

    &lt;button type="submit"&gt;Reserve Seat&lt;/button&gt;
  &lt;/form&gt;

  &lt;ul&gt;
    {#each bookings as booking (booking.id)}
      &lt;li&gt;
        {#if row}{@render row(booking)}{:else}&lt;span&gt;#{booking.id}: {booking.guests} guests&lt;/span&gt;{/if}
      &lt;/li&gt;
    {/each}
  &lt;/ul&gt;
&lt;/section&gt;</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-svelte">&lt;!-- src/routes/bookings/[slug]/+page.svelte --&gt;
&lt;script&gt;
  import { enhance } from '$app/forms';
  import BookingCard from '$lib/components/BookingCard.svelte';

  let { data, form } = $props();
  let submitting = $state(false);
&lt;/script&gt;

&lt;BookingCard studioName={data.course.title} maxSeats={data.course.seatsRemaining} /&gt;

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
  &lt;label for="enroll-email"&gt;Email&lt;/label&gt;
  &lt;input id="enroll-email" name="email" value={form?.email ?? ''} required /&gt;
  {#if form?.error}&lt;p role="alert"&gt;{form.error}&lt;/p&gt;{/if}
  &lt;button type="submit" disabled={submitting}&gt;{submitting ? 'Enrolling...' : 'Enroll'}&lt;/button&gt;
&lt;/form&gt;</code></pre>
    </section>

    <!-- 06. FAQ -->
    <section class="space-y-4">
      <h2 id="faq" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        06. Frequently Asked Questions (FAQ)
      </h2>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">When is $effect genuinely the right rune in Svelte 5?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Use <code>$effect</code> only for synchronizing non-Svelte systems such as canvas/WebGL renders, focus calls, third-party widget lifecycles, or WebSockets—never for deriving UI values from props or state.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Why did my Vitest unit test fail with rune_outside_svelte?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Svelte preprocesses runes only inside <code>.svelte</code> and <code>.svelte.js/.ts</code> extensions; rename tests calling <code>$effect.root</code> or <code>$state</code> directly to <code>*.svelte.test.js</code>.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Should shared state live in .svelte.js singletons or Svelte Context?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">In client-only SPAs singletons work fine, but in SvelteKit SSR apps always instantiate mutable request/user classes inside root <code>+layout.svelte</code> using <code>setContext</code> so concurrent users never share state.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Are Svelte 4 stores still supported in Svelte 5?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Yes. Writable and readable stores remain supported for backward compatibility and RxJS-style streams, though <code>.svelte.js</code> rune modules are usually cleaner for application state.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">What does npx sv migrate svelte-5 automate for me?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">It rewrites <code>export let</code> props, reactive labels, event directives, and simple slots automatically so your team can focus manual code review on side effects and context patterns.</p>
      </div>
    </section>

    <footer class="border-t pt-8 mt-12 dark:border-gray-800">
      <div class="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-6 md:p-8 rounded-2xl border border-orange-200 dark:border-orange-900/30">
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Ready to apply these rules under interview pressure? Practice hands-on signal graph questions in our <a href="/blogs/svelte-5-interview-questions" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">40 Svelte 5 interview questions guide</a> and visit the <a href="/interview" class="text-orange-700 dark:text-orange-400 font-semibold hover:underline">interview prep hub</a>.
        </p>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Need help with your project or interview prep?</h3>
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
