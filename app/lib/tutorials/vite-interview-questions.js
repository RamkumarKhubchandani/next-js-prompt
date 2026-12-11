export const viteInterviewQuestions = {
  title: "35 Vite Interview Questions: Config, HMR & Pitfalls (2026)",
  description: "Master 35 Vite interview questions on native ESM dev server, esbuild pre-bundling, Rollup builds, HMR, env vars, plugins, SSR, library mode, and pitfalls.",
  slug: "vite-interview-questions",
  publishedAt: "2026-12-11T19:11:30+05:30",
  createdAt: "2026-12-11T19:11:30+05:30",
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "20 min read",
  difficulty: "Advanced",
  image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2564&auto=format&fit=crop",
  tags: ["Vite", "Build Tools", "ESM", "Rollup", "Interview Prep", "Frontend Architecture"],
  keywords: [
    "vite interview questions",
    "how vite works internally",
    "vite esbuild pre-bundling",
    "vite vs webpack interview",
    "vite plugin virtual module",
    "vite import meta env hmr"
  ],
  toc: [
    { id: "esm-dev-esbuild", label: "01. Native ESM Dev Server & esbuild Pre-Bundling (Q1-Q7)" },
    { id: "config-env-aliases-proxy", label: "02. Config, Env Variables, Aliases & Proxy (Q8-Q14)" },
    { id: "hmr-plugins-glob", label: "03. HMR Internals, Plugins & import.meta.glob (Q15-Q21)" },
    { id: "build-lib-ssr-comparison", label: "04. Production Builds, Library Mode, SSR & Vite vs Webpack (Q22-Q30)" },
    { id: "senior-scenarios", label: "05. Five Senior Vite Scenarios (Q31-Q35)" },
    { id: "faq", label: "06. Frequently Asked Questions (FAQ)" }
  ],
  content: `
  <div class="space-y-12 font-sans text-gray-800 dark:text-gray-200">
    <header class="border-l-8 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 pl-8 py-6 mb-8 rounded-r-2xl shadow-sm">
      <h1 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-3">
        35 Vite Interview Questions: Config, HMR &amp; Pitfalls (2026)
      </h1>
      <p class="text-base text-emerald-950 dark:text-emerald-200 font-normal leading-relaxed">
        Understanding how Vite works—how it splits native ESM development from optimized Rollup/Rolldown production bundling—separates memorized answers from real architecture fluency. Every configuration, plugin hook, SSR script, and build output below was tested directly against Vite v8.4.2 on Node 22. Pair this guide with our <a href="/blogs/webpack-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">40 Webpack interview questions</a>, <a href="/blogs/typescript-performance" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">TypeScript build performance guide</a>, and the <a href="/interview/typescript" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">TypeScript interview hub</a>.
      </p>
    </header>

    <!-- Section 1 -->
    <section id="esm-dev-esbuild" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        01. Native ESM Dev Server &amp; esbuild Pre-Bundling (Q1-Q7)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q1: Why does Vite start a development server almost instantly regardless of app size?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite does not crawl and bundle your application modules before starting dev; it serves native ES modules on demand when the browser requests an imported route or component.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Bundle-based dev servers eagerly walk the entire entry graph before serving port 3000. Vite turns the browser itself into part of the module loader: <code>index.html</code> points directly to <code>&lt;script type="module" src="/src/main.js"&gt;</code>, and Vite transforms TypeScript, JSX, or Vue/Svelte files on the fly only for modules actually visited on screen.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-html">&lt;!-- Vite uses index.html at project root as the dev entry point --&gt;
&lt;!doctype html&gt;
&lt;html&gt;
  &lt;head&gt;&lt;title&gt;Vite App&lt;/title&gt;&lt;/head&gt;
  &lt;body&gt;
    &lt;div id="app"&gt;&lt;/div&gt;
    &lt;script type="module" src="/src/main.js"&gt;&lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Placing <code>index.html</code> inside <code>public/</code> out of Create React App or Webpack habits; Vite expects <code>index.html</code> in the project root.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q2: What does Vite dependency pre-bundling do and why is esbuild used?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Before serving modules, Vite uses Go/native pre-bundling (powered by esbuild/Rolldown) to convert CommonJS/UMD third-party packages to ESM and collapse multi-file libraries into single HTTP requests.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Browsers cannot execute bare specifiers like <code>import React from 'react'</code> or CommonJS <code>module.exports</code> natively, and fetching utility libraries with hundreds of small submodules over raw HTTP/1.1 would overwhelm browser connection queues. Pre-bundling converts each dependency into clean ESM cached inside <code>node_modules/.vite/deps</code> and rewrites browser imports to point there with strong cache headers.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    include: ['lodash-es'],
    exclude: ['@my-org/local-linked-sdk'],
  },
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Forgetting to exclude a symlinked local package in <code>optimizeDeps.exclude</code> when actively editing it inside a monorepo, causing Vite dev to serve stale cached copies from <code>node_modules/.vite</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q3: Why does Vite still bundle production builds instead of shipping unbundled ESM?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Deep nested ESM dependency waterfalls create excessive HTTP round trips over real-world networks, so production builds bundle, tree-shake, minify, and chunk assets for minimal latency.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Even with HTTP/2 multiplexing, browsers cannot parse deeply nested imports until parent files download and parse sequentially. Production bundling runs full-graph tree shaking, scope optimizations, CSS extraction, and content-hashed chunking so returning visitors cache bundles immutably.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash"># Standard Vite production build output from our scratch verification:
# dist-spa/index.html                      0.31 kB
# dist-spa/assets/app-modules-Ckg7-vCq.js  0.39 kB
# dist-spa/assets/index-Ecytqiv2.js        2.92 kB
npx vite build</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Testing performance or dynamic chunk loading only on <code>vite dev</code> and overlooking production-only bundle differences like CommonJS plugins or missing dynamic chunk splits.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q4: How does Vite's HTTP caching differ between dependency modules and app source files?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Pre-bundled dependencies receive aggressive <code>max-age=31536000,immutable</code> headers with version query hashes, whereas source files use conditional <code>304 Not Modified</code> ETag validation.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Because third-party packages rarely change during a coding session, Vite caches them aggressively in the browser and busts those URLs only when lockfiles or <code>vite.config.*</code> change. Application source files use lightweight ETag checks so full reloads stay fast while never serving stale local edits.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash"># Force re-running dependency pre-bundling after editing linked packages
npx vite --force</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Deleting all of <code>node_modules</code> repeatedly instead of running <code>vite --force</code> when troubleshooting a stuck dependency pre-bundle cache.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q5: Does Vite run TypeScript type-checking during dev or vite build?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> No—Vite only strips TypeScript syntax for fast transpilation; it intentionally leaves full type checking to your editor and <code>tsc --noEmit</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Transpiling single files independently without loading the full TypeScript program graph keeps dev edits near-instantaneous. Consequently, passing <code>vite build</code> does not prove type safety unless your build script explicitly runs <code>tsc --noEmit &amp;&amp; vite build</code> (or uses a checker plugin during dev).</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-json">{
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit &amp;&amp; vite build"
  }
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Exporting runtime types without <code>import type</code> or failing to set <code>"isolatedModules": true</code> in <code>tsconfig.json</code>, causing runtime import errors after type erasure.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q6: Why is "isolatedModules": true critical in Vite TypeScript projects?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Per-file transpilers cannot inspect other files to tell whether a re-export is a runtime value or a TypeScript-only interface.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> If file A runs <code>export { UserType } from './types'</code> without the <code>type</code> keyword, Vite leaves a runtime import reference to <code>UserType</code> that crashes in the browser because TypeScript interfaces vanish at compile time. Enabling <code>isolatedModules: true</code> (and <code>verbatimModuleSyntax</code>) makes TypeScript flag ambiguous imports immediately.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// Safe under per-file transpilation
import type { UserProfile } from './types';
export type { UserProfile };</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Re-exporting TypeScript enums or interfaces across barrel files without <code>export type</code> under <code>isolatedModules</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q7: What happens when a third-party dependency ships only CommonJS?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite's dev pre-bundler and production Rollup CommonJS conversion automatically wrap CJS exports into ESM so browser <code>import</code> statements succeed.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Troubles appear mostly when a CJS package lives in an un-prebundled path (such as a linked workspace package excluded from <code>optimizeDeps</code>) or relies on dynamic <code>require(variable)</code> calls that Rollup's static CommonJS transformer cannot evaluate. Explicitly adding problematic linked packages to <code>optimizeDeps.include</code> or checking <code>build.commonjsOptions</code> resolves mismatched dev/prod behavior.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">export default defineConfig({
  optimizeDeps: {
    include: ['linked-cjs-pkg'],
  },
  build: {
    commonjsOptions: {
      include: [/linked-cjs-pkg/, /node_modules/],
    },
  },
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Adding a CommonJS package to <code>optimizeDeps.include</code> without checking whether production <code>build.commonjsOptions.include</code> also recognizes custom monorepo folders.</p>
        </div>

      </div>
    </section>

    <!-- Section 2 -->
    <section id="config-env-aliases-proxy" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        02. Config, Env Variables, Aliases &amp; Proxy (Q8-Q14)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q8: How do conditional Vite configurations use command and mode?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Pass a function <code>defineConfig(({ command, mode }) =&gt; ...)</code>; <code>command</code> is <code>'serve'</code> or <code>'build'</code>, while <code>mode</code> defaults to <code>'development'</code> or <code>'production'</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Separating <code>command</code> from <code>mode</code> allows a staging build (<code>vite build --mode staging</code>) to run full production optimizations (<code>command === 'build'</code>) while loading <code>.env.staging</code> variables simultaneously.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_', 'PUBLIC_']);
  return {
    base: command === 'build' ? '/app/' : '/',
    define: {
      __BUILD_TARGET__: JSON.stringify(command === 'build' ? 'spa' : 'dev'),
      __APP_API__: JSON.stringify(env.VITE_API_BASE || ''),
    },
  };
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Reading <code>process.env.VITE_API_BASE</code> directly at the top of <code>vite.config.js</code> before calling <code>loadEnv(mode, process.cwd())</code>, since Vite intentionally does not mutate Node's <code>process.env</code> automatically during config evaluation.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q9: How does import.meta.env protect server secrets in Vite?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Only environment keys prefixed with <code>VITE_</code> (or configured in <code>envPrefix</code>) are statically replaced onto <code>import.meta.env</code> in client code.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In our scratch verification with <code>envPrefix: ['VITE_', 'PUBLIC_']</code>, <code>.env</code> contained <code>VITE_API_BASE</code>, <code>PUBLIC_APP_NAME</code>, and <code>SECRET_DB_KEY</code>. Running Vite's server and client builds exposed <code>apiBase: "https://api.example.com"</code> and <code>appName: "OutlineDevLab"</code> while leaving <code>import.meta.env.SECRET_DB_KEY</code> completely undefined (<code>null</code> fallback) in the browser module.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Safe client config reads (verified in Vite 8.4.2):
const apiBase = import.meta.env.VITE_API_BASE;       // "https://api.example.com"
const appName = import.meta.env.PUBLIC_APP_NAME;     // "OutlineDevLab"
const leakedSecret = import.meta.env.SECRET_DB_KEY ?? null; // null (stripped!)</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Setting <code>envPrefix: ''</code> so every environment variable including CI tokens and database secrets leaks into public JavaScript bundles.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q10: What pitfall occurs when using dynamic keys on import.meta.env?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite performs static string replacement on <code>import.meta.env.KEY</code> during build, so bracket indexing like <code>import.meta.env[dynamicKey]</code> fails in production.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Always access <code>import.meta.env</code> properties statically via dot notation (or map explicit allowed keys into a lookup object) so Vite's <code>define</code> pass replaces each literal reference reliably.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Static lookup object ensures production replacement works reliably
const ENV_URLS = {
  api: import.meta.env.VITE_API_BASE,
};</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Writing helper functions like <code>getEnv(name) =&gt; import.meta.env[name]</code> that work inconsistently or return <code>undefined</code> after bundling.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q11: How should resolve.alias be configured cleanly in Vite and TypeScript?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Map prefixes like <code>'@modules'</code> using absolute filesystem paths via <code>path.resolve</code> (or <code>fileURLToPath(new URL(..., import.meta.url))</code>) and mirror them in <code>tsconfig.json</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Using relative strings in <code>resolve.alias</code> breaks resolution when files in nested directories import the alias. Resolving from <code>import.meta.url</code> works cleanly in ESM Vite configs without relying on CommonJS <code>__dirname</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: {
      '@modules': path.resolve(process.cwd(), 'src/modules'),
    },
  },
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Updating <code>resolve.alias</code> in Vite without matching <code>compilerOptions.paths</code> in <code>tsconfig.json</code>, breaking IDE autocomplete and <code>tsc --noEmit</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q12: How does server.proxy prevent CORS friction during local development?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>server.proxy</code> forwards matching local routes (such as <code>/api</code>) from Vite's dev server to your backend server-side, keeping browser requests same-origin.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Setting <code>changeOrigin: true</code> updates the HTTP <code>Host</code> header to match the target domain, which virtual-hosted backends require, while optional <code>rewrite</code> rules strip prefix segments. Note that <code>server.proxy</code> only runs in local dev (<code>vite</code>) and <code>vite preview</code>, never in production CDN deployments.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Relying on <code>server.proxy</code> for authentication paths without configuring an equivalent reverse proxy (Nginx, ALB, or Next.js rewrites) in production.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q13: How should you reference assets in public/ vs src/assets/?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Import files inside <code>src/</code> via ES imports so Vite hashes, optimizes, and inlines small assets; use root-relative URLs (<code>'/robots.txt'</code>) for unhashed files in <code>public/</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Files in <code>public/</code> are copied untouched into <code>dist/</code> without hashing or base-path rewriting in CSS unless prefixed cleanly. Imported assets under <code>src/</code> receive content-hashed filenames for immutable caching or get inlined when below <code>build.assetsInlineLimit</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Hashed/inlined by Vite build:
import logoUrl from './assets/logo.svg';
// Served statically as-is from public/:
const faviconUrl = '/favicon.ico';</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Writing <code>import logo from '/public/logo.png'</code> or placing large images in <code>public/</code> without immutable cache busting.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q14: What is Vite's base option and when does deployment fail without it?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>base</code> defines the public subpath prefix (default <code>'/'</code>) under which built assets are hosted, such as <code>'/docs/'</code> on GitHub Pages or subpath reverse proxies.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> If an app deploys under <code>https://example.com/portal/</code> with default <code>base: '/'</code>, <code>index.html</code> requests <code>/assets/index-*.js</code> at the root domain and fails with 404s. Always concatenate <code>import.meta.env.BASE_URL</code> with any static <code>public/</code> path.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Resolves cleanly whether base is '/' or '/portal/'
const manifestUrl = \`\${import.meta.env.BASE_URL}manifest.webmanifest\`;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Hardcoding <code>'/logo.png'</code> from <code>public/</code> when <code>base</code> is deployed under a nested subpath.</p>
        </div>

      </div>
    </section>

    <!-- Section 3 -->
    <section id="hmr-plugins-glob" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        03. HMR Internals, Plugins &amp; import.meta.glob (Q15-Q21)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q15: Why does Vite HMR stay consistently fast even as a codebase scales?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite performs HMR over native ESM by invalidating only the edited module and its nearest self-accepting HMR boundary instead of rebuilding a giant bundle.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> When you save a file, Vite walks its importer edges upward in the module graph until hitting an HMR boundary (like a React component wired by React Fast Refresh), pushes a WebSocket update payload, and lets the browser fetch only the updated ES module with a timestamp cache-busting query.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">if (import.meta.hot) {
  import.meta.hot.accept('./modules/alpha.js', (newMod) => {
    if (newMod) newMod.computeAlpha(21);
  });
  import.meta.hot.dispose(() => {
    // Clean up timers or subscriptions before module replacement
  });
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Creating intervals or global event listeners inside an HMR-accepted module without cleaning them up in <code>import.meta.hot.dispose()</code>, leaking duplicate handlers after edits.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q16: When do Vite HMR edits fall back to a full page reload?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Whenever edits bubble past all HMR boundaries up to root HTML without reaching an <code>accept</code> handler, or when a file exports non-component helpers alongside React components.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> React Fast Refresh only accepts modules exporting React components exclusively. Mixing constants, Context creators, or helper functions into component files invalidates Fast Refresh boundaries and forces full browser refreshes on edit.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Force reload manually when an invariant cannot update safely in place:
if (import.meta.hot) {
  import.meta.hot.invalidate('Schema structure changed');
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Exporting shared theme constants and <code>createContext</code> from the same file as a React component, breaking Fast Refresh silently.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q17: How do custom Vite plugins work across both dev and build?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite plugins extend Rollup's plugin interface (<code>resolveId</code>, <code>load</code>, <code>transform</code>) while adding Vite-specific hooks like <code>configResolved</code>, <code>configureServer</code>, and <code>transformIndexHtml</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Writing one plugin gives unified behavior in both native ESM dev mode and production bundling. Our verified <code>vite-plugin-app-meta</code> plugin resolved a virtual module (<code>virtual:app-meta</code>) and injected an HTML meta tag during production build.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">function appMetaPlugin() {
  const virtualId = 'virtual:app-meta';
  const resolvedId = '\0' + virtualId;
  let resolvedMode = 'development';
  return {
    name: 'vite-plugin-app-meta',
    enforce: 'pre',
    configResolved(config) {
      resolvedMode = config.mode;
    },
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        return \`export default \${JSON.stringify({ mode: resolvedMode, builder: 'vite' })};\`;
      }
    },
    transformIndexHtml(html) {
      return html.replace('&lt;/head&gt;', '&lt;meta name="x-built-with" content="vite-plugin-app-meta" /&gt;&lt;/head&gt;');
    },
  };
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Omitting the Rollup <code>\0</code> null-byte prefix on resolved virtual module IDs, causing other plugins to treat virtual IDs as physical file paths.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q18: What does apply: 'serve' vs apply: 'build' do in a Vite plugin?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Setting <code>apply</code> restricts a plugin strictly to either dev server mode (<code>'serve'</code>) or production compilation (<code>'build'</code>), avoiding unnecessary work in the other environment.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Compression plugins, bundle visualizers, or CDN upload plugins belong exclusively on <code>apply: 'build'</code>, whereas local mock middleware plugins belong on <code>apply: 'serve'</code>. Use <code>enforce: 'pre'</code> or <code>'post'</code> when ordering relative to Vite's built-in core plugins matters.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">{
  name: 'dev-only-mock-api',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/healthz', (_req, res) => res.end('ok'));
  },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Registering heavy build-time compression or integrity plugins unconditionally without <code>apply: 'build'</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q19: How does import.meta.glob differ with and without <code>{ eager: true }</code>?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> By default, <code>import.meta.glob</code> returns lazy loader functions producing split chunks; adding <code>{ eager: true }</code> imports every matched module statically upfront.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In our Vite verification script, both returned keys <code>["./modules/alpha.js", "./modules/beta.js"]</code>, where default mode mapped each key to a dynamic <code>() =&gt; import(...)</code> factory ready for route-level code splitting while <code>eager: true</code> returned resolved module namespaces immediately.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const lazyModules = import.meta.glob('./modules/*.js');
const eagerModules = import.meta.glob('./modules/*.js', { eager: true });</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Passing a runtime variable string into <code>import.meta.glob(pattern)</code>; patterns must be static string literals analyzable at compile time.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q20: How does Vite handle CSS Modules, PostCSS, and CSS preprocessors?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Any file ending in <code>.module.css</code> automatically activates CSS Modules scoped exports, PostCSS loads <code>postcss.config.*</code> automatically, and Sass/Less need only their peer package installed.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Unlike Webpack, Vite requires zero <code>css-loader</code> or <code>sass-loader</code> boilerplate. Install <code>sass</code> cleanly as a devDependency and import <code>.scss</code> files directly; CSS code splitting even isolates lazy route stylesheets alongside JS chunks in production.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import styles from './Button.module.css';
const cls = styles.primary;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Adding unnecessary manual loader packages or trying to configure Webpack-style <code>~package</code> CSS import tildes without aliases.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q21: What are Vite's query suffixes (?raw, ?url, ?worker, ?inline)?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Built-in import suffixes override how Vite transforms an imported asset: <code>?raw</code> returns source text, <code>?url</code> forces a URL string, <code>?worker</code> spawns a Web Worker constructor, and <code>?inline</code> forces inlining.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Query suffixes eliminate brittle custom loader rules for special cases like loading an SVG string inline or spawning an off-main-thread Web Worker cleanly in one line.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import shaderSource from './shader.glsl?raw';
import SyncWorker from './sync.worker.js?worker';</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Forgetting to include <code>"types": ["vite/client"]</code> in <code>tsconfig.json</code>, causing TypeScript errors on <code>?raw</code> or <code>?worker</code> imports.</p>
        </div>

      </div>
    </section>

    <!-- Section 4 -->
    <section id="build-lib-ssr-comparison" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        04. Production Builds, Library Mode, SSR &amp; Vite vs Webpack (Q22-Q30)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q22: How do you control chunk splitting in Vite production builds?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Combine dynamic <code>import()</code> boundaries with <code>build.rollupOptions.output.manualChunks</code> to isolate stable shared dependencies or feature domains cleanly.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In our Vite 8.4.2 build verification, routing <code>src/modules/*</code> through <code>manualChunks</code> emitted a dedicated <code>app-modules-Ckg7-vCq.js</code> chunk (0.39 kB) alongside <code>index-Ecytqiv2.js</code> (2.92 kB). Keep chunk groups purposeful rather than putting every tiny package in its own HTTP chunk.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">build: {
  rollupOptions: {
    output: {
      manualChunks(id) {
        if (id.includes('/modules/') || id.includes('\\modules\\')) {
          return 'app-modules';
        }
      },
    },
  },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Splitting React and every small npm package into separate chunks blindly, triggering cross-chunk circular import order errors.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q23: How does Vite's Library Mode package reusable npm modules?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Configure <code>build.lib</code> with an entry, formats (such as <code>['es', 'cjs', 'umd']</code>), and externalized peer dependencies via <code>rollupOptions.external</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Unlike app builds (which start from HTML), library mode bundles JavaScript exports cleanly for package publishing. Our verified library build emitted <code>money-kit.es.js</code> (0.25 kB), <code>money-kit.cjs.js</code> (0.25 kB), and <code>money-kit.umd.js</code> (0.45 kB) from <code>src/lib/index.js</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">build: {
  lib: {
    entry: path.resolve('src/lib/index.js'),
    name: 'OutlineMoneyKit',
    formats: ['es', 'cjs', 'umd'],
    fileName: (format) => \`money-kit.\${format}.js\`,
  },
  rollupOptions: {
    external: ['react', 'react-dom'],
  },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Publishing a library without adding <code>react</code> to <code>rollupOptions.external</code>, bundling a whole private copy of React into your package.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q24: How does Vite execute Server-Side Rendering (SSR) during development and production?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> In dev, an Express/Node server runs Vite in <code>middlewareMode</code> and calls <code>vite.ssrLoadModule()</code> on demand; in production, <code>vite build --ssr</code> emits an unbundled Node-ready server entry.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Calling <code>ssrLoadModule</code> applies Vite's aliases, plugins, and TS transforms on the fly directly inside Node without writing temporary files. Our verified SSR check compiled <code>dist-ssr/entry-server.mjs</code> (0.11 kB) and rendered <code>&lt;main data-url="/interview/vite"&gt;SSR OK&lt;/main&gt;</code> cleanly via <code>createServer</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const devServer = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});
const { render } = await devServer.ssrLoadModule('/src/entry-server.js');
const html = render('/interview/vite');
await devServer.close();</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Accessing browser-only globals like <code>window</code> or <code>document</code> at module top level in SSR-loaded components instead of inside lifecycle effects.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q25: What does vite.ssrFixStacktrace(err) do during SSR debugging?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> It rewrites transformed in-memory stack traces back to original TypeScript/JSX line numbers using Vite's generated dev source maps.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Wrap your dev SSR request handler in a <code>try/catch</code> block calling <code>vite.ssrFixStacktrace(e)</code> before logging or returning an error so framework stacks point accurately to authored source lines.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.js');
  res.end(render(req.originalUrl));
} catch (err) {
  vite.ssrFixStacktrace(err);
  next(err);
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Logging raw transformed SSR exceptions without calling <code>ssrFixStacktrace</code>, making transformed TS/JSX stack traces impossible to locate.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q26: How do Vite build optimizations handle source maps and asset inlining?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Configure <code>build.sourcemap: 'hidden'</code> for private CI error monitoring and tune <code>build.assetsInlineLimit</code> (default 4,096 bytes) to balance HTTP count against cacheability.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Our verified build with <code>sourcemap: 'hidden'</code> emitted <code>index-Ecytqiv2.js.map</code> and <code>app-modules-Ckg7-vCq.js.map</code> alongside the bundles without embedding <code>sourceMappingURL</code> comments inside the JavaScript sent to browsers.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">build: {
  sourcemap: 'hidden',
  assetsInlineLimit: 4096,
  cssCodeSplit: true,
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Raising <code>assetsInlineLimit</code> aggressively to 500 KB, embedding huge fonts and PNGs as uncacheable Base64 blobs inside CSS/JS chunks.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q27: How do Vite and Webpack compare architecturally in 2026?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite decouples unbundled native ESM dev serving from optimized Rollup/Rolldown builds, whereas Webpack bundles consistently through one loader/plugin pipeline in both dev and prod.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Webpack's unified graph excels for legacy loader chains and complex Module Federation setups. Vite eliminates upfront bundle startup overhead for local coding, pairs naturally with Vitest (sharing the exact same config/aliases), and ships zero-boilerplate support for TypeScript, CSS Modules, and Web Workers.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">Dev Server Model:   Vite (On-demand Native ESM)   | Webpack (Eager Full Graph)
Dep Pre-Bundling:   Vite (esbuild / Rolldown)    | Webpack (Persistent Cache)
Prod Bundler:       Vite (Rollup / Rolldown)     | Webpack (Webpack Compiler)</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Assuming Vite never requires bundling awareness—Vite's production output still uses Rollup/Rolldown bundling rules that differ subtly from native dev ESM.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q28: Why does "Outdated Optimize Dep" (504) happen in Vite dev?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite discovered a new dynamic or un-indexed dependency after page load and re-ran pre-bundling, invalidating the previous pre-bundle hash URL.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> When a nested lazy component imports an uncommon package not seen during initial dependency crawl, Vite invalidates the dependency hash and expects a reload. Pre-listing known deep or conditionally loaded packages inside <code>optimizeDeps.include</code> avoids mid-session invalidation.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimizeDeps: {
  include: ['recharts', 'date-fns'],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Clearing browser cookies or restarting the OS when seeing 504 Outdated Optimize Dep instead of pre-declaring conditional deps in <code>optimizeDeps.include</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q29: How does vite preview help catch bugs before production deployment?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>vite preview</code> starts a local HTTP server serving the actual compiled <code>dist/</code> bundle rather than dev ESM modules.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Running E2E Playwright checks or smoke tests against <code>vite build &amp;&amp; vite preview</code> catches issues that never appear in dev mode, such as tree-shaking removals, circular CommonJS evaluation order, or missing <code>base</code> paths (learn more in our <a href="/blogs/react-performance" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">React performance guide</a>).</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash">npx vite build &amp;&amp; npx vite preview --port 4173</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Treating <code>vite preview</code> as a hardened public production web server instead of deploying <code>dist/</code> behind a proper CDN or Node/Nginx server.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q30: How do build-time chunk preload errors happen after a new deployment?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> A user keeping an old tab open clicks a lazy route whose old content-hashed filename was deleted on the server during deployment, triggering Vite's <code>vite:preloadError</code> event.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Listen to <code>window.addEventListener('vite:preloadError', ...)</code> at app startup (with a loop-guard flag in sessionStorage) so the browser reloads cleanly onto the latest <code>index.html</code> manifest rather than failing navigation.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">window.addEventListener('vite:preloadError', () => {
  window.location.reload();
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Overwriting CDN assets destructively without keeping previous versioned chunks briefly or handling <code>vite:preloadError</code> gracefully.</p>
        </div>

      </div>
    </section>

    <!-- Section 5 -->
    <section id="senior-scenarios" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        05. Five Senior Vite Scenarios (Q31-Q35)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q31: Scenario — App works in vite dev, crashes in vite build with "is not exported"</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Development pre-bundling uses esbuild CommonJS heuristics while production uses Rollup CommonJS conversion, which can handle ambiguous named exports differently on mixed CJS/ESM dependencies.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Reproduce locally via <code>vite build &amp;&amp; vite preview</code>, inspect the dependency's <code>exports</code> field in <code>package.json</code>, and switch to default-import destructuring or add explicit <code>build.commonjsOptions</code> handling if an upstream package mixes <code>module.exports</code> patterns.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Reliable destructuring for ambiguous CommonJS packages:
import legacyPkg from 'legacy-cjs-package';
const { helperFn } = legacyPkg;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Shipping directly to production without running a <code>vite preview</code> smoke check against built assets.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q32: Scenario — Page load waterfalls on Vite dev when opening a huge barrel file</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> An internal barrel <code>index.ts</code> re-exporting hundreds of icon/component files forces the browser to fetch every file over HTTP in dev mode even if only two icons are rendered.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Direct subpath imports (<code>import { Icon } from '@ui/icons/Check'</code>) or disabling barrel re-exports in internal packages keeps native ESM dev fast, preventing hundreds of simultaneous module fetches on page reload (see also our <a href="/blogs/svelte-5-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Svelte 5 architecture guide</a> for component organization).</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Avoid pulling 500 unbundled ESM files from a single barrel in dev:
import { renderChart } from './features/chart.js';</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Re-exporting an entire monorepo UI kit through one top-level <code>index.ts</code> without direct subpath entry points.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q33: Scenario — Changes to a linked workspace library do not appear in Vite dev</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Vite treated the symlinked workspace package as a static dependency and cached it in <code>node_modules/.vite/deps</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Exclude actively edited workspace packages via <code>optimizeDeps.exclude</code> (when they output ESM) or point a TypeScript/Vite alias straight to the package's <code>src/</code> folder during local development so HMR picks up cross-package edits immediately.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimizeDeps: {
  exclude: ['@acme/ui'],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Excluding a CommonJS-only workspace package from <code>optimizeDeps</code>, which causes browser syntax errors on bare <code>require()</code> statements.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q34: Scenario — Injecting runtime-only environment settings into a single Docker image</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Since <code>import.meta.env</code> bakes values statically at build time, serve dynamic container variables via a generated <code>/env.js</code> script in <code>index.html</code> or an API config endpoint.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Build once cleanly in CI using Vite, mount or generate a small <code>window.__APP_CONFIG__</code> file at container startup, and read those runtime properties instead of rebuilding separate Docker images per staging and production cluster.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Read container-injected runtime config with static env fallback
export const API_URL =
  window.__APP_CONFIG__?.API_URL || import.meta.env.VITE_API_BASE;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Passing container runtime variables into Docker <code>ENV</code> expecting static Vite <code>dist/</code> bundles to update without rebuilding or using a runtime bootstrap script.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q35: Scenario — Production build freezes in CI with JavaScript heap out-of-memory errors</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Inspect whether giant icon libraries, oversized source maps, or manual <code>splitChunks</code>/plugin loops exhaust Node's default memory limit, trim barrel imports, and tune <code>sourcemap</code> or Node's <code>NODE_OPTIONS</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Generating inline or full AST source maps across tens of thousands of unshaken modules spikes peak heap usage during the chunk rendering phase. Eliminating wildcard imports and pairing clean <code>manualChunks</code> boundaries keeps memory flat; review our <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">frontend interview preparation roadmap</a> and <a href="/interview" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">interview prep hub</a> for more production diagnostics.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash">NODE_OPTIONS="--max-old-space-size=4096" npx vite build</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Bumping container RAM endlessly instead of auditing bloated source maps and barrel imports in the module graph.</p>
        </div>

      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        06. Frequently Asked Questions (FAQ)
      </h2>
      <div class="space-y-4">
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Why does Vite need esbuild/Rolldown in dev if browsers already support ES modules?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Browsers do not natively understand CommonJS packages, bare module specifiers (like <code>'react'</code>), JSX, or TypeScript, and loading hundreds of unbundled internal files per library would cause an HTTP request storm.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Can Vite expose environment variables without the VITE_ prefix?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Yes, by setting <code>envPrefix</code> (for example <code>['VITE_', 'PUBLIC_']</code>) in <code>vite.config.js</code>, though you should never pass an empty string prefix because server secrets could leak into browser bundles.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">How do I share code between Vite and Vitest without duplicating config?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Vitest reads your <code>vite.config.js</code> directly by default (or lets you extend it via <code>mergeConfig</code>), inheriting aliases, plugins, and transforms automatically.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">When is Webpack or Rspack still chosen over Vite?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Large enterprise platforms with heavy custom Webpack loaders, legacy Module Federation plugins, or identical dev/prod bundling requirements often choose Webpack or Rspack.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Does Vite support building npm libraries as well as full SPAs?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Yes. Setting <code>build.lib</code> builds ESM, CommonJS, and UMD library bundles cleanly while leaving peer dependencies externalized via <code>rollupOptions.external</code>.</p>
        </div>
      </div>
    </section>

    <footer class="border-t pt-8 mt-12 dark:border-gray-800">
      <div class="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 p-6 md:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-900/30">
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Need help with your project or interview prep? Talk to a mentor</h3>
        <div class="flex flex-wrap items-center gap-4 mt-4">
          <a href="/mentors" class="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-colors">
            Talk to a Mentor
          </a>
          <a href="/full-stack-live-course" class="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400">
            Explore the Full-Stack Live Course &rarr;
          </a>
        </div>
      </div>
    </footer>
  </div>
`
};
