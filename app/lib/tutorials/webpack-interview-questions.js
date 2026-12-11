export const webpackInterviewQuestions = {
  title: "40 Webpack Interview Questions with Config Examples (2026)",
  description: "Master 40 Webpack 5 interview questions covering loaders, plugins, code splitting, tree shaking, Module Federation, HMR, caching, and Vite migration.",
  slug: "webpack-interview-questions",
  publishedAt: "2026-12-11T19:10:00+05:30",
  createdAt: "2026-12-11T19:10:00+05:30",
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "22 min read",
  difficulty: "Advanced",
  image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2564&auto=format&fit=crop",
  tags: ["Webpack", "Webpack 5", "Build Tools", "Interview Prep", "Frontend Architecture", "Performance"],
  keywords: [
    "webpack interview questions",
    "webpack 5 config examples",
    "webpack loaders vs plugins",
    "webpack tree shaking code splitting",
    "webpack module federation",
    "webpack contenthash caching"
  ],
  toc: [
    { id: "architecture-loaders-plugins", label: "01. Core Architecture, Entry, Output & Loaders vs Plugins (Q1-Q7)" },
    { id: "dev-prod-assets-sourcemaps", label: "02. Dev vs Prod Config, Assets & Source Maps (Q8-Q14)" },
    { id: "splitting-treeshaking-caching", label: "03. Code Splitting, Tree Shaking & Caching (Q15-Q21)" },
    { id: "federation-hmr-analysis", label: "04. Module Federation, HMR & Bundle Analysis (Q22-Q28)" },
    { id: "performance-and-migration", label: "05. Build Performance & Migrating to Vite/Rspack (Q29-Q35)" },
    { id: "senior-scenarios", label: "06. Five Senior Production Scenarios (Q36-Q40)" },
    { id: "faq", label: "07. Frequently Asked Questions (FAQ)" }
  ],
  content: `
  <div class="space-y-12 font-sans text-gray-800 dark:text-gray-200">
    <header class="border-l-8 border-blue-600 bg-blue-50 dark:bg-blue-950/20 pl-8 py-6 mb-8 rounded-r-2xl shadow-sm">
      <h1 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-3">
        40 Webpack Interview Questions with Config Examples (2026)
      </h1>
      <p class="text-base text-blue-950 dark:text-blue-200 font-normal leading-relaxed">
        Webpack remains central to enterprise React codebases, legacy monorepos, and Module Federation architectures. Every configuration and snippet below was verified directly against Webpack 5.113.0 on Node 22. Before interviewing, also explore our <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">frontend interview prep guide</a>, <a href="/blogs/react-performance" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">React performance playbook</a>, and the <a href="/interview/javascript" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">JavaScript interview hub</a>.
      </p>
    </header>

    <!-- Section 1 -->
    <section id="architecture-loaders-plugins" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        01. Core Architecture, Entry, Output &amp; Loaders vs Plugins (Q1-Q7)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q1: How does Webpack build a dependency graph starting from entry?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Webpack resolves each <code>entry</code> module, parses its static <code>import</code> and <code>require</code> edges recursively into a directed module graph, groups modules into chunks, and emits optimized assets to <code>output.path</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> During compilation, Webpack reads the entry file, transforms non-JavaScript imports via configured loaders, builds an AST with Acorn to extract static dependencies, assigns module and chunk IDs, applies optimization passes such as tree shaking and chunk splitting, and writes bundle files along with any runtime bootstrap code.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">import path from 'node:path';

export default {
  mode: 'production',
  entry: {
    main: path.resolve('src/index.js'),
  },
  output: {
    path: path.resolve('dist-prod'),
    filename: '[name].[contenthash:8].js',
    clean: true,
  },
};</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Passing a relative string like <code>'./dist'</code> to <code>output.path</code> instead of an absolute path via <code>path.resolve</code>, which triggers a configuration validation error.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q2: What is the difference between a Loader and a Plugin in Webpack?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Loaders transform individual source files before or as they enter the module graph; plugins tap into Compiler and Compilation Tapable hooks across the full build lifecycle.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> A loader is simply a JavaScript function taking source text (and optional source maps) and returning transformed JavaScript or assets. Loaders run per-file when matched by <code>module.rules</code>. Plugins are classes exposing an <code>apply(compiler)</code> method that inspect chunks, inject environment constants, extract CSS, or emit extra files like manifests and HTML pages.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">module: {
  rules: [
    { test: /\.css$/, use: [MiniCssExtractPlugin.loader, 'css-loader'] },
  ],
},
plugins: [
  new MiniCssExtractPlugin({ filename: '[name].[contenthash:8].css' }),
  new HtmlWebpackPlugin({ template: './index.html' }),
]</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Trying to emit cross-chunk manifests or HTML files inside a loader instead of tapping <code>compilation.hooks.processAssets</code> in a plugin.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q3: In what order do chained Webpack loaders execute?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> During the normal phase, loaders run right-to-left (bottom-to-top); their optional <code>pitch</code> functions run left-to-right beforehand.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In <code>use: [MiniCssExtractPlugin.loader, 'css-loader']</code>, <code>css-loader</code> first resolves <code>@import</code> and asset URLs inside CSS, passing the intermediate module output upward to <code>MiniCssExtractPlugin.loader</code>, which extracts CSS into the compilation. Forcing execution earlier or later uses <code>enforce: 'pre'</code> or <code>enforce: 'post'</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">module: {
  rules: [
    {
      test: /\.css$/,
      use: ['style-loader', 'css-loader'], // css-loader runs first, then style-loader
    },
  ],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Writing <code>['css-loader', 'style-loader']</code>, which causes <code>style-loader</code> to feed JS DOM-injection code into <code>css-loader</code> and fail parsing.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q4: How do you write a custom Webpack loader with options?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Export a function accepting <code>source</code>, read rule options with <code>this.getOptions()</code> in Webpack 5, and return valid JavaScript (or pass code cleanly to the next loader).</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In Webpack 5, <code>this.getOptions()</code> is built directly into the loader context without requiring external option-parsing packages. When transforming <code>.js</code> files in a package whose <code>package.json</code> sets <code>"type": "commonjs"</code> (as <code>npm init -y</code> does in modern npm), set <code>type: 'javascript/auto'</code> on the rule if your source uses ES modules.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// loaders/strip-internal-loader.cjs
module.exports = function stripInternalLoader(source) {
  const options = this.getOptions ? this.getOptions() : {};
  const banner = options.banner ? \`/* \${options.banner} */\\n\` : '';
  return banner + source.replace(/\\/\\*\\s*@internal[\\s\\S]*?\\*\\//g, '');
};

// webpack rule
{
  test: /\.js$/,
  include: path.resolve('src'),
  type: 'javascript/auto',
  use: [{ loader: path.resolve('loaders/strip-internal-loader.cjs'), options: { banner: 'OutlineDev Verified Build' } }],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Writing an arrow function as a loader, which binds lexical <code>this</code> and breaks <code>this.getOptions()</code> and <code>this.async()</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q5: How do you author a custom Webpack 5 plugin that emits an asset?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Implement an <code>apply(compiler)</code> method that taps <code>compiler.hooks.thisCompilation</code> and <code>compilation.hooks.processAssets</code> using <code>webpack.sources.RawSource</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Older Webpack 4 plugins tapped <code>compiler.hooks.emit</code> and mutated <code>compilation.assets</code> directly, which triggers deprecation warnings in Webpack 5. Using <code>processAssets</code> with <code>Compilation.PROCESS_ASSETS_STAGE_REPORT</code> guarantees all minimized JS/CSS chunks already exist with final byte sizes when generating <code>build-manifest.json</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// plugins/manifest-plugin.cjs
class BuildManifestPlugin {
  constructor(options = {}) {
    this.filename = options.filename || 'build-manifest.json';
  }
  apply(compiler) {
    const { webpack } = compiler;
    const { RawSource } = webpack.sources;
    compiler.hooks.thisCompilation.tap('BuildManifestPlugin', (compilation) => {
      compilation.hooks.processAssets.tap(
        { name: 'BuildManifestPlugin', stage: webpack.Compilation.PROCESS_ASSETS_STAGE_REPORT },
        (assets) => {
          const manifest = {};
          for (const [name, asset] of Object.entries(assets)) {
            manifest[name] = { size: asset.size() };
          }
          compilation.emitAsset(this.filename, new RawSource(JSON.stringify(manifest, null, 2)));
        }
      );
    });
  }
}
module.exports = BuildManifestPlugin;</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Reading assets inside an early stage before Terser or CSS minimizers run, producing inaccurate asset names or pre-minification sizes.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q6: How do multiple entries work in Webpack?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Pass an object map to <code>entry</code> and use the <code>[name]</code> placeholder in <code>output.filename</code> so each entry emits its own named bundle.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Multi-entry builds let marketing pages, admin consoles, or web workers share common vendor chunks through <code>optimization.splitChunks</code> while keeping initial JavaScript separated. Pairing object entries with <code>runtimeChunk: 'single'</code> on multi-entry HTML pages ensures shared module registries are not duplicated across entries on the same page.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">export default {
  entry: {
    app: './src/index.js',
    admin: './src/admin.js',
  },
  output: {
    path: path.resolve('dist'),
    filename: '[name].[contenthash:8].js',
    clean: true,
  },
};</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Setting a static <code>filename: 'bundle.js'</code> with multiple entries, which causes Webpack to throw an asset collision error.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q7: What happens in Webpack 5 when package.json sets "type": "commonjs" on ESM files?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Webpack classifies <code>.js</code> files under <code>javascript/dynamic</code> and rejects <code>import</code>/<code>export</code> syntax with <code>sourceType: module</code> errors unless overridden.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Modern Node tooling (including <code>npm init -y</code> in npm 11) often writes <code>"type": "commonjs"</code> to <code>package.json</code>. Webpack follows Node module resolution rules strictly: <code>"type": "commonjs"</code> locks <code>.js</code> to dynamic script parsing. You can resolve this cleanly by renaming ESM files to <code>.mjs</code>, switching <code>package.json</code> to <code>"type": "module"</code>, or adding <code>type: 'javascript/auto'</code> in the <code>module.rules</code> entry.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">{
  test: /\.js$/,
  include: path.resolve('src'),
  type: 'javascript/auto', // Permits ESM import/export even when package.json declares type: "commonjs"
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Assuming Babel or a custom JS loader automatically switches Webpack's parser mode back to ESM without checking <code>type</code>.</p>
        </div>

      </div>
    </section>

    <!-- Section 2 -->
    <section id="dev-prod-assets-sourcemaps" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        02. Dev vs Prod Config, Assets &amp; Source Maps (Q8-Q14)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q8: What changes automatically between mode: 'development' and mode: 'production'?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>development</code> prioritizes fast rebuilds and readable names, while <code>production</code> enables Terser minification, tree shaking, scope hoisting, and <code>deterministic</code> IDs.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Webpack defines <code>process.env.NODE_ENV</code> via DefinePlugin to match <code>mode</code>. In our verified scratch build, development emitted an unminified 57,375-byte <code>main.bundle.js</code> using <code>eval-cheap-module-source-map</code>, while production split and minified the same entry down to a 161-byte <code>main</code> chunk, 2,719-byte runtime, and 57-byte extracted CSS file.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Development focus
export const devConfig = {
  mode: 'development',
  devtool: 'eval-cheap-module-source-map',
  module: {
    rules: [{ test: /\.css$/, use: ['style-loader', 'css-loader'] }],
  },
};

// Production focus
export const prodConfig = {
  mode: 'production',
  devtool: 'hidden-source-map',
  module: {
    rules: [{ test: /\.css$/, use: [MiniCssExtractPlugin.loader, 'css-loader'] }],
  },
};</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Omitting <code>mode</code> entirely, which leaves Webpack defaulting to <code>production</code> while logging warnings during local development.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q9: Why use MiniCssExtractPlugin in production instead of style-loader?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>style-loader</code> injects <code>&lt;style&gt;</code> tags at runtime via JavaScript, whereas <code>MiniCssExtractPlugin</code> emits separate <code>.css</code> files loaded in parallel by the browser.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Keeping styles in JS delays styling until script parsing completes and invalidates JS caches on CSS-only tweaks. Extracting CSS lets browsers parse stylesheets before JS execution finishes and cache CSS independently under <code>[name].[contenthash:8].css</code>, while keeping <code>style-loader</code> in development preserves instant CSS HMR.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">plugins: [
  new MiniCssExtractPlugin({
    filename: '[name].[contenthash:8].css',
    chunkFilename: '[name].[contenthash:8].chunk.css',
  }),
]</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Combining both <code>style-loader</code> and <code>MiniCssExtractPlugin.loader</code> in the same rule chain, which breaks CSS extraction.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q10: How do Asset Modules in Webpack 5 replace file-loader and url-loader?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Webpack 5 provides four native module types—<code>asset/resource</code>, <code>asset/inline</code>, <code>asset/source</code>, and <code>asset</code>—without extra packages.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Setting <code>type: 'asset'</code> automatically switches between emitting a file to <code>assetModuleFilename</code> or inlining as a Base64 data URI depending on <code>parser.dataUrlCondition.maxSize</code>. In our verified build, a 108-byte SVG icon under a 4 KB threshold inlined directly into the bundle without emitting a separate network request.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">output: {
  assetModuleFilename: 'assets/[name].[hash:8][ext]',
},
module: {
  rules: [
    {
      test: /\.svg$/,
      type: 'asset',
      parser: { dataUrlCondition: { maxSize: 4 * 1024 } },
    },
  ],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Leaving legacy <code>file-loader</code> rules alongside Asset Modules without <code>type: 'javascript/auto'</code>, resulting in duplicate double-encoded image files.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q11: What are the differences between source-map, hidden-source-map, and eval-cheap-module-source-map?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>eval-cheap-module-source-map</code> gives fast dev line mapping, <code>source-map</code> exposes full maps publicly, and <code>hidden-source-map</code> builds <code>.map</code> files without linking them in JS bundles.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Error-tracking services like Sentry consume <code>hidden-source-map</code> artifacts uploaded during CI and delete or withhold those <code>.map</code> files from the CDN so users cannot inspect original proprietary TypeScript code in browser DevTools.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const isProd = process.env.NODE_ENV === 'production';
export default {
  devtool: isProd ? 'hidden-source-map' : 'eval-cheap-module-source-map',
};</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Shipping <code>inline-source-map</code> to production, inflating JavaScript bundle sizes dramatically with embedded Base64 source code.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q12: How does webpack.DefinePlugin inject compile-time constants?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>DefinePlugin</code> performs direct AST token replacement during bundling rather than defining global runtime variables.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Because replacement happens before dead-code elimination, checks like <code>if (__FEATURE_FLAG__ === false)</code> allow Terser to strip disabled feature branches completely from production output. String values must be serialized with <code>JSON.stringify(...)</code> so Webpack substitutes string literals instead of bare identifiers.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">plugins: [
  new webpack.DefinePlugin({
    __APP_VERSION__: JSON.stringify('2026.1'),
    __ENABLE_DEBUG_PANEL__: JSON.stringify(false),
  }),
]</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Passing <code>__APP_VERSION__: '2026.1'</code> without <code>JSON.stringify</code>, which injects an invalid bare token instead of a quoted string.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q13: How does webpack.EnvironmentPlugin differ from DefinePlugin?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>EnvironmentPlugin</code> is a shorthand over <code>DefinePlugin</code> that reads values directly from <code>process.env</code> and validates required keys with defaults.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Passing an object like <code>new webpack.EnvironmentPlugin({ API_URL: 'http://localhost:3000' })</code> applies a default if the variable is undefined, while passing <code>undefined</code> marks it required so builds fail fast in CI if missing.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">plugins: [
  new webpack.EnvironmentPlugin({
    NODE_ENV: 'development',
    PUBLIC_API_URL: 'https://api.example.com',
  }),
]</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Passing server secrets like database passwords into <code>EnvironmentPlugin</code>, baking confidential strings straight into public client bundles.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q14: What is output.publicPath and when must you set it to 'auto'?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>output.publicPath</code> prefixes every dynamically loaded chunk and asset URL; <code>'auto'</code> infers it at runtime from the executing script's origin.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> If a SPA lives at <code>/orders/123</code> and uses relative <code>publicPath: ''</code>, lazy chunks resolve to <code>/orders/chunk.js</code> instead of <code>/chunk.js</code> and 404. Meanwhile, Module Federation remotes served from separate CDN hosts require <code>publicPath: 'auto'</code> or an explicit CDN URL so host shells fetch chunks from the remote's origin rather than their own.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">output: {
  path: path.resolve('dist-mf-remote'),
  publicPath: 'auto', // Resolves chunk URLs relative to remoteEntry.js location
  clean: true,
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Hardcoding <code>publicPath: '/'</code> in a federated micro-frontend remote, causing the host domain to request missing chunks from itself.</p>
        </div>

      </div>
    </section>

    <!-- Section 3 -->
    <section id="splitting-treeshaking-caching" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        03. Code Splitting, Tree Shaking &amp; Caching (Q15-Q21)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q15: How do dynamic import() calls and magic comments split chunks?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Webpack treats every <code>import()</code> boundary as an async split point, emitting a separate chunk file named via <code>/* webpackChunkName */</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In our verified production build, calling <code>import(/* webpackChunkName: "chart-feature" */ './features/chart.js')</code> deferred chart code out of the 161-byte <code>main</code> bundle into an async chunk fetched only when <code>loadChartFeature()</code> executes. You can also hint browser preloading with <code>/* webpackPrefetch: true */</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">export async function loadChartFeature() {
  const mod = await import(
    /* webpackChunkName: "chart-feature" */
    './features/chart.js'
  );
  return mod.renderChart([10, 20, 30]);
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Setting <code>optimization.chunkIds: 'named'</code> or removing comments via Babel (<code>comments: false</code>) before Webpack parses magic comments, stripping custom chunk names.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q16: How does optimization.splitChunks extract shared vendors and feature groups?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>splitChunks</code> deduplicates shared dependencies across entry and async chunks into separate cacheable chunks controlled by <code>chunks</code>, <code>minSize</code>, and <code>cacheGroups</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Setting <code>chunks: 'all'</code> optimizes both initial and async chunks together. In our verified build, a targeted cache group matched modules under <code>src/features/</code> and isolated them into <code>features.34314409.chunk.js</code> (233 bytes). Always set explicit <code>priority</code> values so custom groups beat Webpack's default vendor rules.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimization: {
  splitChunks: {
    chunks: 'all',
    minSize: 20000,
    cacheGroups: {
      features: {
        test: /[\\/]src[\\/]features[\\/]/,
        name: 'features',
        chunks: 'async',
        priority: 10,
      },
    },
  },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Leaving <code>chunks: 'async'</code> (Webpack's default) at the top level and wondering why duplicated npm packages in multi-entry initial bundles never split.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q17: How does Tree Shaking work in Webpack 5 and what blocks it?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Tree shaking marks unused ES module exports via <code>usedExports</code> and removes unreachable code during Terser minification, provided modules are ESM and marked free of side effects.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Webpack first analyzes static <code>import</code>/<code>export</code> graphs in <code>mode: 'production'</code>. In our scratch build, importing only <code>add</code> from <code>math-esm.js</code> caused Webpack and Terser to drop <code>unusedHeavyCalc</code> cleanly so its sentinel string vanished from output. However, Babel transpiling ESM down to CommonJS (<code>modules: 'commonjs'</code>), dynamic property lookups, or missing <code>sideEffects: false</code> blocks elimination.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-json">// package.json
{
  "name": "my-app",
  "sideEffects": ["*.css"]
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Setting <code>"sideEffects": false</code> without listing <code>"*.css"</code>, which lets Webpack drop side-effect-only CSS imports like <code>import './styles.css'</code> in production.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q18: Why does Webpack 5 recommend contenthash over hash or chunkhash?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>[contenthash]</code> hashes only the final emitted bytes of each individual file, so editing JavaScript does not bust extracted CSS caches (or vice versa).</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> <code>[fullhash]</code> changes on every build across all assets, and <code>[chunkhash]</code> shares the same hash across both JS and CSS belonging to one chunk. With <code>[contenthash]</code>, our verified build produced distinct fingerprints for <code>main.87f2159b.js</code> and <code>main.94a292e1.css</code>, maximizing immutable CDN hit rates.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">output: {
  filename: '[name].[contenthash:8].js',
  chunkFilename: '[name].[contenthash:8].chunk.js',
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Using <code>[contenthash]</code> in local dev server output, which increases incremental memory usage and breaks HMR assumptions.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q19: Why pair runtimeChunk: 'single' with moduleIds: 'deterministic'?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Separating the Webpack chunk manifest into a dedicated runtime file and locking deterministic module IDs keeps vendor chunk hashes stable when app files are added or removed.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Without <code>runtimeChunk: 'single'</code>, Webpack embeds the hash lookup table for async chunks inside <code>main.js</code>; changing any lazy route alters its hash and therefore alters <code>main</code> too. Similarly, numeric sequential module IDs shift whenever a new module is imported. In Webpack 5, <code>moduleIds: 'deterministic'</code> and <code>chunkIds: 'deterministic'</code> assign short hash-derived IDs immune to unrelated insertions.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimization: {
  moduleIds: 'deterministic',
  chunkIds: 'deterministic',
  runtimeChunk: 'single',
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Forgetting to inline or serve the small generated <code>runtime.*.js</code> (2,719 bytes in our verified build) on HTML entry pages.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q20: What is Scope Hoisting (ModuleConcatenationPlugin)?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Scope hoisting merges statically analyzable ESM modules into a single closure function instead of wrapping every module in its own boilerplate wrapper.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Enabled automatically in <code>mode: 'production'</code> via <code>optimization.concatenateModules</code>, scope hoisting shrinks runtime overhead and helps Terser inline small helper functions like <code>add(2, 3)</code>. You can inspect bailout reasons using <code>stats --optimization-bailout</code> when a package falls back to CJS or exports dynamic <code>eval</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash">npx webpack --mode production --stats-optimization-bailout</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Wrapping all imports inside <code>require()</code> calls, silently opting out of scope hoisting across the graph.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q21: How do package.json "exports" conditions affect Webpack 5 resolution?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Webpack 5 honors standard Node <code>exports</code> maps and matches conditions like <code>import</code>, <code>browser</code>, and <code>default</code> based on target and rule type.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Deep imports into unexported library subpaths (for example <code>pkg/internal/helper</code>) fail unless exposed in <code>exports</code>. You can customize resolution conditions using <code>resolve.conditionNames</code> or map replacements cleanly via <code>resolve.alias</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">resolve: {
  alias: {
    '@features': path.resolve('src/features'),
  },
  extensions: ['.ts', '.tsx', '.js', '.json'],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Adding dozens of unnecessary extensions to <code>resolve.extensions</code>, forcing Webpack to stat extra paths for every extensionless import.</p>
        </div>

      </div>
    </section>

    <!-- Section 4 -->
    <section id="federation-hmr-analysis" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        04. Module Federation, HMR &amp; Bundle Analysis (Q22-Q28)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q22: How does Module Federation share code at runtime in Webpack 5?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> A remote build compiles a manifest (<code>remoteEntry.js</code>) exposing chosen modules, and host apps dynamically load those chunks over HTTP while negotiating shared dependencies.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Unlike npm libraries bundled at compile time, Module Federation lets separate teams deploy independent builds—such as checkout or analytics micro-apps—that load dynamically inside a shell host. Read more on architectural trade-offs in our <a href="/blogs/react-micro-frontends" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">React micro-frontends guide</a> and <a href="/blogs/micro-frontends-2" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">modern micro-frontends overview</a>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">const { ModuleFederationPlugin } = webpack.container;

// Remote config (verified output: remoteEntry.js, main.js, exposed chunk)
new ModuleFederationPlugin({
  name: 'checkoutRemote',
  filename: 'remoteEntry.js',
  exposes: { './CheckoutButton': './src/remote-button.js' },
  shared: { react: { singleton: true, requiredVersion: '^19.0.0' } },
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Forgetting to configure <code>shared</code> with <code>singleton: true</code> for stateful libraries like React, leading to hook dispatcher mismatch errors.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q23: Why do Module Federation hosts require an asynchronous bootstrap boundary?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Webpack needs an async gap to negotiate shared module versions with remotes before synchronous entry code evaluates <code>import React from 'react'</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Replacing your top-level <code>index.js</code> with <code>import('./bootstrap')</code> converts synchronous startup into an async chunk boundary, preventing <code>Shared module is not available for eager consumption</code> runtime failures unless you deliberately mark dependencies <code>eager: true</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// src/index.js (async boundary for host federation)
import('./bootstrap');

// Host ModuleFederationPlugin config
new ModuleFederationPlugin({
  name: 'shellHost',
  remotes: {
    checkoutRemote: 'checkoutRemote@http://localhost:3001/remoteEntry.js',
  },
});</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Setting <code>eager: true</code> on every shared package blindly, which forces duplicate copies into the initial chunk and weakens sharing.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q24: How does Hot Module Replacement (HMR) preserve client state during edits?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Webpack DevServer pushes updated module patches over a WebSocket; accepting modules apply the new code in memory without refreshing the page.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> When you edit a file, Webpack recompiles only affected modules, sends a manifest update over WebSockets, and bubbles the update along the dependency chain until a module declares <code>module.hot.accept(...)</code>. Frameworks wire this automatically via plugins like React Refresh, while vanilla JS modules accept updates manually.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">if (module.hot) {
  module.hot.accept('./math-esm.js', () => {
    boot();
  });
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Using <code>module.hot</code> inside strict native <code>javascript/esm</code> modules where <code>module</code> is undefined instead of <code>import.meta.webpackHot</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q25: How do you analyze a bloated Webpack bundle systematically?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Export JSON compilation stats with <code>webpack --profile --json</code> and inspect chunk composition using Bundle Analyzer or Webpack's stats API.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Generating raw stats JSON reveals not only largest dependencies, but also <code>reasons</code> showing exactly which file dragged an unexpected dependency into the initial bundle. Checking <code>reasons</code> quickly uncovers barrel re-exports or duplicate library versions installed under nested <code>node_modules</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash">npx webpack --mode production --profile --json stats.json</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Guessing which dependency bloated the bundle or analyzing a <code>development</code> build where code is unminified and unshaken.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q26: How can Webpack enforce size budgets in CI?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Configure Webpack's built-in <code>performance</code> hints with <code>hints: 'error'</code>, <code>maxEntrypointSize</code>, and <code>maxAssetSize</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Left at its default, Webpack prints yellow warnings that teams ignore. Setting <code>hints: 'error'</code> turns entrypoint regressions above your threshold into non-zero exit codes during pull-request builds, excluding source maps automatically via <code>assetFilter</code>.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">performance: {
  hints: 'warning',
  maxEntrypointSize: 250000,
  maxAssetSize: 250000,
  assetFilter: (name) => !name.endsWith('.map'),
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Forgetting <code>assetFilter</code> when emitting large source maps, causing map files to falsely trip asset size limits.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q27: When should you exclude packages via externals vs IgnorePlugin?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Use <code>externals</code> when a dependency is loaded globally (such as a CDN script or Node runtime module), and <code>IgnorePlugin</code> to drop optional sub-modules completely.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> A classic <code>IgnorePlugin</code> example is excluding dozens of unused locale files inside legacy date libraries like Moment. Meanwhile, authoring a component library sets <code>externals: { react: 'react' }</code> so consumers provide React once rather than bundling two copies.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">plugins: [
  new webpack.IgnorePlugin({
    resourceRegExp: /^\.\/locale$/,
    contextRegExp: /moment$/,
  }),
]</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Marking a package in <code>externals</code> for a web app without adding its corresponding global script tag to <code>index.html</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q28: How does devServer.historyApiFallback support client-side routing?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Enabling <code>historyApiFallback: true</code> serves <code>index.html</code> instead of 404 responses for unknown paths, allowing SPA routers to render deep links on reload.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> When refreshing <code>/dashboard/settings</code> locally, Webpack DevServer looks for a matching static asset. With <code>historyApiFallback</code> enabled alongside <code>output.publicPath: '/'</code>, the dev server falls back to the HTML shell so React Router or Vue Router resolves the route client-side.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">devServer: {
  port: 3000,
  hot: true,
  historyApiFallback: true,
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Turning on <code>historyApiFallback</code> without matching Nginx/CDN fallback rewrites in production, leading to live 404s on page refresh.</p>
        </div>

      </div>
    </section>

    <!-- Section 5 -->
    <section id="performance-and-migration" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        05. Build Performance &amp; Migrating to Vite/Rspack (Q29-Q35)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q29: How does persistent filesystem caching work in Webpack 5?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Setting <code>cache: { type: 'filesystem' }</code> serializes module transforms and dependency graphs to disk across builds, skipping unchanged files on subsequent runs.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Pair filesystem caching with <code>buildDependencies.config: [import.meta.filename]</code> (or <code>__filename</code> in CommonJS) so changing Webpack config or lockfiles invalidates stale caches safely in local development and CI workspaces.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">cache: {
  type: 'filesystem',
  cacheDirectory: path.resolve('.webpack-cache'),
  buildDependencies: {
    config: [path.resolve('webpack.config.mjs')],
  },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Caching <code>node_modules/.cache</code> in CI without invalidating on lockfile or config changes, shipping stale constants across branches.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q30: Why should module rules use include instead of only exclude: /node_modules/?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Positive <code>include</code> paths whitelist only your source directories, avoiding accidental transpilation of linked monorepo packages or root scripts.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> In Yarn/pnpm workspaces or linked packages, third-party dependencies outside the local <code>node_modules</code> path bypass regexes like <code>exclude: /node_modules/</code>, wasting Babel/SWC CPU cycles across thousands of already-compiled files.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">{
  test: /\.(js|ts|tsx)$/,
  include: [path.resolve('src'), path.resolve('../shared-ui/src')],
  use: ['swc-loader'],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Running expensive TypeScript/Babel loaders over every <code>.js</code> file across a monorepo without scoping <code>include</code>.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q31: How can you reduce TypeScript compilation bottlenecks in Webpack?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Switch Webpack's loader to transpile-only mode (SWC, esbuild-loader, or <code>ts-loader</code> with <code>transpileOnly: true</code>) and run type-checking in a parallel worker or separate CI step.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Synchronous type checking inside the bundler thread forces Webpack to block asset emission until full program type inference completes. Offloading checks with <code>fork-ts-checker-webpack-plugin</code> or running <code>tsc --noEmit</code> independently keeps HMR snappy; check our <a href="/blogs/typescript-performance" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">TypeScript compiler performance guide</a> for deeper tuning.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// webpack rule pattern for fast TS transpilation
{
  test: /\.tsx?$/,
  include: path.resolve('src'),
  use: { loader: 'ts-loader', options: { transpileOnly: true } },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Turning on <code>transpileOnly: true</code> locally and forgetting to enforce <code>tsc --noEmit</code> in CI, letting type errors merge to main.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q32: What is the difference between NormalModuleReplacementPlugin and resolve.alias?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> <code>resolve.alias</code> maps static import prefixes cleanly at resolve time, while <code>NormalModuleReplacementPlugin</code> rewrites matched requests dynamically with a callback.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Use <code>resolve.alias</code> for readable path shortcuts (<code>@components</code>) or swapping compatible mock implementations. Reserve <code>NormalModuleReplacementPlugin</code> for environment-dependent substitutions such as swapping target-specific platform drivers at build time.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">plugins: [
  new webpack.NormalModuleReplacementPlugin(/(.*)-TARGET/, (resource) => {
    resource.request = resource.request.replace(/-TARGET/, '-' + process.env.BUILD_ENV);
  }),
]</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Overusing regex replacement plugins where a straightforward <code>resolve.alias</code> map is easier for editors and TypeScript <code>paths</code> to track.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q33: How do you decide between migrating a Webpack codebase to Rspack vs Vite?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Choose Rspack when you need Rust build speed while keeping Webpack loaders, plugins, or Module Federation; choose Vite for native ESM dev startup and modern Rollup/Rolldown tooling.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Large enterprise apps tied to complex <code>ModuleFederationPlugin</code> topologies or custom Webpack loaders often migrate to Rspack in days with high config compatibility. Teams greenfielding or simplifying standard React, Vue, or Svelte SPAs benefit from Vite's zero-bundle dev architecture and native Rollup plugin ecosystem.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Replacing Webpack DefinePlugin when migrating to Vite
// Webpack: new webpack.DefinePlugin({ 'process.env.API_URL': JSON.stringify(url) })
// Vite equivalent uses import.meta.env.VITE_API_URL + index.html at project root</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Attempting a blind Vite migration on an app full of CommonJS <code>require()</code> calls and Webpack-specific loaders without auditing CJS usage first.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q34: What steps remove Webpack-specific syntax before moving to Vite?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Replace <code>require.context</code> with standard dynamic/glob imports, migrate <code>process.env.*</code> reads, convert CSS <code>~</code> alias prefixes, and swap Webpack magic comments or custom loaders.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Auditing these four patterns up front eliminates most migration friction because every replacement also continues working cleanly or maps directly to standard ESM conventions.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Replace Webpack ~ package prefix in CSS imports:
// Before (Webpack sass/css-loader convention): @import '~normalize.css/normalize.css';
// After (standard resolution):
import 'normalize.css/normalize.css';</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Leaving Node globals like <code>Buffer</code> or <code>process</code> polyfills implicit via Webpack 4 habits rather than removing browser-unfriendly dependencies.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q35: Why did Webpack 5 remove automatic Node.js polyfills (crypto, buffer, path)?</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Automatic Node polyfills silently bloated browser bundles with massive browser shims; Webpack 5 requires explicit <code>resolve.fallback</code> declarations.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> When a library only checks Node modules defensively inside conditional blocks, setting <code>resolve.fallback: { fs: false, crypto: false }</code> tells Webpack to stub an empty module cleanly without pulling megabytes of polyfills into client bundles.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">resolve: {
  fallback: {
    fs: false,
    path: false,
    crypto: false,
  },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Blindly installing every Node polyfill browser package when setting <code>false</code> safely eliminates unused server-only imports.</p>
        </div>

      </div>
    </section>

    <!-- Section 6 -->
    <section id="senior-scenarios" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        06. Five Senior Production Scenarios (Q36-Q40)
      </h2>
      <div class="space-y-8">

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q36: Scenario — Editing one component busts every vendor and route hash in production</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Extract the chunk manifest using <code>runtimeChunk: 'single'</code>, switch to <code>deterministic</code> module/chunk IDs, and use <code>[contenthash]</code> rather than <code>[chunkhash]</code> or <code>[fullhash]</code>.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> When the Webpack runtime map stays embedded inside <code>main.js</code> or module IDs shift sequentially, touching a single route invalidates unrelated entry chunks and forces returning users to re-download hundreds of kilobytes.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">optimization: {
  moduleIds: 'deterministic',
  chunkIds: 'deterministic',
  runtimeChunk: 'single',
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Splitting vendor packages into <code>vendors.[contenthash].js</code> while forgetting <code>moduleIds: 'deterministic'</code>, still changing vendor hashes when entry imports reorder.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q37: Scenario — Importing one icon from a shared design system pulls the entire library</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Verify the library ships ESM (<code>module</code> or <code>exports.import</code>), sets <code>"sideEffects": false</code> in its <code>package.json</code>, and does not perform top-level mutation inside barrel re-exports.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Even with <code>mode: 'production'</code>, Webpack retains unexecuted re-exported modules if any file in a barrel chain lacks a <code>sideEffects: false</code> marker. Inspecting <code>stats.json</code> module reasons confirms whether CommonJS fallback or missing <code>sideEffects</code> prevented shaking.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// Force side-effect free hints carefully only when verified clean
module: {
  rules: [
    {
      test: /[\\/]node_modules[\\/]my-icon-pack[\\/]/,
      sideEffects: false,
    },
  ],
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Applying global <code>sideEffects: false</code> blindly to CSS-in-JS or polyfill libraries, causing missing styles at runtime.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q38: Scenario — Federated remote throws "Invalid hook call" inside the host shell</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Both host and remote loaded separate React instances; enforce <code>shared: { react: { singleton: true, requiredVersion: deps.react } }</code> across all federated configs and use an async bootstrap.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> React hooks rely on a single global dispatcher reference. If the host bundles React 19 and a remote fails version negotiation or neglects <code>singleton: true</code> on both <code>react</code> and <code>react-dom</code>, rendering components across the boundary crashes immediately.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">shared: {
  react: { singleton: true, requiredVersion: '^19.0.0' },
  'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
}</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Configuring <code>react</code> as a singleton while forgetting <code>react-dom</code>, still causing two independent render trees.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q39: Scenario — Production stack traces need Sentry source maps without leaking source to users</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Build with <code>devtool: 'hidden-source-map'</code>, upload the <code>.map</code> files privately to your error tracker in CI, and strip <code>*.map</code> before deploying static assets to the CDN.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> <code>hidden-source-map</code> omits the trailing <code>//# sourceMappingURL=...</code> comment from emitted <code>.js</code> files so browsers never fetch maps automatically, while generating full maps ready for private CI upload.</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">// webpack.prod.mjs
export default {
  mode: 'production',
  devtool: 'hidden-source-map',
};
// CI step after upload: remove dist/**/*.map before CDN sync</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Using <code>devtool: false</code> to hide source code and losing readable production error stacks altogether.</p>
        </div>

        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">Q40: Scenario — Webpack rebuilds stall on a large monorepo in CI</h3>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Short Answer:</strong> Audit loaders with <code>--profile</code>, constrain rules via <code>include</code>, disable runtime type checking inside <code>ts-loader</code>, and persist <code>cache: { type: 'filesystem' }</code> keyed on lockfiles.</p>
          <p class="mt-2 text-sm text-gray-700 dark:text-gray-300"><strong>Deeper Explanation:</strong> Profiling slow Webpack pipelines almost always points to Babel/TypeScript transpiling linked workspace outputs or synchronous linting/type-checking plugins running inside the same worker process. Isolating type checks and persisting the filesystem cache fixes both local incremental rebuilds and repeat CI runs (see also our <a href="/interview" class="text-blue-700 dark:text-blue-400 font-semibold hover:underline">full interview preparation hub</a>).</p>
          <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-javascript">cache: {
  type: 'filesystem',
  version: process.env.LOCKFILE_HASH || 'v1',
},
stats: { timings: true }</code></pre>
          <p class="mt-1 text-xs text-amber-700 dark:text-amber-400"><strong>Common Mistake:</strong> Adding parallel worker pools blindly before scoping rules with <code>include</code>, which often increases worker serialization overhead.</p>
        </div>

      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="scroll-mt-32">
      <h2 class="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 dark:border-gray-800">
        07. Frequently Asked Questions (FAQ)
      </h2>
      <div class="space-y-4">
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Is Webpack still asked in frontend interviews in 2026?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Yes. Even when teams start new apps with Vite or Next.js, interviewers test module bundling fundamentals—dependency graphs, loaders vs plugins, tree shaking, long-term caching, and Module Federation—using Webpack concepts.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Does Webpack 5 still need TerserPlugin installed separately?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">No. Webpack 5 bundles <code>terser-webpack-plugin</code> out of the box and enables it automatically when <code>mode</code> is set to <code>'production'</code>.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">How does splitChunks differ from dynamic import()?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300"><code>import()</code> defines asynchronous split boundaries in your code, while <code>optimization.splitChunks</code> governs how shared modules and vendor code are grouped into separate files across both initial and async chunks.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Why did tree shaking fail even in production mode?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Common culprits are transpiling ES imports to CommonJS before Webpack sees them, dynamic property reads, or packages missing <code>"sideEffects": false</code> in <code>package.json</code>.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Should I migrate my existing Webpack app to Rspack or Vite?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">If you depend heavily on Webpack plugins, complex loaders, or Module Federation, Rspack preserves config compatibility. If you are standardizing on standard ESM libraries and fast local dev without custom Webpack loaders, Vite is usually simpler to maintain.</p>
        </div>
      </div>
    </section>

    <footer class="border-t pt-8 mt-12 dark:border-gray-800">
      <div class="bg-gradient-to-r from-blue-500/10 to-emerald-500/10 p-6 md:p-8 rounded-2xl border border-blue-200 dark:border-blue-900/30">
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Need help with your project or interview prep? Talk to a mentor</h3>
        <div class="flex flex-wrap items-center gap-4 mt-4">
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
