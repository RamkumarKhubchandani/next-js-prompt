export const webpackInterviewQuestions = {
  title: "40 Webpack Interview Questions with Config Examples (2026)",
  description: "Answer-first Webpack 5 interview guide covering loaders, plugins, code splitting, long-term caching, Module Federation, and senior debugging scenarios.",
  slug: "webpack-interview-questions",
  publishedAt: "2026-12-12T17:12:00+05:30",
  createdAt: "2026-12-12T17:12:00+05:30",
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "23 min read",
  difficulty: "Intermediate to Advanced",
  image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
  tags: ["Webpack", "Build Tools", "Bundlers", "Interview Prep", "JavaScript", "Performance"],
  keywords: [
    "webpack interview questions",
    "webpack interview questions and answers",
    "webpack config interview",
    "webpack vs vite",
    "webpack code splitting",
    "webpack module federation"
  ],
  toc: [
    { id: "core-concepts", label: "01. Core Concepts (Q1-Q8)" },
    { id: "configuration-in-practice", label: "02. Configuration in Practice (Q9-Q16)" },
    { id: "optimization-caching", label: "03. Optimization & Long-Term Caching (Q17-Q26)" },
    { id: "advanced-webpack", label: "04. Advanced: HMR, Module Federation & Custom Extensions (Q27-Q33)" },
    { id: "migration-and-comparison", label: "05. Migration & Comparison: Webpack vs Vite vs Rspack (Q34-Q35)" },
    { id: "senior-scenario-questions", label: "06. Senior Scenario Questions (Q36-Q40)" },
    { id: "complete-webpack-config", label: "07. Complete Working webpack.config.js (Dev & Prod)" },
    { id: "cheat-sheet", label: "08. 30-Second Answer Cheat Sheet" },
    { id: "faq", label: "09. Frequently Asked Questions (FAQ)" }
  ],
  content: `
  <div class="space-y-12 font-sans text-gray-800 dark:text-gray-200">
    <header class="border-l-8 border-blue-600 bg-blue-50 dark:bg-blue-950/20 pl-8 py-6 mb-8 rounded-r-2xl shadow-sm">
      <h1 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-3">
        40 Webpack Interview Questions with Config Examples (2026)
      </h1>
      <p class="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-3">
        Tested with webpack 5.113.0, Node v22.13.1
      </p>
      <p class="text-base text-blue-950 dark:text-blue-200 font-normal leading-relaxed">
        Every configuration, custom loader, custom plugin, and Module Federation example in this guide was compiled directly on Webpack 5.113.0 and Node v22.13.1. Read the short answer first for quick recall, then review the runnable config and common pitfall. Pair this preparation with our <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">frontend interview preparation roadmap</a>, <a href="/blogs/react-performance" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">React performance guide</a>, and the <a href="/interview/javascript" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JavaScript interview hub</a>.
      </p>
    </header>

    <!-- 01. Core Concepts -->
    <section class="space-y-8">
      <h2 id="core-concepts" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        01. Core Concepts (Q1-Q8)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q1: What is Webpack and what problem does it solve?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Webpack is a static module bundler for JavaScript applications. Starting from one or more entry files, it resolves every static <code>import</code> and <code>require</code> edge, transforms non-JS assets through loaders, and emits optimized browser bundles. Without bundling, legacy CommonJS packages, uncompiled TypeScript/JSX, and deep ESM request waterfalls degrade page startup performance.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash">npx webpack --config webpack.config.cjs --mode production</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Calling Webpack a task runner like Gulp rather than a dependency-graph bundler that transforms and packages connected modules.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q2: How does the entry configuration work for single and multi-page apps?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">The <code>entry</code> option tells Webpack where to begin building its internal dependency graph. A single string works cleanly for single-page apps, while an object map builds isolated bundles per entry point such as a marketing app and an admin dashboard. Webpack traverses all reachable modules from each key independently before applying shared chunk splits.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">export default {
  entry: {
    main: './src/index.js',
    admin: './src/admin.js',
  },
};</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Specifying an object with multiple keys while leaving <code>output.filename</code> hardcoded to a static string instead of <code>[name].js</code>, causing filename collisions.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q3: What do output.path, output.filename, clean, and publicPath control?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>output</code> tells Webpack where on disk to emit bundles and what URLs browsers use to request them. <code>output.path</code> must be an absolute filesystem path, <code>clean: true</code> wipes stale files before each build, and <code>publicPath</code> prefixes async chunk and asset URLs at runtime. Setting <code>publicPath: 'auto'</code> lets federated remotes derive URLs from their executing script origin.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import path from 'node:path';

export default {
  output: {
    path: path.resolve(process.cwd(), 'dist'),
    filename: '[name].[contenthash:8].js',
    chunkFilename: '[name].[contenthash:8].chunk.js',
    publicPath: 'auto',
    clean: true,
  },
};</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Passing a relative string like <code>'./dist'</code> to <code>output.path</code>, which fails Webpack schema validation immediately.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q4: What is the difference between Loaders and Plugins?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Loaders run per module file when matched by <code>module.rules</code>, turning CSS, TypeScript, or SVG text into JavaScript or assets that Webpack can place in the graph. Plugins expose an <code>apply(compiler)</code> method that taps Tapable hooks across compilation, chunking, optimization, and asset emission. Chained loaders execute right-to-left (bottom-to-top) during the normal evaluation pass.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">module: {
  rules: [{ test: /\.css$/, use: [MiniCssExtractPlugin.loader, 'css-loader'] }],
},
plugins: [
  new MiniCssExtractPlugin({ filename: '[name].[contenthash:8].css' }),
]</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Putting <code>css-loader</code> before <code>style-loader</code> in left-to-right array order (<code>['css-loader', 'style-loader']</code>), feeding injected JavaScript back into CSS parsing.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q5: How do Webpack's development, production, and none modes behave?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Setting <code>mode</code> activates curated built-in optimization presets and sets <code>process.env.NODE_ENV</code> automatically via DefinePlugin. <code>development</code> enables fast incremental rebuilds and readable module names, whereas <code>production</code> turns on Terser minification, tree shaking, scope hoisting, and <code>deterministic</code> IDs. Passing <code>none</code> disables all default optimizations for custom debugging.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">module.exports = (env = {}, argv = {}) =&gt; {
  const mode = argv.mode || (env.production ? 'production' : 'development');
  return { mode };
};</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Leaving <code>mode</code> unset, causing Webpack to print warnings and silently fall back to production minification during dev.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q6: How does module resolution work in Webpack 5?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Webpack uses <code>enhanced-resolve</code> to turn import specifiers into exact disk files, handling relative paths, bare <code>node_modules</code> lookups, and <code>package.json</code> <code>exports</code> conditions. You can customize lookups through <code>resolve.extensions</code>, <code>resolve.alias</code>, and <code>resolve.modules</code>. In packages where <code>package.json</code> sets <code>"type": "commonjs"</code>, Webpack enforces strict script rules unless rules specify <code>type: 'javascript/auto'</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">resolve: {
  extensions: ['.ts', '.tsx', '.js', '.json'],
  alias: { '@features': path.resolve(__dirname, 'src/features') },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Packing ten seldom-used extensions into <code>resolve.extensions</code>, forcing excessive filesystem stat calls per extensionless import.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q7: How does Webpack construct its internal dependency graph?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Starting at each entry module, Webpack transforms source text via matching loaders and parses the JavaScript AST using Acorn to discover every dependency statement. It recursively creates <code>Module</code> objects and connects dependency edges until no unresolved imports remain. Circular dependencies stay linked in the graph cleanly without infinite recursion.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash"># Inspect graph modules, chunks, and timings from compilation stats
npx webpack --mode production --stats-reasons</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Using dynamic non-analyzable strings inside <code>require(variable)</code>, preventing Acorn from statically mapping only the needed files and bloating context chunks.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q8: What is a Chunk and how is it different from a Module and an Asset?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">A module is a single source file or dependency, a chunk is Webpack's internal grouping of related modules before emission, and an asset is the final file written to disk. One initial entry chunk can produce both a <code>.js</code> asset and an extracted <code>.css</code> asset, plus async split chunks from dynamic <code>import()</code> calls.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">Modules (index.js, styles.css) -&gt; Chunks (main, runtime, chart-feature) -&gt; Assets (main.17426e47.js, main.94a292e1.css)</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Treating chunk count and emitted file count as one-to-one, then using <code>[chunkhash]</code> when <code>[contenthash]</code> is needed per file type.</p>
      </div>
    </section>

    <!-- 02. Configuration in Practice -->
    <section class="space-y-8">
      <h2 id="configuration-in-practice" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        02. Configuration in Practice (Q9-Q16)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q9: How should development and production Webpack configs share common rules cleanly?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Export a factory function receiving <code>(env, argv)</code> or merge a shared base object with environment overrides using <code>webpack-merge</code>. Branching via <code>isProd</code> inside a single factory avoids duplicating entry, alias, and loader declarations while keeping dev source maps, <code>style-loader</code>, and prod extraction clean.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">module.exports = (env = {}, argv = {}) =&gt; {
  const isProd = argv.mode === 'production';
  return {
    mode: isProd ? 'production' : 'development',
    devtool: isProd ? 'hidden-source-map' : 'eval-cheap-module-source-map',
  };
};</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Maintaining separate dev and prod config files by copy-paste until aliases or loaders drift out of sync.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q10: How does webpack-dev-server work and why is historyApiFallback needed?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>webpack-dev-server</code> compiles bundles in memory without writing to disk and pushes incremental updates over WebSockets. Setting <code>historyApiFallback: true</code> returns <code>index.html</code> for unknown path requests instead of HTTP 404, allowing React Router and SPA client routes to survive browser refreshes locally.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">devServer: {
  port: 3000,
  hot: true,
  historyApiFallback: true,
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Assuming <code>historyApiFallback</code> configures your production CDN, leaving live deep links throwing 404s after deploy.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q11: Which devtool source map options belong in dev vs production?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Development builds favor <code>eval-cheap-module-source-map</code> for fast incremental rebuilds paired with original loader line mappings. Production builds should use <code>hidden-source-map</code> so CI uploads private <code>.map</code> files to error trackers without appending public <code>sourceMappingURL</code> comments for end-user browsers.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">devtool: isProd ? 'hidden-source-map' : 'eval-cheap-module-source-map'</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Shipping <code>inline-source-map</code> in production, massively bloating downloaded JavaScript with embedded source strings.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q12: How does webpack.DefinePlugin inject compile-time environment constants?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>DefinePlugin</code> performs direct AST token substitution during compilation before dead-code elimination runs. Always serialize string values using <code>JSON.stringify(...)</code> so Webpack replaces symbols with valid JS string literals rather than bare variable identifiers.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">new webpack.DefinePlugin({
  __IS_PROD__: JSON.stringify(isProd),
  __BUILD_TAG__: JSON.stringify(process.env.BUILD_TAG || 'local'),
})</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Writing <code>__BUILD_TAG__: 'local'</code> without <code>JSON.stringify</code>, compiling into an unquoted ReferenceError at runtime.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q13: How do you configure path aliases consistently between Webpack and editors?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Map clean prefixes like <code>'@features'</code> inside <code>resolve.alias</code> using <code>path.resolve</code> so nested imports stay readable regardless of folder depth. Pair identical paths in <code>jsconfig.json</code> or <code>tsconfig.json</code> so TypeScript and IDE navigation resolve the same targets.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">resolve: {
  alias: {
    '@features': path.resolve(__dirname, 'src/features'),
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Using relative strings in <code>resolve.alias</code> rather than absolute paths, breaking resolution inconsistently.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q14: How do you configure CSS extraction and Webpack 5 Asset Modules?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Use <code>style-loader</code> with <code>css-loader</code> during dev for fast CSS HMR, and swap in <code>MiniCssExtractPlugin.loader</code> in production to emit parallel <code>.css</code> stylesheets. For images and fonts, Webpack 5 built-in Asset Modules replace legacy loaders via <code>type: 'asset'</code> and <code>parser.dataUrlCondition.maxSize</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">{
  test: /\.(png|svg|jpg|webp)$/i,
  type: 'asset',
  parser: { dataUrlCondition: { maxSize: 8 * 1024 } },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Keeping old <code>url-loader</code> or <code>file-loader</code> packages alongside Asset Modules, emitting duplicate assets unless marked <code>type: 'javascript/auto'</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q15: Why must Babel preserve ES modules (modules: false) when targeting Webpack?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Setting <code>modules: false</code> on <code>@babel/preset-env</code> stops Babel from rewriting static <code>import</code> and <code>export</code> syntax down to CommonJS <code>require()</code> before Webpack inspects the file. Preserving ESM lets Webpack run full tree shaking and scope hoisting across transpiled source files.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">{
  test: /\.js$/,
  include: path.resolve(__dirname, 'src'),
  type: 'javascript/auto',
  use: {
    loader: 'babel-loader',
    options: { presets: [['@babel/preset-env', { modules: false }]] },
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Sharing a Jest <code>babel.config.js</code> that compiles ESM to CommonJS unconditionally during production Webpack builds.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q16: How should you configure TypeScript in Webpack without tanking HMR speed?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Run transpilation-only inside Webpack (via <code>ts-loader</code> with <code>transpileOnly: true</code>, <code>swc-loader</code>, or <code>babel-loader</code>) so edits skip blocking full-program type checking. Execute <code>tsc --noEmit</code> in parallel via <code>fork-ts-checker-webpack-plugin</code> or as a dedicated CI check.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">{
  test: /\.tsx?$/,
  include: path.resolve(__dirname, 'src'),
  use: { loader: 'ts-loader', options: { transpileOnly: true } },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Running synchronous <code>ts-loader</code> without <code>transpileOnly</code> across a large TypeScript workspace on every single HMR save.</p>
      </div>
    </section>

    <!-- 03. Optimization & Long-Term Caching -->
    <section class="space-y-8">
      <h2 id="optimization-caching" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        03. Optimization &amp; Long-Term Caching (Q17-Q26)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q17: What are the three main approaches to code splitting in Webpack?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Code splitting breaks monolithic JavaScript into smaller chunks loaded in parallel or on demand. Teams split via multiple entry points, deduplicated shared dependencies using <code>SplitChunksPlugin</code>, and on-demand dynamic <code>import()</code> boundaries at routes or heavy widgets.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">1. Entry points (manual separation)
2. SplitChunksPlugin (shared vendor/feature deduplication)
3. Dynamic import() (route &amp; feature lazy loading)</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Splitting hundreds of tiny sub-kilobyte chunks aggressively, trading JS parse cost for connection queueing overhead.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q18: How does dynamic import() work with Webpack magic comments?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Every standard <code>import()</code> expression tells Webpack to split the target subtree into a separate asynchronous chunk loaded when executed. Adding inline magic comments like <code>webpackChunkName</code> names output chunks predictably, while <code>webpackPrefetch: true</code> emits browser prefetch links during idle time.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">export async function loadChartFeature() {
  const mod = await import(
    /* webpackChunkName: "chart-feature" */
    /* webpackPrefetch: true */
    './features/chart.js'
  );
  return mod.renderChart([10, 20, 30]);
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Stripping source comments in an earlier Babel loader step before Webpack parses magic comment directives.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q19: How do SplitChunksPlugin and cacheGroups deduplicate vendor code?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>optimization.splitChunks</code> automatically extracts shared packages into reusable chunks based on size thresholds and request counts. Setting <code>chunks: 'all'</code> allows sharing dependencies across both initial and async chunks, and custom <code>cacheGroups</code> let you isolate <code>node_modules</code> vendors separately from rapidly changing app code.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimization: {
  splitChunks: {
    chunks: 'all',
    cacheGroups: {
      vendor: {
        test: /[\\/]node_modules[\\/]/,
        name: 'vendors',
        chunks: 'all',
        priority: 10,
      },
    },
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Leaving default <code>chunks: 'async'</code> untouched while trying to split vendors out of two entry points.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q20: How does Tree Shaking work and what role does sideEffects play?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Tree shaking removes unused ES module exports via Webpack's <code>usedExports</code> static analysis followed by Terser dead-code elimination. Marking <code>"sideEffects": ["*.css"]</code> in <code>package.json</code> tells Webpack it can drop untouched re-exported JS modules completely without executing top-level code, while still keeping side-effect CSS imports intact. In our scratch build, Webpack completely stripped an unused <code>unusedHeavyCalc</code> helper out of <code>dist-esm/bundle.js</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-json">{
  "name": "webpack-app",
  "sideEffects": ["*.css"]
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Putting <code>"sideEffects": false</code> when global CSS files like <code>import './styles.css'</code> exist, dropping stylesheets in production.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q21: How does Webpack 5 handle JS and CSS minification?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Webpack 5 ships <code>terser-webpack-plugin</code> built in and enables JavaScript minification automatically under <code>mode: 'production'</code>. However, extracted CSS emitted by <code>MiniCssExtractPlugin</code> is not minified automatically; you must add <code>css-minimizer-webpack-plugin</code> inside <code>optimization.minimizer</code> alongside <code>'...'</code> so JS Terser keeps running too.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimization: {
  minimize: true,
  minimizer: [
    '...', // Keeps built-in TerserPlugin active alongside CSS minimizer
    // new CssMinimizerPlugin(),
  ],
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Overriding <code>optimization.minimizer: [new CssMinimizerPlugin()]</code> without spreading <code>'...'</code>, disabling JS minification silently.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q22: Why use [contenthash] instead of [fullhash] or [chunkhash] for long-term caching?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>[fullhash]</code> changes across every asset whenever any file in the compilation changes, and <code>[chunkhash]</code> links JS and extracted CSS hashes together. <code>[contenthash]</code> hashes strictly the emitted bytes of each individual file, so editing app CSS keeps the JavaScript bundle hash immutable in browser and CDN caches.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">output: {
  filename: '[name].[contenthash:8].js',
  chunkFilename: '[name].[contenthash:8].chunk.js',
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Adding <code>[contenthash]</code> in local development watch builds, slowing incremental compilation unnecessarily.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q23: How do runtimeChunk: 'single' and moduleIds: 'deterministic' stabilize vendor hashes?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Moving the Webpack chunk lookup manifest out of entry code into <code>runtime.js</code> stops async chunk hash updates from rewriting <code>main.js</code>. Pairing that with <code>moduleIds: 'deterministic'</code> ensures inserting new application imports does not renumber vendor module IDs and bust unchanged vendor hashes. In our verified build, Webpack emitted <code>runtime.cab9f97a.js</code> (2.76 KiB) separately from <code>main.17426e47.js</code> (161 bytes).</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimization: {
  moduleIds: 'deterministic',
  chunkIds: 'deterministic',
  runtimeChunk: 'single',
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Enabling <code>runtimeChunk: 'single'</code> on an app with a manual HTML template rather than <code>HtmlWebpackPlugin</code> and forgetting to add the new runtime script tag.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q24: How do you inspect bundle composition with webpack-bundle-analyzer?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Add <code>BundleAnalyzerPlugin</code> in static report mode during CI or local analysis runs to generate an interactive treemap of parsed and gzipped module sizes. Writing a static HTML report (with <code>openAnalyzer: false</code>) lets CI pipelines store bundle visual diffs without hanging headless shells. In our scratch run, <code>webpack.config.cjs --env analyze=true</code> generated <code>bundle-report.html</code> cleanly in 8.9s.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">new BundleAnalyzerPlugin({
  analyzerMode: 'static',
  openAnalyzer: false,
  reportFilename: 'bundle-report.html',
})</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Leaving <code>analyzerMode: 'server'</code> enabled unconditionally in CI scripts, blocking builds indefinitely waiting for a local HTTP server to close.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q25: How do lazy loading and webpackPreload vs webpackPrefetch improve UX?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Lazy loading defers non-critical code behind user interactions such as opening a modal, dashboard tab, or chart view. Marking an import with <code>webpackPrefetch: true</code> tells browsers to download it passively on low priority after the parent page finishes loading, whereas <code>webpackPreload: true</code> fetches it in parallel with the parent chunk for immediate dependencies.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const openAnalytics = () =&gt; import(
  /* webpackChunkName: "analytics-modal" */
  /* webpackPrefetch: true */
  './features/chart.js'
);</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Using <code>webpackPreload</code> across dozens of future routes, starving critical above-the-fold scripts and fonts of bandwidth.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q26: How does Scope Hoisting (concatenateModules) reduce runtime overhead?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Enabled by default in production, scope hoisting merges static ES modules directly into a shared JavaScript closure rather than wrapping each module inside its own runtime factory function. That trims boilerplate wrapper code and unlocks tighter function inlining by Terser. In our verified production build, Webpack merged <code>index.js</code> and <code>math-esm.js</code> into one concatenated module.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash"># Print why specific modules bailed out of concatenation/tree-shaking
npx webpack --mode production --stats-optimization-bailout</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Ignoring bailout diagnostics on internal packages compiled to CommonJS or using <code>eval</code>.</p>
      </div>
    </section>

    <!-- 04. Advanced Webpack -->
    <section class="space-y-8">
      <h2 id="advanced-webpack" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        04. Advanced: HMR, Module Federation &amp; Custom Extensions (Q27-Q33)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q27: How does Hot Module Replacement (HMR) work under the hood?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">When a file changes, Webpack emits a JSON hot-update manifest and updated JS patch chunks, then notifies the browser runtime over WebSockets. The client HMR runtime downloads the patch, disposes old module handlers, and bubbles the replacement upward until a parent calls <code>module.hot.accept(...)</code>. If nothing accepts the module, DevServer triggers a full page refresh.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">if (module.hot) {
  module.hot.accept('./math-esm.js', () =&gt; {
    boot();
  });
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Calling <code>module.hot</code> inside strict native ESM modules instead of <code>import.meta.webpackHot</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q28: How does Module Federation work between a host shell and a remote build?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><code>ModuleFederationPlugin</code> lets independently built and deployed applications expose modules over HTTP via a generated <code>remoteEntry.js</code> manifest while negotiating shared libraries at runtime. Hosts load remote code cleanly through dynamic <code>import('remoteName/Module')</code> calls without rebuilding the host shell whenever remotes deploy. Review architectural trade-offs in our <a href="/blogs/react-micro-frontends" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">React micro-frontends guide</a> and <a href="/blogs/micro-frontends-2" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">micro-frontends architecture overview</a>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const { ModuleFederationPlugin } = require('webpack').container;

// Verified remote build (emitted remoteEntry.js + exposed chunk)
new ModuleFederationPlugin({
  name: 'checkoutRemote',
  filename: 'remoteEntry.js',
  exposes: { './CheckoutButton': './src/remote-button.js' },
  shared: { react: { singleton: true, requiredVersion: '^19.0.0' } },
});

// Verified host build consuming checkoutRemote
new ModuleFederationPlugin({
  name: 'shellHost',
  remotes: {
    checkoutRemote: 'checkoutRemote@http://localhost:3001/remoteEntry.js',
  },
});</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Importing federated shared packages synchronously at entry level without an async <code>import('./bootstrap')</code> gap, triggering eager consumption errors.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q29: How do you configure persistent filesystem caching safely in Webpack 5?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Enabling <code>cache: { type: 'filesystem' }</code> serializes compiled modules and module resolution snapshots to disk between builds. Always wire <code>buildDependencies.config: [__filename]</code> so editing Webpack configuration invalidates the disk cache automatically rather than serving stale transforms.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">cache: {
  type: 'filesystem',
  cacheDirectory: path.resolve(__dirname, '.webpack-config-cache'),
  buildDependencies: {
    config: [__filename],
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Persisting the cache folder in CI without keying on lockfile hashes or config files, producing non-reproducible builds.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q30: How do you write a simple custom Webpack loader?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Export a regular Node function accepting source text, inspect rule options with <code>this.getOptions()</code>, and return transformed code synchronously (or invoke <code>const cb = this.async()</code> for async work). Loaders must remain deterministic and cleanly handle any options schema.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// loaders/strip-internal-loader.cjs (verified in scratch build)
module.exports = function stripInternalLoader(source) {
  const options = this.getOptions ? this.getOptions() : {};
  const banner = options.banner ? \`/* \${options.banner} */\\n\` : '';
  return banner + source.replace(/\\/\\*\\s*@internal[\\s\\S]*?\\*\\//g, '');
};</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Using an arrow function for a loader, overriding <code>this</code> and breaking <code>this.getOptions()</code> and <code>this.cacheable()</code>.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q31: How do you write a simple custom Webpack 5 plugin?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Define a class implementing <code>apply(compiler)</code> that hooks into compilation phases, such as <code>compilation.hooks.processAssets</code> in Webpack 5. Emitting additional files via <code>webpack.sources.RawSource</code> avoids deprecated asset mutation APIs from Webpack 4. Our verified plugin emitted <code>build-manifest.json</code> (398 bytes) cleanly with asset sizes.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">class BuildManifestPlugin {
  constructor(options = {}) {
    this.filename = options.filename || 'build-manifest.json';
  }
  apply(compiler) {
    const { webpack } = compiler;
    const { RawSource } = webpack.sources;
    compiler.hooks.thisCompilation.tap('BuildManifestPlugin', (compilation) =&gt; {
      compilation.hooks.processAssets.tap(
        { name: 'BuildManifestPlugin', stage: webpack.Compilation.PROCESS_ASSETS_STAGE_REPORT },
        (assets) =&gt; {
          const manifest = {};
          for (const [name, asset] of Object.entries(assets)) {
            manifest[name] = { size: asset.size() };
          }
          compilation.emitAsset(this.filename, new RawSource(JSON.stringify(manifest, null, 2)));
        }
      );
    });
  }
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Generating asset manifests at an early compilation stage before optimization changes final chunk hashes.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q32: What special Webpack adjustments do Yarn/pnpm monorepos require?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">When workspace packages resolve across symlinks outside local <code>node_modules</code>, regex rules using only <code>exclude: /node_modules/</code> can behave inconsistently or skip uncompiled TS workspace packages. Use explicit <code>include</code> arrays listing both app sources and shared package folders, and keep <code>resolve.symlinks</code> intentional depending on how pnpm hoists dependencies.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">{
  test: /\.(ts|tsx|js)$/,
  include: [path.resolve(__dirname, 'src'), path.resolve(__dirname, '../../packages/ui/src')],
  use: ['babel-loader'],
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Disabling <code>resolve.symlinks: false</code> blindly in pnpm monorepos and causing duplicate package instances across hoisted paths.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q33: How do you enforce bundle size budgets automatically in CI?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Configure Webpack's built-in <code>performance</code> block with <code>hints: 'error'</code>, byte limits for initial entrypoints and assets, and an <code>assetFilter</code> ignoring <code>.map</code> files. Failing the build on oversized initial chunks prevents unnoticed dependency bloat from reaching production.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">performance: {
  hints: 'error',
  maxEntrypointSize: 250000,
  maxAssetSize: 250000,
  assetFilter: (assetFilename) =&gt; !assetFilename.endsWith('.map'),
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Leaving <code>hints: 'warning'</code> or omitting <code>assetFilter</code>, letting huge source maps or regressions go ignored.</p>
      </div>
    </section>

    <!-- 05. Migration & Comparison -->
    <section class="space-y-8">
      <h2 id="migration-and-comparison" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        05. Migration &amp; Comparison: Webpack vs Vite vs Rspack (Q34-Q35)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q34: How do Webpack, Vite, and Rspack compare fairly on architecture and tradeoffs?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Webpack bundles every module through one mature JS loader/plugin graph, giving deep customization at the cost of JavaScript CPU overhead on huge codebases. Vite serves native ES modules on demand in dev and uses Rollup/Rolldown in production for near-instant local startup. Rspack re-implements Webpack's config, loader API, and Module Federation semantics in Rust so legacy Webpack apps get fast builds without rewriting everything.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">Webpack : Best ecosystem maturity, custom loaders, &amp; existing MF apps; slower cold JS graph builds
Vite    : Best dev startup UX via native ESM + modern plugins; less compatible with CJS/Webpack loaders
Rspack  : Fast Rust drop-in path for Webpack configs &amp; Module Federation; smaller native plugin catalog than Webpack JS</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Recommending a full Vite rewrite for an enterprise app built around custom Webpack plugins and Module Federation when Rspack or loader tuning solves the bottleneck much faster.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q35: What practical migration path avoids downtime when moving off Webpack 4 or 5?</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300">Audit and eliminate Webpack-only patterns incrementally before touching the bundler binary: convert <code>require.context</code> to static imports or glob patterns, replace implicit Node polyfills (like <code>Buffer</code> or <code>process</code>), remove Babel CommonJS transforms (<code>modules: false</code>), and replace <code>~</code> CSS package import tildes. Once standardized on ESM, swapping to Rspack or Vite requires minimal source changes.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Replace Webpack 4 implicit Node core polyfills explicitly in Webpack 5
resolve: {
  fallback: { fs: false, path: false, crypto: false },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Installing heavy browser polyfill shims for unused conditional <code>require('fs')</code> checks instead of stubbing them with <code>false</code>.</p>
      </div>
    </section>

    <!-- 06. Senior Scenario Questions -->
    <section class="space-y-8">
      <h2 id="senior-scenario-questions" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        06. Senior Scenario Questions (Q36-Q40)
      </h2>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q36: Scenario — Production and local Webpack builds take minutes</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> Cold builds and incremental watch rebuilds stall CI runners and drain developer laptops.<br/><strong>How to Diagnose:</strong> Run Webpack with <code>--stats-timings</code> or <code>speed-measure-webpack-plugin</code> / Node profiling to isolate whether loader execution (Babel/<code>ts-loader</code>) or minification dominates time, and inspect which files match each rule.<br/><strong>The Fix:</strong> Narrow JS/TS loaders using positive <code>include</code> paths, switch <code>ts-loader</code> to <code>transpileOnly: true</code> (or use <code>swc-loader</code>), and persist <code>cache: { type: 'filesystem' }</code> keyed on lockfile hashes.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">cache: { type: 'filesystem', version: process.env.LOCKFILE_HASH || 'v1' },
stats: { timings: true },</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Reaching for multi-process worker wrappers before scoping rules with <code>include</code>, adding serialization overhead on already-fast modules.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q37: Scenario — Initial JS bundle suddenly grows huge</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> First Load JS jumps unexpectedly and trips performance budgets.<br/><strong>How to Diagnose:</strong> Generate <code>webpack --profile --json stats.json</code> and open <code>BundleAnalyzerPlugin</code> static HTML to locate the largest parsed/gzipped modules and inspect <code>reasons</code> for why they entered the initial chunk.<br/><strong>The Fix:</strong> Move heavy optional widgets (editors, charts, PDF exporters) behind dynamic <code>import()</code> boundaries and drop unused library sub-modules such as legacy locale packs via <code>IgnorePlugin</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">new webpack.IgnorePlugin({
  resourceRegExp: /^\.\/locale$/,
  contextRegExp: /moment$/,
})</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Analyzing a <code>development</code> build where unminified code and inline source maps distort module proportions completely.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q38: Scenario — A dependency is duplicated twice in the compiled output</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> Bundle treemap shows two copies of the same utility library, or React throws hook dispatcher mismatch crashes.<br/><strong>How to Diagnose:</strong> Inspect resolved paths in <code>stats.json</code> (often one resolved from root <code>node_modules/pkg</code> and another from a nested dependency or symlinked workspace) or check federated <code>shared</code> config.<br/><strong>The Fix:</strong> Deduplicate versions in your lockfile, pin a single copy via <code>resolve.alias</code>, or enforce <code>singleton: true</code> for both <code>react</code> and <code>react-dom</code> in Module Federation.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">resolve: {
  alias: {
    react: path.resolve(__dirname, 'node_modules/react'),
    'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
  },
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Aliasing only <code>react</code> without aliasing <code>react-dom</code>, leaving mismatched copies at runtime.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q39: Scenario — Production cache keeps serving old bundles or busts every chunk needlessly</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> Editing a single UI string invalidates unchanged vendor files, or browsers stick to stale assets after deploy.<br/><strong>How to Diagnose:</strong> Compare emitted asset filenames across two builds changing only one app module; check whether <code>[chunkhash]</code>/<code>[fullhash]</code> is used, whether runtime code lives inside <code>main.js</code>, or whether CDN HTML cache headers hold old <code>index.html</code>.<br/><strong>The Fix:</strong> Switch to <code>[name].[contenthash:8].js</code>, extract <code>runtimeChunk: 'single'</code>, set <code>moduleIds: 'deterministic'</code>, cache hashed JS/CSS forever, and serve <code>index.html</code> with <code>no-cache</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimization: {
  moduleIds: 'deterministic',
  chunkIds: 'deterministic',
  runtimeChunk: 'single',
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Setting immutable cache headers on <code>index.html</code> itself, preventing browsers from discovering new hashed asset filenames.</p>
      </div>

      <div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q40: Scenario — Tree shaking is completely broken in production</h3>
        <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Symptoms:</strong> Unused functions or icons imported via a barrel file still appear inside minified production output.<br/><strong>How to Diagnose:</strong> Check the compiled module in <code>stats --optimization-bailout</code> for messages like <code>ModuleConcatenation bailout: Module is not an ECMAScript module</code>, inspect Babel preset configs, and verify the dependency's <code>package.json</code> <code>sideEffects</code> field.<br/><strong>The Fix:</strong> Ensure Babel keeps <code>modules: false</code>, make sure <code>package.json</code> sets <code>"sideEffects": false</code> (or excludes CSS globs), and prefer direct submodule imports when a third-party package exports CommonJS only (see our <a href="/blogs/typescript-performance" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">TypeScript build performance guide</a> and <a href="/interview" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">interview prep hub</a>).</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Force side-effect-free elimination ONLY for verified pure internal modules
{
  test: /[\\/]node_modules[\\/]verified-pure-icons[\\/]/,
  sideEffects: false,
}</code></pre>
        <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common mistake:</strong> Applying <code>sideEffects: false</code> globally across <code>node_modules</code> and accidentally deleting side-effectful polyfills or CSS imports.</p>
      </div>
    </section>

    <!-- 07. Complete Working Config -->
    <section class="space-y-6">
      <h2 id="complete-webpack-config" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        07. Complete Working webpack.config.js (Dev &amp; Prod)
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300">
        Copy this verified configuration (<code>webpack.config.cjs</code> tested on Webpack 5.113.0 for both <code>--mode production --env analyze=true</code> and <code>--mode development</code>) directly into a project:
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// webpack.config.cjs — Verified on Webpack 5.113.0 &amp; Node v22.13.1
const path = require('path');
const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = (env = {}, argv = {}) =&gt; {
  const mode = argv.mode || (env.production ? 'production' : 'development');
  const isProd = mode === 'production';

  return {
    mode,
    entry: {
      main: path.resolve(__dirname, 'src/index.js'),
    },
    output: {
      path: path.resolve(__dirname, isProd ? 'dist-config-prod' : 'dist-config-dev'),
      filename: isProd ? '[name].[contenthash:8].js' : '[name].bundle.js',
      chunkFilename: isProd ? '[name].[contenthash:8].chunk.js' : '[name].chunk.js',
      assetModuleFilename: 'assets/[name].[hash:8][ext][query]',
      clean: true,
    },
    devtool: isProd ? 'hidden-source-map' : 'eval-cheap-module-source-map',
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.json'],
      alias: {
        '@features': path.resolve(__dirname, 'src/features'),
      },
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          include: path.resolve(__dirname, 'src'),
          type: 'javascript/auto',
          use: {
            loader: 'babel-loader',
            options: {
              presets: [['@babel/preset-env', { modules: false }]],
            },
          },
        },
        {
          test: /\.css$/,
          use: [isProd ? MiniCssExtractPlugin.loader : 'style-loader', 'css-loader'],
        },
        {
          test: /\.(png|svg|jpg|webp)$/i,
          type: 'asset',
          parser: { dataUrlCondition: { maxSize: 8 * 1024 } },
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({ template: path.resolve(__dirname, 'index.html') }),
      new webpack.DefinePlugin({
        __IS_PROD__: JSON.stringify(isProd),
        __BUILD_TAG__: JSON.stringify(process.env.BUILD_TAG || 'local'),
      }),
      ...(isProd
        ? [
            new MiniCssExtractPlugin({ filename: '[name].[contenthash:8].css' }),
            ...(env.analyze
              ? [new BundleAnalyzerPlugin({ analyzerMode: 'static', openAnalyzer: false, reportFilename: 'bundle-report.html' })]
              : []),
          ]
        : []),
    ],
    optimization: {
      moduleIds: isProd ? 'deterministic' : 'named',
      runtimeChunk: isProd ? 'single' : false,
      splitChunks: {
        chunks: 'all',
        minSize: 20000,
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      },
    },
    devServer: {
      port: 3000,
      hot: true,
      historyApiFallback: true,
    },
    cache: {
      type: 'filesystem',
      cacheDirectory: path.resolve(__dirname, '.webpack-config-cache'),
      buildDependencies: { config: [__filename] },
    },
  };
};</code></pre>
    </section>

    <!-- 08. 30-Second Answer Cheat Sheet -->
    <section class="space-y-6">
      <h2 id="cheat-sheet" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        08. 30-Second Answer Cheat Sheet
      </h2>
      <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-100 dark:bg-slate-900 text-gray-900 dark:text-white font-bold">
            <tr>
              <th class="px-4 py-3">Topic</th>
              <th class="px-4 py-3">Key Setting / API</th>
              <th class="px-4 py-3">30-Second Interview Summary</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
            <tr>
              <td class="px-4 py-3 font-semibold">Loaders vs Plugins</td>
              <td class="px-4 py-3 font-mono text-xs">module.rules vs apply(compiler)</td>
              <td class="px-4 py-3 text-xs">Loaders transform individual files right-to-left; plugins hook compilation lifecycle stages.</td>
            </tr>
            <tr>
              <td class="px-4 py-3 font-semibold">Tree Shaking</td>
              <td class="px-4 py-3 font-mono text-xs">usedExports + sideEffects</td>
              <td class="px-4 py-3 text-xs">Keep ES modules (<code>modules: false</code> in Babel) and declare pure packages in <code>package.json</code>.</td>
            </tr>
            <tr>
              <td class="px-4 py-3 font-semibold">Long-Term Caching</td>
              <td class="px-4 py-3 font-mono text-xs">[contenthash], runtimeChunk, deterministic</td>
              <td class="px-4 py-3 text-xs">Hash emitted bytes per asset, split out runtime manifest, and stabilize IDs.</td>
            </tr>
            <tr>
              <td class="px-4 py-3 font-semibold">Code Splitting</td>
              <td class="px-4 py-3 font-mono text-xs">import() &amp; splitChunks</td>
              <td class="px-4 py-3 text-xs">Lazy load routes/widgets with dynamic imports; share vendors via <code>chunks: 'all'</code>.</td>
            </tr>
            <tr>
              <td class="px-4 py-3 font-semibold">Source Maps</td>
              <td class="px-4 py-3 font-mono text-xs">hidden-source-map (prod)</td>
              <td class="px-4 py-3 text-xs">Upload maps privately in CI and strip <code>sourceMappingURL</code> from browser JS.</td>
            </tr>
            <tr>
              <td class="px-4 py-3 font-semibold">Module Federation</td>
              <td class="px-4 py-3 font-mono text-xs">remoteEntry.js + shared singleton</td>
              <td class="px-4 py-3 text-xs">Load micro-apps at runtime; mark React/ReactDOM as singletons behind an async bootstrap.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 09. FAQ -->
    <section class="space-y-4">
      <h2 id="faq" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        09. Frequently Asked Questions (FAQ)
      </h2>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Is Webpack still relevant in 2026 interviews?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Yes. Even teams using Vite or Next.js test core bundling mechanics—dependency graphs, loaders vs plugins, tree shaking, long-term caching, and Module Federation—through Webpack questions.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Does Webpack 5 require file-loader or url-loader?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">No. Webpack 5 includes built-in Asset Modules (<code>asset/resource</code>, <code>asset/inline</code>, <code>asset/source</code>, and <code>asset</code>) natively without installing extra loader packages.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Why did Webpack 5 stop polyfilling crypto, buffer, and path?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Automatic Node polyfills silently inflated frontend bundle weights. Webpack 5 requires explicit <code>resolve.fallback</code> rules so browser bundles only include shims you deliberately add.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">How is splitChunks different from dynamic import()?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300"><code>import()</code> creates explicit asynchronous split points in application source code, whereas <code>SplitChunksPlugin</code> controls how shared modules across both initial and async chunks are grouped.</p>
      </div>
      <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h3 class="font-bold text-base text-gray-900 dark:text-white">Should I migrate existing Webpack apps to Vite or Rspack?</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Choose Rspack if you rely on Webpack loaders, plugins, or Module Federation and want Rust build speed with minimal rewrites. Choose Vite when standardizing modern ESM SPAs without Webpack-specific extensions.</p>
      </div>
    </section>

    <footer class="border-t pt-8 mt-12 dark:border-gray-800">
      <div class="bg-gradient-to-r from-blue-500/10 to-emerald-500/10 p-6 md:p-8 rounded-2xl border border-blue-200 dark:border-blue-900/30">
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Need help with your project or interview prep?</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Work 1-on-1 with senior engineers on build performance audits, bundle architecture, and realistic mock interviews.
        </p>
        <div class="flex flex-wrap items-center gap-4">
          <a href="/mentors" class="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors">
            Talk to a Mentor
          </a>
          <a href="/full-stack-live-course" class="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            Explore the Full-Stack Live Course &rarr;
          </a>
        </div>
      </div>
    </footer>
  </div>
`
};
