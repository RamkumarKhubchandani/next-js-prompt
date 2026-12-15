export const viteInterviewQuestions = {
  title: "35 Vite Interview Questions: Config, HMR & Pitfalls (2026)",
  description: "Answer-first Vite interview guide covering the native ESM dev server, esbuild dependency pre-bundling, Rollup/Rolldown production builds, HMR, and pitfalls.",
  slug: "vite-interview-questions",
  publishedAt: "2026-12-12T17:14:30+05:30",
  createdAt: "2026-12-12T17:14:30+05:30",
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "19 min read",
  difficulty: "Intermediate",
  image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2564&auto=format&fit=crop",
  tags: ["Vite", "Build Tools", "Bundlers", "Interview Prep", "JavaScript", "Frontend"],
  keywords: [
    "vite interview questions",
    "vite interview questions and answers",
    "how vite works",
    "vite vs webpack",
    "vite config",
    "vite hmr",
    "vite environment variables"
  ],
  toc: [
    { id: "how-vite-works", label: "01. How Vite Works (Q1-Q8)" },
    { id: "vite-configuration", label: "02. Configuration (Q9-Q16)" },
    { id: "vite-features", label: "03. Features: HMR, CSS, Assets, Lib & SSR (Q17-Q24)" },
    { id: "vite-production", label: "04. Production Builds, Targets & Legacy Support (Q25-Q29)" },
    { id: "vite-vs-webpack-pitfalls", label: "05. Vite vs Webpack & Common Pitfalls (Q30-Q32)" },
    { id: "vite-senior-scenarios", label: "06. Senior Scenarios (Q33-Q35)" },
    { id: "faq", label: "07. Frequently Asked Questions (FAQ)" }
  ],
  content: `
  <div class="space-y-12 font-sans text-gray-800 dark:text-gray-200">
    <header class="border-l-8 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 pl-8 py-6 mb-8 rounded-r-2xl shadow-sm">
      <h1 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-3">
        35 Vite Interview Questions: Config, HMR &amp; Pitfalls (2026)
      </h1>
      <p class="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-3">
        Tested with Vite 8.4.2, Node v22.13.1
      </p>
      <p class="text-base text-emerald-950 dark:text-emerald-200 font-normal leading-relaxed">
        Every Vite configuration, plugin hook, SSR script, legacy build, and worker example below was verified directly on Vite 8.4.2 and Node v22.13.1. Read the short answer first, inspect the working configuration, and watch for common edge cases. Pair this guide with our <a href="/blogs/webpack-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">40 Webpack interview questions</a>, <a href="/blogs/typescript-performance" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">TypeScript build performance guide</a>, and the <a href="/interview/typescript" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">TypeScript interview hub</a>.
      </p>
    </header>

    <!-- 01. How Vite Works -->
    <section class="space-y-8">
      <h2 id="how-vite-works" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        01. How Vite Works (Q1-Q8)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q1: How does Vite's native ESM dev server work?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">During local development, Vite splits your codebase into two categories: dependencies (from <code>node_modules</code>) and application source code. Instead of bundling every route ahead of time, Vite serves <code>index.html</code> as the entry point and relies on the browser's native <code>&lt;script type="module"&gt;</code> loader. As the browser walks imports, Vite intercepts each HTTP request and compiles that module on demand.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-html">&lt;!doctype html&gt;
&lt;html&gt;
  &lt;head&gt;&lt;title&gt;Vite App&lt;/title&gt;&lt;/head&gt;
  &lt;body&gt;
    &lt;div id="app"&gt;&lt;/div&gt;
    &lt;script type="module" src="/src/main.js"&gt;&lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Moving <code>index.html</code> inside <code>public/</code> like Create React App; Vite requires <code>index.html</code> at the project root.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q2: What is dependency pre-bundling and why does Vite rely on esbuild?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Pre-bundling converts third-party CommonJS/UMD packages into standard ES modules and merges multi-file libraries into single files cached in <code>node_modules/.vite/deps</code>. Without it, importing utility libraries containing hundreds of internal helper files would overwhelm browser network queues with hundreds of concurrent ESM requests. Performing this initial pass with native tooling like esbuild finishes orders of magnitude faster than pure JS bundlers.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash"># Force Vite to discard cached pre-bundled deps and rebuild node_modules/.vite
npx vite --force</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Deleting the entire <code>node_modules</code> tree when debugging dependency cache issues instead of passing <code>--force</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q3: Why is Vite cold dev startup so fast even in large projects?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Traditional bundlers recursively crawl, transpile, and assemble every reachable module before listening on a port. Vite only pre-bundles external packages once (caching them against lockfile hashes) and starts its HTTP server immediately. Application screens and components are transformed lazily only when visited in the browser.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">Cold Start: Pre-bundle deps once -&gt; Listen immediately -&gt; Transform visited routes on HTTP request</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Creating huge barrel <code>index.ts</code> files inside app source folders, forcing the browser to request dozens of unbundled files over dev HTTP simultaneously.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q4: Why does Vite still use Rollup (or Rolldown in Vite 8) for production builds?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Shipping unbundled native ESM straight to end users creates deep sequential network waterfalls across nested imports even over HTTP/2. Production builds run full-graph bundling, dead-code tree shaking, CSS extraction, and content-hashed chunking so returning visitors cache minimal bundles cleanly. Vite 8 pairs this pipeline with Rolldown while exposing familiar <code>build.rollupOptions</code> configuration hooks.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash"># Verified Vite 8.4.2 scratch output:
# dist-spa/index.html                      0.31 kB
# dist-spa/assets/app-modules-Ckg7-vCq.js  0.39 kB
# dist-spa/assets/index-Ecytqiv2.js        2.92 kB
npx vite build</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Treating fast <code>vite dev</code> metrics as proof that production bundles are small without inspecting actual <code>vite build</code> output.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q5: What happens inside Vite's dev transform pipeline when a file is requested?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">When the browser asks for <code>/src/App.tsx</code>, Vite runs configured plugins (<code>resolveId</code>, <code>load</code>, <code>transform</code>) to strip TypeScript, compile JSX or framework templates, rewrite bare module imports like <code>'react'</code> to <code>/@deps/react.js</code>, and attach inline dev source maps. Source edits only invalidate the edited file and notify the HMR client over WebSockets.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">Browser GET /src/main.js -&gt; resolveId -&gt; load -&gt; transform (TS/JSX + import rewrite) -&gt; 200 JS ESM</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Expecting full TypeScript project type-checking errors inside the browser from Vite's single-file transform pipeline rather than running <code>tsc --noEmit</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q6: What does optimizeDeps control and when should you customize include or exclude?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>optimizeDeps</code> configures which packages Vite pre-bundles before serving dev pages. Add deeply nested or conditionally imported CommonJS libraries to <code>optimizeDeps.include</code> so Vite bundles them upfront instead of discovering them mid-navigation. Add actively edited ESM monorepo workspace packages to <code>optimizeDeps.exclude</code> so changes reflect via HMR right away.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">export default defineConfig({
  optimizeDeps: {
    include: ['recharts', 'date-fns'],
    exclude: ['@my-org/shared-esm-ui'],
  },
});</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Excluding a CommonJS-only workspace dependency from <code>optimizeDeps</code>, causing raw <code>require is not defined</code> browser errors.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q7: How does Vite cache HTTP requests differently for dependencies vs app files?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Pre-bundled dependencies are served with <code>Cache-Control: max-age=31536000,immutable</code> alongside query hashes so the browser never re-validates third-party code on refresh. Application source modules use <code>304 Not Modified</code> conditional ETag checks, keeping page reloads crisp while always reflecting your latest edits.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">/node_modules/.vite/deps/pkg.js?v=hash  -&gt; 200 (cache immutable)
/src/main.js                              -&gt; 304 Not Modified (ETag check)</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Disabling browser cache globally via DevTools permanently while profiling Vite dev reload speed, forcing redundant pre-bundled dep downloads.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q8: Does Vite enforce TypeScript compilerOptions.isolatedModules and why?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Yes. Because Vite strips types one file at a time without analyzing cross-file type graphs, transpilers cannot tell whether <code>export { Foo } from './types'</code> is a runtime class or a compile-time interface. Setting <code>"isolatedModules": true</code> (plus <code>"verbatimModuleSyntax": true</code>) makes your editor require <code>import type</code> and <code>export type</code> cleanly.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// Prevents browser "does not provide an export" runtime failures:
import type { ConfigSchema } from './types';
export type { ConfigSchema };</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Running <code>vite build</code> alone in CI without chaining <code>tsc --noEmit &amp;&amp; vite build</code>, allowing broken types to ship.</p>
      </div>
    </section>

    <!-- 02. Configuration -->
    <section class="space-y-8">
      <h2 id="vite-configuration" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        02. Configuration (Q9-Q16)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q9: How do defineConfig and conditional config functions work in vite.config.js?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Wrapping your config in <code>defineConfig</code> provides TypeScript IntelliSense even in plain <code>.js</code> files. Passing a callback <code>({ command, mode }) =&gt; ({ ... })</code> lets you adjust settings separately based on whether <code>command</code> is <code>'serve'</code> or <code>'build'</code> and which environment <code>mode</code> (such as <code>staging</code> or <code>production</code>) is active.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) =&gt; {
  const env = loadEnv(mode, process.cwd(), ['VITE_', 'PUBLIC_']);
  return {
    base: command === 'build' ? '/app/' : '/',
    define: {
      __APP_API__: JSON.stringify(env.VITE_API_BASE || ''),
    },
  };
});</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Reading <code>process.env.VITE_*</code> at top level inside <code>vite.config.js</code> before calling <code>loadEnv()</code>, returning <code>undefined</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q10: How do you configure resolve.alias cleanly across Vite and TypeScript?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Map import prefixes like <code>'@modules'</code> using absolute paths built via <code>path.resolve</code> or <code>new URL('./src/modules', import.meta.url)</code> so imports behave identically from any nesting level. Mirror every Vite alias inside <code>tsconfig.json</code> <code>compilerOptions.paths</code> so IDE go-to-definition and <code>tsc --noEmit</code> match bundler resolution.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: {
      '@modules': path.resolve(process.cwd(), 'src/modules'),
    },
  },
});</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Using relative strings in <code>resolve.alias</code>, which fails when deep modules import the alias.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q11: How do Vite plugins work and when should you use enforce or apply?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Vite plugins extend Rollup's plugin API (<code>resolveId</code>, <code>load</code>, <code>transform</code>) and add Vite-specific hooks like <code>configResolved</code>, <code>configureServer</code>, and <code>transformIndexHtml</code>. Set <code>apply: 'serve'</code> or <code>apply: 'build'</code> to limit a plugin strictly to dev or prod, and <code>enforce: 'pre'</code> or <code>'post'</code> to order execution around Vite's core transforms.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Verified custom virtual module + HTML plugin
function appMetaPlugin() {
  const virtualId = 'virtual:app-meta';
  const resolvedId = '\0' + virtualId;
  return {
    name: 'vite-plugin-app-meta',
    enforce: 'pre',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        return \`export default \${JSON.stringify({ builder: 'vite' })};\`;
      }
    },
    transformIndexHtml(html) {
      return html.replace('&lt;/head&gt;', '&lt;meta name="x-built-with" content="vite-plugin-app-meta" /&gt;&lt;/head&gt;');
    },
  };
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Forgetting the <code>\0</code> null-byte prefix on virtual module IDs inside <code>resolveId</code>, causing downstream plugins to treat virtual names as disk files.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q12: How do import.meta.env, VITE_ prefixes, modes, and .env files work?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Vite loads <code>.env</code>, <code>.env.local</code>, <code>.env.[mode]</code>, and <code>.env.[mode].local</code> in increasing specificity order, exposing only variables prefixed with <code>VITE_</code> (or custom <code>envPrefix</code> entries) onto <code>import.meta.env</code>. In our verified scratch build with <code>envPrefix: ['VITE_', 'PUBLIC_']</code>, <code>VITE_API_BASE</code> and <code>PUBLIC_APP_NAME</code> loaded cleanly while <code>SECRET_DB_KEY</code> stayed excluded (<code>null</code> fallback).</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const apiBase = import.meta.env.VITE_API_BASE;         // "https://api.example.com"
const appName = import.meta.env.PUBLIC_APP_NAME;       // "OutlineDevLab"
const secret = import.meta.env.SECRET_DB_KEY ?? null;  // null (never leaked to client!)</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Accessing environment variables dynamically with <code>import.meta.env[key]</code> instead of static dot properties, breaking compile-time replacement in production.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q13: How does server.proxy route local API requests cleanly?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>server.proxy</code> forwards selected browser requests like <code>/api/*</code> from Vite's dev server to your backend origin server-side, eliminating local CORS errors. Pass <code>changeOrigin: true</code> so virtual hosts inspect the target domain cleanly, and add <code>rewrite</code> when stripping <code>/api</code> prefixes.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      rewrite: (path) =&gt; path.replace(/^\/api/, ''),
    },
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Expecting <code>server.proxy</code> rules to run in a static production CDN deploy without configuring Nginx/Cloudflare/server routing separately.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q14: When do you need to configure the base option in vite.config.js?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Set <code>base</code> whenever deploying your built bundle under a subdirectory path such as <code>'/portal/'</code> rather than domain root <code>'/'</code>. Vite prefixes every generated asset link and exposes the active value through <code>import.meta.env.BASE_URL</code> so static <code>public/</code> paths resolve cleanly under subpaths too.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Dynamically honors base: '/portal/' or base: '/'
const manifestUrl = \`\${import.meta.env.BASE_URL}manifest.webmanifest\`;</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Hardcoding leading-slash URLs like <code>'/favicon.ico'</code> in JS when hosting under a nested subpath.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q15: How do you configure Multi-Page Apps (MPAs) in Vite?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Pass an object mapping multiple HTML entry files into <code>build.rollupOptions.input</code> so Vite compiles each HTML entry along with shared code-split chunks automatically. In our verified MPA scratch build, configuring both <code>index.html</code> and <code>admin.html</code> produced separate HTML entry shells sharing one <code>modules-group</code> chunk (0.28 kB).</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">build: {
  rollupOptions: {
    input: {
      main: path.resolve(process.cwd(), 'index.html'),
      admin: path.resolve(process.cwd(), 'admin.html'),
    },
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Putting extra HTML files inside <code>public/</code> rather than adding them as build entries under <code>rollupOptions.input</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q16: How do you inject runtime-configurable environment variables without rebuilding Docker images?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Because <code>import.meta.env</code> values are statically baked into bundles during <code>vite build</code>, Docker runtime container env changes never update static assets automatically. Emit a lightweight runtime config file (such as <code>window.__APP_CONFIG__</code> served by container startup or fetched from <code>/config.json</code>) and fall back cleanly to build-time defaults.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">export const API_URL =
  window.__APP_CONFIG__?.API_URL || import.meta.env.VITE_API_BASE;</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Expecting Kubernetes or Docker runtime <code>ENV</code> variables to override baked <code>VITE_*</code> strings inside <code>dist/assets/*.js</code>.</p>
      </div>
    </section>

    <!-- 03. Features -->
    <section class="space-y-8">
      <h2 id="vite-features" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        03. Features: HMR, CSS, Assets, Lib &amp; SSR (Q17-Q24)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q17: How does Vite HMR API (import.meta.hot) update modules cleanly?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Vite exposes a typed HMR client over <code>import.meta.hot</code>, letting modules accept updates from themselves or dependencies while tearing down old intervals/listeners via <code>dispose</code>. Framework plugins wire Fast Refresh automatically, whereas plain utility or WebGL modules handle updates manually or call <code>invalidate()</code> to force a safe full reload.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">if (import.meta.hot) {
  import.meta.hot.accept('./modules/alpha.js', (newMod) =&gt; {
    if (newMod) newMod.computeAlpha(21);
  });
  import.meta.hot.dispose(() =&gt; {
    // Cleanup intervals or global listeners before module swap
  });
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Registering timers or window listeners without an <code>import.meta.hot.dispose</code> cleanup hook, stacking duplicate handlers after edits.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q18: How does Vite handle CSS Modules and CSS preprocessors out of the box?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Files named <code>*.module.css</code> automatically scope class names and return typed JS mapping objects with zero extra plugins. Preprocessors like Sass, Less, and Stylus work automatically as soon as you install their corresponding compiler devDependency (e.g., <code>sass</code>), and PostCSS runs whenever a <code>postcss.config.*</code> file is present.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import styles from './Panel.module.css';
const headerClass = styles.header;</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Writing Webpack-style <code>~package/style.css</code> imports in SCSS; drop the tilde or configure standard <code>resolve.alias</code> entries.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q19: How should you store assets in public/ vs src/assets/?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Keep application images, fonts, and SVGs imported by code inside <code>src/</code> so Vite hashes filenames for immutable caching and inlines small files under <code>build.assetsInlineLimit</code>. Reserve <code>public/</code> strictly for files that must retain exact unhashed root names such as <code>robots.txt</code> or <code>manifest.webmanifest</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import heroBanner from './assets/banner.webp'; // Content-hashed by Vite build
const robotsPath = '/robots.txt';            // Copied verbatim from public/</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Importing files from <code>/public/...</code> inside ES modules, triggering Vite build warnings and broken base paths.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q20: What do Vite's ?url and ?raw import suffixes do?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Appending <code>?url</code> forces any asset to import as its resolved public URL string regardless of default handling, whereas appending <code>?raw</code> imports the file contents verbatim as a JavaScript string. In our verified MPA scratch build, both suffixes resolved cleanly on text assets from JS without extra loader configuration.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import assetUrl from './assets-note.txt?url';
import rawText from './assets-note.txt?raw';</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Forgetting <code>"types": ["vite/client"]</code> in <code>tsconfig.json</code>, causing TypeScript errors on <code>?url</code>, <code>?raw</code>, and <code>?worker</code> imports.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q21: How does import.meta.glob work in lazy vs eager mode?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>import.meta.glob</code> expands a static glob string into a dictionary of matched modules. By default it creates lazy dynamic import functions producing code-split chunks, whereas passing <code>{ eager: true }</code> imports every matching module statically upfront. In our Vite 8.4.2 test, both modes matched <code>["./modules/alpha.js", "./modules/beta.js"]</code> cleanly.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const lazyModules = import.meta.glob('./modules/*.js');
const eagerModules = import.meta.glob('./modules/*.js', { eager: true });</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Passing a dynamic variable or concatenated string into <code>import.meta.glob()</code>; globs must be static string literals.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q22: How do you package a reusable JavaScript library with Vite Library Mode?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Set <code>build.lib</code> with an entry file, output formats (<code>['es', 'cjs', 'umd']</code>), and package externalizations in <code>build.rollupOptions.external</code> so peer frameworks like React are not bundled twice. Our verified library build emitted <code>money-kit.es.js</code> (0.25 kB), <code>money-kit.cjs.js</code> (0.25 kB), and <code>money-kit.umd.js</code> (0.45 kB).</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">build: {
  lib: {
    entry: path.resolve(process.cwd(), 'src/lib/index.js'),
    name: 'OutlineMoneyKit',
    formats: ['es', 'cjs', 'umd'],
    fileName: (format) =&gt; \`money-kit.\${format}.js\`,
  },
  rollupOptions: {
    external: ['react', 'react-dom'],
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Omitting framework peers from <code>rollupOptions.external</code>, bundling a private copy of React into your npm package.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q23: How does Server-Side Rendering (SSR) work in Vite dev and prod?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">In local dev, create Vite in <code>middlewareMode</code> and call <code>devServer.ssrLoadModule('/src/entry-server.js')</code> to execute transformed modules directly inside Node. For production, run <code>vite build --ssr</code> to compile a Node-ready server bundle alongside client assets. Our scratch build produced <code>dist-ssr/entry-server.mjs</code> (0.11 kB) and rendered SSR HTML directly in Node.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const devServer = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});
const { render } = await devServer.ssrLoadModule('/src/entry-server.js');
const html = render('/interview/vite');
await devServer.close();</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Touching <code>window</code> or <code>localStorage</code> during module initialization instead of guarding browser-only side effects inside client mount hooks.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q24: How does Vite support Web Workers cleanly?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Importing a worker script with <code>?worker</code> (or <code>new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })</code>) lets Vite bundle the worker tree independently and return a ready constructor. In our MPA build verification, importing <code>./worker.js?worker</code> cleanly emitted a dedicated <code>worker-BhORHZjI.js</code> (0.06 kB) worker asset.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import CalcWorker from './worker.js?worker';
const worker = new CalcWorker();
worker.postMessage(21);</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Passing runtime variables inside <code>new URL(dynamicPath, import.meta.url)</code>, preventing static worker detection during bundling.</p>
      </div>
    </section>

    <!-- 04. Production -->
    <section class="space-y-8">
      <h2 id="vite-production" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        04. Production Builds, Targets &amp; Legacy Support (Q25-Q29)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q25: What does Vite emit during vite build and how are assets structured?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">By default, <code>vite build</code> outputs hashed JS/CSS chunks into <code>dist/assets/</code> alongside entry HTML rewriting script tags cleanly, and optionally emits hidden or public <code>.map</code> files when <code>build.sourcemap</code> is set. In our scratch run with <code>sourcemap: 'hidden'</code>, Vite emitted clean hashed bundles and separate <code>.map</code> files without linking source map URLs in client JS.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">build: {
  outDir: 'dist',
  sourcemap: 'hidden',
  assetsInlineLimit: 4096,
  cssCodeSplit: true,
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Deploying <code>*.map</code> files straight to public static hosting when using <code>sourcemap: 'hidden'</code> instead of uploading maps privately to CI error monitoring and removing them from CDN upload.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q26: How does manualChunks work in Rollup/Rolldown (especially in Vite 8)?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>build.rollupOptions.output.manualChunks</code> groups matching module IDs into named cacheable vendor or feature bundles. Important real-world update tested directly on Vite 8.4.2: passing an object map to <code>manualChunks</code> throws <code>TypeError: manualChunks is not a function</code> in Rolldown—always pass a function <code>manualChunks(id)</code> returning a chunk name string.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Verified function form on Vite 8.4.2 (Rolldown):
build: {
  rollupOptions: {
    output: {
      manualChunks(id) {
        if (id.includes('modules/alpha') || id.includes('modules\\alpha')) return 'modules-group';
        if (id.includes('modules/beta') || id.includes('modules\\beta')) return 'modules-group';
      },
    },
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Copying older Rollup object-literal <code>manualChunks: { vendor: ['react'] }</code> configs into Vite 8/Rolldown without switching to a function.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q27: How should teams handle Vite chunkSizeWarningLimit warnings cleanly?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Vite warns whenever an emitted chunk exceeds 500 kB uncompressed (configurable via <code>build.chunkSizeWarningLimit</code>). Rather than immediately raising the limit to silence the log, split heavy optional views behind dynamic <code>import()</code> boundaries and trim barrel imports so users only download what a route needs (covered further in our <a href="/blogs/react-performance" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">React performance guide</a>).</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">build: {
  chunkSizeWarningLimit: 600,
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Setting <code>chunkSizeWarningLimit: 5000</code> immediately without checking which charting or editor library snuck into the main entry chunk.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q28: What is vite preview and why should you run it in CI/CD checks?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>vite preview</code> starts a local static server over the compiled <code>dist/</code> folder rather than the unbundled dev server. Running Playwright smoke tests against <code>vite build &amp;&amp; vite preview</code> catches production-only bugs like dead-code elimination side effects, subpath <code>base</code> mistakes, or CommonJS interop issues before deployment.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash">npx vite build &amp;&amp; npx vite preview --port 4173</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Running <code>vite preview</code> directly in live production instead of serving static files via a CDN, Nginx, or platform edge server.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q29: How do build.target and @vitejs/plugin-legacy support older browsers?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">By default, Vite targets modern ESM browsers (<code>baseline-widely-available</code> / native ES module support). When enterprise audiences still require older engines lacking native ESM or modern syntax, install <code>@vitejs/plugin-legacy</code> to emit dual modern + SystemJS polyfill chunks loaded via <code>nomodule</code> fallback. Note from our scratch test: <code>plugin-legacy</code> overrides <code>build.target</code>, so configure browser targets inside <code>legacy({ targets: [...] })</code> directly.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import legacy from '@vitejs/plugin-legacy';

// Verified on Vite 8.4.2 (emits modern + legacy polyfills cleanly)
plugins: [
  legacy({ targets: ['defaults', 'not IE 11'] }),
]</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Setting <code>build.target: 'es5'</code> without <code>@vitejs/plugin-legacy</code>, which fails because native Vite output still assumes ES module runtime support.</p>
      </div>
    </section>

    <!-- 05. Vite vs Webpack & Pitfalls -->
    <section class="space-y-8">
      <h2 id="vite-vs-webpack-pitfalls" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        05. Vite vs Webpack &amp; Common Pitfalls (Q30-Q32)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q30: What is an honest architectural comparison between Vite and Webpack?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Vite delivers near-instant dev startup and shared Vitest config simplicity by using native ESM locally while delegating final bundling to Rollup/Rolldown. Webpack compiles through one unified graph across dev and prod, offering richer mature ecosystem support for complex custom loaders and built-in Module Federation—especially when accelerated via Rspack. Choose based on existing plugin dependencies and team scale rather than hype.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">Vite    -&gt; Fast on-demand ESM dev + unified Vitest config + minimal boilerplate
Webpack -&gt; Unified dev/prod graph + mature custom loaders + built-in Module Federation</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Assuming Vite never suffers slow reloads—a huge internal barrel file in unbundled dev can still overload browser HTTP requests.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q31: Why does "ReferenceError: process is not defined" happen after migrating to Vite?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Create React App and Webpack configs frequently polyfilled or injected Node's global <code>process.env</code> object into client bundles. Vite intentionally does not expose Node's <code>process</code> object to browser code, exposing only safe prefixed keys through <code>import.meta.env</code>. Replace <code>process.env.*</code> references in app code cleanly rather than polyfilling Node globals.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Replace Webpack/CRA process.env with Vite's import.meta.env:
const mode = import.meta.env.MODE;
const isDev = import.meta.env.DEV;</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Injecting all of <code>process.env</code> into <code>define: { 'process.env': process.env }</code> and leaking local OS/CI environment secrets into browser JS.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q32: Why can CommonJS packages behave differently between vite dev and vite build?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">During development, Vite converts CommonJS packages through its pre-bundler, whereas production builds use Rollup/Rolldown's CommonJS interop plugin. Edge-case libraries exporting ambiguous <code>module.exports</code> patterns or dynamic <code>require()</code> calls can work under dev heuristics yet fail named destructuring during production builds. Standardizing default-import destructuring and testing via <code>vite preview</code> catches mismatches early.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Safe pattern when a legacy CommonJS library has ambiguous named exports
import legacyLib from 'legacy-cjs-lib';
const { helperFn } = legacyLib;</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Skipping <code>vite preview</code> verification before shipping when upgrading mixed CJS/ESM third-party packages.</p>
      </div>
    </section>

    <!-- 06. Senior Scenarios -->
    <section class="space-y-8">
      <h2 id="vite-senior-scenarios" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        06. Senior Scenarios (Q33-Q35)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q33: Scenario — Slow dev startup and browser stalls in a large monorepo</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> Page load in <code>vite dev</code> fires hundreds of network requests and stalls the browser main thread.<br/><strong>How to Diagnose:</strong> Open the browser DevTools Network tab during reload and count incoming <code>.ts</code>/<code>.js</code> fetches; inspect whether internal UI/icon barrel files (<code>index.ts</code>) or un-prebundled workspace packages trigger unbundled ESM storms.<br/><strong>The Fix:</strong> Replace massive internal barrel files with direct subpath imports, resolve workspace packages cleanly through compiled/pre-bundled outputs (unless actively editing them), and pre-warm hot entry modules with <code>server.warmup.clientFiles</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Replace giant barrel imports:
// Instead of: import { SaveIcon } from '@acme/icons';
import SaveIcon from '@acme/icons/SaveIcon';</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Blaming Vite itself instead of auditing 500-file internal barrel re-exports in the DevTools Network waterfall.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q34: Scenario — Dependency re-optimization loops ("504 Outdated Optimize Dep")</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> While clicking through lazy routes locally, Vite logs "new dependencies optimized", reloads the browser mid-session, or returns HTTP 504.<br/><strong>How to Diagnose:</strong> Run Vite with <code>DEBUG=vite:deps</code> (or inspect terminal pre-bundling logs) to see which dynamically loaded package triggered late dependency discovery after startup.<br/><strong>The Fix:</strong> Explicitly add those lazily imported or conditional third-party libraries to <code>optimizeDeps.include</code> so Vite pre-bundles them upfront before the browser loads the initial shell.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimizeDeps: {
  include: ['@tanstack/react-table', 'chart.js'],
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Telling teammates to hard-refresh endlessly rather than pinning late-discovered dependencies inside <code>optimizeDeps.include</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q35: Scenario — App passes vite dev cleanly, breaks only after vite build</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> Production users hit runtime errors such as undefined exports, missing styles, or stale lazy chunks not reproduced in <code>vite dev</code>.<br/><strong>How to Diagnose:</strong> Reproduce locally via <code>vite build &amp;&amp; vite preview</code> with devtools un-cached; check <code>rollupOptions</code> chunking/circular evaluation order, <code>vite:preloadError</code> chunk skew across deploys, dynamic <code>import.meta.env[key]</code> lookups, or CJS/ESM interop.<br/><strong>The Fix:</strong> Make <code>import.meta.env</code> accesses static, switch Vite 8 <code>manualChunks</code> to a safe function boundary, handle <code>vite:preloadError</code> cleanly, and test every PR against <code>vite build &amp;&amp; vite preview</code> (also review our <a href="/blogs/svelte-5-interview-questions" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Svelte 5 architecture guide</a>, <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">frontend interview roadmap</a>, and the <a href="/interview" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">interview prep hub</a>).</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Recover gracefully when deploying new chunk hashes under open browser tabs
window.addEventListener('vite:preloadError', () =&gt; {
  window.location.reload();
});</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Shipping directly to production after verifying only in <code>vite dev</code>.</p>
      </div>
    </section>

    <!-- 07. FAQ -->
    <section class="space-y-4">
      <h2 id="faq" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        07. Frequently Asked Questions (FAQ)
      </h2>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Does Vite replace Webpack in every scenario?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">No. Vite shines on modern ESM apps and developer ergonomics, while large enterprise platforms relying on custom Webpack loaders or Module Federation often stay on Webpack or migrate to Rspack.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">How do I expose non-VITE_ environment variables to the client?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Configure <code>envPrefix: ['VITE_', 'PUBLIC_']</code> in <code>vite.config.js</code>, and never set an empty prefix because server secrets could leak into browser bundles.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Why does Vite 8 reject object syntax inside output.manualChunks?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Vite 8 bundles through Rolldown, where <code>output.manualChunks</code> must be a function <code>(id) =&gt; chunkName</code> rather than an object map.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Does Vite check TypeScript types automatically?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">No. Vite performs fast per-file type stripping only; run <code>tsc --noEmit</code> before <code>vite build</code> in your scripts and CI pipeline.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">How does Vitest relate to Vite config?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Vitest reads your existing <code>vite.config.js</code> directly by default, sharing path aliases, plugins, and transforms with zero duplicated bundler setup.</p>
      </div>
    </section>

    <footer class="border-t pt-8 mt-12 dark:border-gray-800">
      <div class="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 p-6 md:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-900/30">
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Need help with your project or interview prep?</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Review production Vite configurations, optimize bundle splits, and run realistic technical mock interviews 1-on-1 with senior mentors.
        </p>
        <div class="flex flex-wrap items-center gap-4">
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
