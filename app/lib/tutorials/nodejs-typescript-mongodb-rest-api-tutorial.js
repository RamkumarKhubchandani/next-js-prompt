export const nodejsTypescriptMongodbRestApiTutorial = {
  title: "Node.js + TypeScript + MongoDB REST API Tutorial (2026)",
  description: "Build an e-commerce REST API step by step with Express 5, TypeScript, Mongoose, Zod validation, JWT auth, atomic stock updates, and Vitest tests.",
  slug: "nodejs-typescript-mongodb-rest-api-tutorial",
  publishedAt: "2026-12-12T18:08:11+05:30",
  createdAt: "2026-12-12T18:08:11+05:30",
  type: "static",
  author: "Ramkumar Khubchandani",
  readTime: "27 min read",
  difficulty: "Intermediate",
  image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2564&auto=format&fit=crop",
  tags: ["Node.js", "TypeScript", "MongoDB", "Express", "REST API", "Mongoose", "JWT"],
  keywords: [
    "node js typescript mongodb rest api tutorial",
    "express typescript mongoose tutorial",
    "jwt authentication node express mongodb",
    "ecommerce api node js typescript",
    "mongoose typescript schema",
    "zod validation express",
    "node js rest api best practices"
  ],
  toc: [
    { id: "what-we-are-building", label: "01. What We Are Building, Folder Structure & Prerequisites" },
    { id: "project-setup-typescript", label: "02. Project Setup, Strict TypeScript & TS Language Primer" },
    { id: "express-app-architecture", label: "03. Express 5 App Architecture & Centralized Error Handling" },
    { id: "mongodb-and-mongoose", label: "04. MongoDB & Mongoose Connections and Typed Models" },
    { id: "product-crud-pagination", label: "05. Product CRUD, Filtering, Sorting & Pagination" },
    { id: "controller-service-architecture", label: "06. Controller-Service Architecture Refactor" },
    { id: "validation-with-zod", label: "07. Request Validation with Zod Middleware" },
    { id: "jwt-authentication", label: "08. Authentication: Registration, bcryptjs & JWT Verification" },
    { id: "role-based-authorization", label: "09. Role-Based Authorization Guards" },
    { id: "cart-order-atomic-stock", label: "10. Cart Totals, Minor Units & Atomic Order Stock Updates" },
    { id: "standardized-responses-status-codes", label: "11. Standardized API Responses & HTTP Status Codes" },
    { id: "testing-vitest-supertest", label: "12. Integration Testing with Vitest, Supertest & Memory Server" },
    { id: "common-mistakes", label: "13. Ten Common Node.js + TypeScript + MongoDB Mistakes" },
    { id: "production-checklist", label: "14. Production Hardening Checklist" },
    { id: "faq-and-next-steps", label: "15. Frequently Asked Questions (FAQ) & Next Steps" }
  ],
  content: `
  <div class="space-y-12 font-sans text-gray-800 dark:text-gray-200">
    <header class="border-l-8 border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 pl-8 py-6 mb-8 rounded-r-2xl shadow-sm">
      <h1 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-3">
        Node.js + TypeScript + MongoDB REST API Tutorial (2026)
      </h1>
      <p class="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-3">
        Tested with Node v22.13.1, TypeScript 7.0.2, Express 5.3.0, Mongoose 9.13.4, Zod 4.6.7, Vitest 5.1.2
      </p>
      <p class="text-base text-emerald-950 dark:text-emerald-200 font-normal leading-relaxed">
        In this guide, we build a complete, production-structured e-commerce backend—covering products, customer and admin accounts, and inventory-safe orders—starting from an empty directory and ending with compiled TypeScript and passing integration tests. Every single configuration, schema, middleware, atomic MongoDB update, and Vitest test case in this article compiled cleanly under strict TypeScript and executed against Express 5.3.0 and Mongoose 9.13.4. For broader full-stack context, explore our <a href="/blogs/mern-stack-roadmap-2026" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">MERN stack engineering roadmap</a>, <a href="/blogs/node-security-first" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Node.js security best practices</a>, and the <a href="/interview/typescript" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">TypeScript interview hub</a>.
      </p>
    </header>

    <!-- 01 -->
    <section class="space-y-4">
      <h2 id="what-we-are-building" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        01. What We Are Building, Folder Structure &amp; Prerequisites
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Toy backend tutorials usually dump every route handler and database query into one giant <code>index.ts</code> file, skip input validation, perform floating-point price arithmetic, and update inventory with race-prone read-then-write patterns. Those shortcuts collapse as soon as two customers order the last item in stock at the same time or an unexpected string enters a route query parameter. Instead, we are going to build one cohesive e-commerce REST API step by step where every architectural layer earns its keep and every piece connects cleanly to the next.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Our finished API supports four core capability groups required in real production stores. First, public catalog endpoints let shoppers browse active products filtered by category, searched by full-text keywords, sorted reliably by price or recency, and sliced cleanly with either offset pagination or keyset cursors. Second, authentication routes allow customers to register securely with salted <code>bcryptjs</code> password hashes, log in without leaking account existence hints, and obtain signed JSON Web Tokens carrying their role. Third, administrative product management endpoints enforce strict role checks so only verified admins can create, edit, or delete catalog items. Fourth, authenticated order placement verifies stock levels and decrements inventory atomically inside MongoDB while calculating discounts, line-item totals, and taxes strictly in integer cents.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Before writing code, make sure your workstation meets these prerequisites: Node.js 20 LTS or newer (all commands and test suites in this guide ran on Node v22.13.1), npm 10 or newer, a code editor with TypeScript language service support, and either MongoDB Community Server running locally on <code>127.0.0.1:27017</code> or a free cloud MongoDB Atlas cluster connection string. Our automated integration tests also use <code>mongodb-memory-server</code> so suites spin up an isolated temporary database without touching development records.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Keep the target folder hierarchy below in mind as we construct each file sequentially. Separating environment configuration, Mongoose models, Zod validators, Express middleware, domain services, thin HTTP controllers, and modular routers guarantees you can unit-test business calculations cleanly without opening TCP sockets and swap database details without rewriting route plumbing.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Here is the exact REST endpoint map we will ship and test by the end of Section 12: <code>GET /health</code> verifies MongoDB connection readiness and uptime; <code>POST /api/auth/register</code> creates a hashed customer account and issues a JWT; <code>POST /api/auth/login</code> authenticates credentials and returns a JWT; <code>GET /api/products</code> lists active catalog items with category filters, text search, sorting, offset pagination, and optional cursor slicing; <code>GET /api/products/:id</code> retrieves one product by ObjectId; <code>POST /api/products</code>, <code>PATCH /api/products/:id</code>, and <code>DELETE /api/products/:id</code> manage inventory behind admin-only role guards; and <code>POST /api/orders</code> plus <code>GET /api/orders/mine</code> handle authenticated order placement with atomic stock decrements and customer order history.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-text">ecommerce-api/
  package.json
  tsconfig.json
  src/
    config/
      env.ts                # Zod-validated environment configuration
      db.ts                 # Mongoose connection &amp; lifecycle listeners
    types/
      express.d.ts          # Declaration merging adding req.user
      common.ts             # Shared status unions, generics &amp; utility types
    utils/
      AppError.ts           # Typed operational HTTP error class
      response.ts           # sendSuccess &amp; sendPaginated helpers
    models/
      product.model.ts      # Product schema, text index &amp; InferSchemaType
      user.model.ts         # User schema with select: false passwordHash
      order.model.ts        # Order &amp; embedded line-item schemas
    validators/
      auth.schema.ts        # Register &amp; login Zod schemas
      product.schema.ts     # CRUD &amp; list query Zod schemas
      order.schema.ts       # Checkout payload Zod schemas
    middleware/
      validate.ts           # Reusable Zod request validation middleware
      auth.ts               # JWT auth &amp; requireRole authorization guards
      errorHandler.ts       # Centralized Express 5 error serializer
    services/
      auth.service.ts       # Password hashing, login verification &amp; JWT signing
      product.service.ts    # Product persistence, search &amp; pagination queries
      order.service.ts      # Integer totals &amp; atomic stock decrement
    controllers/
      auth.controller.ts
      product.controller.ts
      order.controller.ts
    routes/
      auth.routes.ts
      product.routes.ts
      order.routes.ts
      health.routes.ts
    app.ts                  # Pure Express 5 app factory (testable without listening)
    server.ts               # Process entrypoint, DB boot &amp; graceful shutdown
  tests/
    api.test.ts             # Vitest + Supertest + mongodb-memory-server specs</code></pre>
    </section>

    <!-- 02 -->
    <section class="space-y-4">
      <h2 id="project-setup-typescript" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        02. Project Setup, Strict TypeScript &amp; TS Language Primer
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Create a fresh directory, initialize <code>package.json</code> with <code>"type": "module"</code> for native Node ES modules, and install both production libraries and TypeScript development dependencies cleanly. Using native ES modules eliminates subtle CommonJS-vs-ESM interop hacks in modern Node 22 toolchains, aligns smoothly with Vitest, and reflects current npm ecosystem packages. Notice that packages like Express 5, Mongoose 9, Zod 4, and Helmet export first-party TypeScript definitions or pair cleanly with community <code>@types/*</code> packages.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        During active coding, run the server with <code>npx tsx watch src/server.ts</code>. The <code>tsx</code> runner uses esbuild internally so edits restart your API almost instantaneously without waiting on full compilation pipelines. However, keep one critical boundary clear: because <code>tsx</code> strips type annotations for speed rather than running full type checking, you must still configure <code>"typecheck": "tsc --noEmit"</code> in <code>package.json</code> scripts and run it in CI alongside <code>"build": "tsc"</code>. In production containers, always start compiled JavaScript directly via <code>node dist/server.js</code> so production processes never ship development transpilers or incur startup transform overhead.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Inside <code>tsconfig.json</code>, enable both <code>"strict": true</code> and <code>"noUncheckedIndexedAccess": true</code>. Turning on <code>strict</code> activates null-safety checks (<code>strictNullChecks</code>) and bans accidental <code>any</code> parameters (<code>noImplicitAny</code>). Turning on <code>noUncheckedIndexedAccess</code> ensures every dynamic dictionary lookup—such as checking a coupon dictionary <code>COUPONS_PCT[code]</code> during checkout—returns <code>number | undefined</code> rather than falsely promising a number, forcing your service logic to handle unknown coupons safely with nullish coalescing. With <code>"module": "NodeNext"</code> and <code>"moduleResolution": "NodeNext"</code>, write local relative imports ending in <code>.js</code> (even when authoring <code>.ts</code> source files) so both <code>tsc</code> output and <code>tsx</code> resolve identical paths cleanly.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Two additional compiler flags in our configuration deserve brief explanation: <code>"forceConsistentCasingInFileNames": true</code> catches subtle casing mismatches on Windows or macOS before CI Linux containers fail module imports over <code>AppError.ts</code> vs <code>appError.ts</code>, and <code>"exclude": ["node_modules", "dist", "tests"]</code> paired with <code>"rootDir": "src"</code> ensures Vitest suites living inside <code>tests/</code> are never emitted into your production <code>dist/</code> artifact while still receiving full IDE type checking via Vitest's TypeScript pipeline.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash">mkdir ecommerce-api &amp;&amp; cd ecommerce-api
npm init -y
npm install express mongoose zod bcryptjs jsonwebtoken cors helmet express-rate-limit dotenv
npm install -D typescript tsx vitest supertest mongodb-memory-server @types/express @types/bcryptjs @types/jsonwebtoken @types/cors @types/supertest @types/node</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-json">// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist", "tests"]
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-json">// npm scripts snippet (full package.json is at the end of Section 14)
"scripts": {
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "typecheck": "tsc --noEmit",
  "test": "vitest run"
}</code></pre>

      <div class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 my-4">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">TypeScript You Need for This Tutorial</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          You do not need esoteric type gymnastics to build maintainable Node backends. Five practical TypeScript features cover 99% of day-to-day API development, and every single one shown here is directly used later in our services, models, and controllers. First, understand <strong>type aliases vs interfaces</strong>: use <code>interface</code> for object contracts that might be extended or merged (such as augmenting Express's <code>Request</code> interface), and use <code>type</code> aliases for unions, tuples, or Zod inferred types. Second, use <strong>literal unions</strong> like <code>'pending' | 'shipped' | 'delivered'</code> so impossible order statuses fail at compile time. Third, apply <strong>generics</strong> (<code>&lt;T&gt;</code>) on reusable response wrappers like <code>ApiSuccess&lt;T&gt;</code> so controllers preserve payload shapes without duplicating boilerplate interfaces. Fourth, author <strong>type predicates</strong> (<code>value is OrderStatus</code>) to narrow unknown JSON or query inputs into safe typed values. Fifth, reach for built-in <strong>utility types</strong>: <code>Partial&lt;T&gt;</code> makes fields optional for PATCH updates, <code>Pick&lt;T, K&gt;</code> extracts lean summaries, <code>Omit&lt;T, K&gt;</code> excludes server-generated IDs during creation, and <code>Record&lt;K, V&gt;</code> types lookup dictionaries cleanly.
        </p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// src/types/common.ts
export type OrderStatus = 'pending' | 'shipped' | 'delivered';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiSuccess&lt;T&gt; {
  success: true;
  data: T;
  meta?: PaginationMeta;
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  return value === 'pending' || value === 'shipped' || value === 'delivered';
}

export interface OrderPricingSummary {
  subtotalCents: number;
  taxCents: number;
  discountCents: number;
  totalCents: number;
}

export type CategoryCounts = Record&lt;string, number&gt;;
export type EditableProductFields = Partial&lt;{ name: string; priceCents: number; stock: number; category: string }&gt;;
export type PricingPreview = Pick&lt;OrderPricingSummary, 'subtotalCents' | 'totalCents'&gt;;
export type ProductCreatePayload = Omit&lt;{ _id: string; name: string; priceCents: number; stock: number }, '_id'&gt;;</code></pre>
      </div>
    </section>

    <!-- 03 -->
    <section class="space-y-4">
      <h2 id="express-app-architecture" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        03. Express 5 App Architecture &amp; Centralized Error Handling
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        The first structural boundary in any professional Express codebase separates <code>src/app.ts</code> from <code>src/server.ts</code>. Inside <code>src/app.ts</code>, we export a pure <code>createApp()</code> factory that constructs the Express instance, mounts security headers, attaches parsers, wires domain routers, and registers our global error middleware—without connecting databases or binding TCP ports. Inside <code>src/server.ts</code>, we load validated environment settings, connect Mongoose cleanly, open the listening socket, and listen for shutdown signals. Keeping app wiring independent from process startup means integration tests import <code>createApp()</code> directly into Supertest in memory without port conflicts or lingering socket leaks.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Inspect the middleware sequence inside <code>createApp()</code> carefully, because Express executes middleware strictly top to bottom in registration order. Helmet runs first to set protective HTTP response headers such as <code>X-Content-Type-Options</code> and hide <code>X-Powered-By</code>. Next, CORS validates browser request origins against an explicit allow-list while allowing non-browser CLI or Supertest requests where <code>origin</code> is undefined. Rate limiting runs only outside test environments so rapid test suites never trigger HTTP 429 throttling. Then <code>express.json({ limit: '100kb' })</code> parses request bodies while preventing multi-megabyte JSON denial-of-service payloads, followed by a lightweight latency logger hooked onto Express response <code>finish</code> events, modular <code>express.Router()</code> sub-apps for health, auth, products, and orders, and finally our four-parameter <code>errorHandler</code> mounted last.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Centralized error handling pairs cleanly with a dedicated operational error subclass, <code>AppError</code>, stored in <code>src/utils/AppError.ts</code>. Distinguishing expected business errors (<code>isOperational = true</code>, such as <code>404 PRODUCT_NOT_FOUND</code> or <code>409 OUT_OF_STOCK</code>) from unexpected crashes prevents sensitive internal error messages from reaching clients. Notice also why <code>Object.setPrototypeOf(this, AppError.prototype)</code> appears in the constructor: preserving prototype chains guarantees <code>err instanceof AppError</code> behaves reliably inside <code>errorHandler.ts</code>. Inside <code>errorHandler.ts</code>, we check <code>AppError</code>, Zod's <code>ZodError</code> (formatting structured field paths cleanly), Mongoose's <code>CastError</code> on malformed IDs, and MongoDB error code <code>11000</code> on duplicate unique keys—before safely logging unknown crashes and responding with generic <code>500 INTERNAL_ERROR</code> JSON.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/utils/AppError.ts
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/middleware/errorHandler.ts
import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError.js';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ success: false, error: { code: err.code, message: err.message } });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: err.issues.map((i) =&gt; ({ path: i.path.join('.'), message: i.message })),
      },
    });
    return;
  }

  if (typeof err === 'object' &amp;&amp; err !== null) {
    const maybeMongo = err as { name?: string; code?: number };
    if (maybeMongo.name === 'CastError') {
      res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Invalid resource identifier' } });
      return;
    }
    if (maybeMongo.code === 11000) {
      res.status(409).json({ success: false, error: { code: 'DUPLICATE_KEY', message: 'Resource already exists' } });
      return;
    }
  }

  console.error('Unhandled API error:', err);
  res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Internal server error' } });
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/app.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { env } from './config/env.js';
import { authRouter } from './routes/auth.routes.js';
import { productRouter } from './routes/product.routes.js';
import { orderRouter } from './routes/order.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      if (!origin || env.corsOriginList.includes(origin)) return callback(null, true);
      callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  }));

  if (env.NODE_ENV !== 'test') {
    app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: 'draft-7', legacyHeaders: false }));
  }
  app.use(express.json({ limit: '100kb' }));

  app.use((req, res, next) =&gt; {
    const start = Date.now();
    res.on('finish', () =&gt; {
      if (env.NODE_ENV !== 'test') {
        console.info(\`\${req.method} \${req.originalUrl} \${res.statusCode} \${Date.now() - start}ms\`);
      }
    });
    next();
  });

  app.use('/health', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/products', productRouter);
  app.use('/api/orders', orderRouter);
  app.use(errorHandler);
  return app;
}</code></pre>
    </section>

    <!-- 04 -->
    <section class="space-y-4">
      <h2 id="mongodb-and-mongoose" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        04. MongoDB &amp; Mongoose Connections and Typed Models
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Moving from SQL databases to MongoDB shifts how you model relationships. Relational engines normalize every entity into strict tables joined across foreign keys on read. MongoDB stores hierarchical BSON documents where related bounded sub-objects live together when read and written as one unit. Our e-commerce domain illustrates both patterns cleanly: <code>User</code> and <code>Product</code> live in separate top-level collections because products are browsed independently and shared across thousands of orders, whereas an order's line items live embedded directly inside <code>Order.items</code> because historical checkout snapshots must preserve the exact item name and unit price paid at purchase time even if catalog prices change later.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        In <code>src/config/db.ts</code>, guard connection event listeners with a module flag so hot reloads or repeated integration test suites never stack duplicate listeners on <code>mongoose.connection</code>. Registering handlers for <code>connected</code>, <code>error</code>, and <code>disconnected</code> surfaces network glitches or invalid MongoDB Atlas credentials immediately in logs. Notice that the exact same <code>connectDB(uri)</code> helper handles local MongoDB (<code>mongodb://127.0.0.1:27017/ecommerce_ts</code>), cloud MongoDB Atlas replica-set SRV URIs (<code>mongodb+srv://user:pass@cluster.mongodb.net/ecommerce</code>), and temporary in-memory test servers cleanly without code edits.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        For TypeScript typing, teams weigh explicit manually authored interfaces against Mongoose's built-in <strong><code>InferSchemaType&lt;typeof schema&gt;</code></strong> helper. We deliberately standardize on <code>InferSchemaType</code> throughout this tutorial because maintaining separate TypeScript interfaces quickly creates drift whenever developers add required fields, change defaults, or adjust enums on a schema. Deriving types directly from the Mongoose schema means runtime database rules and TypeScript compile-time definitions stay locked to a single source of truth. Look closely at two protective schema settings too: marking <code>passwordHash</code> with <code>select: false</code> hides hashes from ordinary lookups, and indexing <code>{ name: 'text', description: 'text' }</code> enables fast keyword search across products.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/config/db.ts
import mongoose from 'mongoose';

let listenersRegistered = false;

export async function connectDB(uri: string): Promise&lt;typeof mongoose&gt; {
  if (!listenersRegistered) {
    mongoose.connection.on('connected', () =&gt; console.info('MongoDB connection established'));
    mongoose.connection.on('error', (err) =&gt; console.error('MongoDB connection error:', err));
    mongoose.connection.on('disconnected', () =&gt; console.warn('MongoDB disconnected'));
    listenersRegistered = true;
  }
  return mongoose.connect(uri);
}

export async function disconnectDB(): Promise&lt;void&gt; {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/models/product.model.ts
import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    category: { type: String, required: true, trim: true, index: true },
    priceCents: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text' });

export type ProductDoc = InferSchemaType&lt;typeof productSchema&gt; &amp; { _id: mongoose.Types.ObjectId };
export const ProductModel = mongoose.model('Product', productSchema);</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/models/user.model.ts
import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['customer', 'admin'], default: 'customer', required: true },
  },
  { timestamps: true }
);

export type UserDoc = InferSchemaType&lt;typeof userSchema&gt; &amp; {
  _id: mongoose.Types.ObjectId;
};

export const UserModel = mongoose.model('User', userSchema);</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/models/order.model.ts
import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const orderItemSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    unitPriceCents: { type: Number, required: true, min: 0 },
    qty: { type: Number, required: true, min: 1 },
    lineTotalCents: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    items: { type: [orderItemSchema], required: true },
    subtotalCents: { type: Number, required: true, min: 0 },
    discountCents: { type: Number, required: true, min: 0, default: 0 },
    taxCents: { type: Number, required: true, min: 0 },
    totalCents: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['pending', 'shipped', 'delivered'],
      default: 'pending',
      required: true,
    },
  },
  { timestamps: true }
);

export type OrderDoc = InferSchemaType&lt;typeof orderSchema&gt; &amp; {
  _id: mongoose.Types.ObjectId;
};

export const OrderModel = mongoose.model('Order', orderSchema);</code></pre>
    </section>

    <!-- 05 -->
    <section class="space-y-4">
      <h2 id="product-crud-pagination" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        05. Product CRUD, Filtering, Sorting &amp; Pagination
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Product catalog endpoints implement the five standard persistence methods in Mongoose: <code>ProductModel.create</code>, <code>find</code>, <code>findById</code>, <code>findByIdAndUpdate</code>, and <code>findByIdAndDelete</code>. Notice two essential Mongoose 9 best practices across all of them. First, append <code>.lean()</code> to read-only queries so Mongoose bypasses creating heavy tracked Document instances with getters and setters, returning lightweight plain JavaScript objects instead. Second, on <code>findByIdAndUpdate(id, { $set: patch }, { returnDocument: 'after', runValidators: true })</code>, pass <code>returnDocument: 'after'</code> rather than the older deprecated <code>new: true</code> option so Mongoose 9 returns the updated state cleanly without emitting deprecation warnings while still enforcing schema constraints such as <code>min: 0</code> on stock updates.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        On listing requests (<code>GET /api/products?category=monitors&amp;q=usb&amp;sort=price_asc&amp;page=1&amp;limit=12</code>), construct an explicit <code>countFilter</code> dictionary first for active products, exact category filters, and optional MongoDB <code>$text</code> search queries. Why keep <code>countFilter</code> separate from <code>queryFilter</code>? Assigning <code>{ ...filter, _id: undefined }</code> on one shared object actually passes an own key <code>_id: undefined</code> into <code>countDocuments()</code>, which queries for null IDs and returns a total count of zero! Building <code>countFilter</code> cleanly first and then cloning it into <code>queryFilter</code> when applying optional cursor constraints eliminates that bug entirely, while running <code>find()</code> and <code>countDocuments()</code> simultaneously inside <code>Promise.all</code> keeps response latency tight.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Notice also our deterministic sorting and pagination trade-offs. Every sort map includes <code>_id: -1</code> as a secondary tiebreaker so items priced identically never shift randomly between page 1 and page 2. Standard <code>skip((page - 1) * limit).limit(limit)</code> pagination pairs cleanly with <code>total</code> and <code>totalPages</code> metadata when rendering numbered storefront page controls over moderate catalogs. However, once a collection scales past hundreds of thousands of documents, large <code>skip()</code> offsets force MongoDB to walk and discard index keys linearly; for high-volume infinite feeds, passing the last seen <code>cursor</code> ObjectId triggers constant-time keyset pagination (<code>_id: { $lt: cursor }</code>) with zero skip overhead.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Pay attention to one subtle MongoDB detail when implementing keyword search via <code>$text</code>: MongoDB allows at most one text index per collection, so placing <code>{ name: 'text', description: 'text' }</code> together inside <code>productSchema</code> lets a single <code>?q=usb</code> filter match both product titles and descriptions efficiently. When building write endpoints for creating a product, also map MongoDB unique index violation errors cleanly—our global error handler automatically converts duplicate <code>slug</code> collisions (error code <code>11000</code>) into a clean <code>409 Conflict</code> response instead of exposing raw database stack traces.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/services/product.service.ts
import mongoose from 'mongoose';
import { ProductModel } from '../models/product.model.js';
import { AppError } from '../utils/AppError.js';
import type {
  CreateProductInput,
  ListProductsQuery,
  UpdateProductInput,
} from '../validators/product.schema.js';

export async function createProduct(input: CreateProductInput) {
  return ProductModel.create(input);
}

export async function listProducts(query: ListProductsQuery) {
  const countFilter: Record&lt;string, unknown&gt; = { isActive: true };
  if (query.category) countFilter.category = query.category;
  if (query.q) countFilter.$text = { $search: query.q };

  const queryFilter: Record&lt;string, unknown&gt; = { ...countFilter };
  if (query.cursor) {
    queryFilter._id = { $lt: new mongoose.Types.ObjectId(query.cursor) };
  }

  const sortMap: Record&lt;ListProductsQuery['sort'], Record&lt;string, 1 | -1&gt;&gt; = {
    price_asc: { priceCents: 1, _id: -1 },
    price_desc: { priceCents: -1, _id: -1 },
    newest: { createdAt: -1, _id: -1 },
  };

  const skip = query.cursor ? 0 : (query.page - 1) * query.limit;

  const [items, total] = await Promise.all([
    ProductModel.find(queryFilter).sort(sortMap[query.sort]).skip(skip).limit(query.limit).lean(),
    ProductModel.countDocuments(countFilter),
  ]);

  return {
    items,
    meta: { page: query.page, limit: query.limit, total, totalPages: Math.max(1, Math.ceil(total / query.limit)) },
  };
}

export async function getProductById(id: string) {
  const product = await ProductModel.findById(id).lean();
  if (!product) throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND');
  return product;
}

export async function updateProduct(id: string, patch: UpdateProductInput) {
  const updated = await ProductModel.findByIdAndUpdate(
    id,
    { $set: patch },
    { returnDocument: 'after', runValidators: true }
  ).lean();
  if (!updated) throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND');
  return updated;
}

export async function deleteProduct(id: string) {
  const deleted = await ProductModel.findByIdAndDelete(id).lean();
  if (!deleted) throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND');
  return deleted;
}</code></pre>
    </section>

    <!-- 06 -->
    <section class="space-y-4">
      <h2 id="controller-service-architecture" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        06. Controller-Service Architecture Refactor
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        When teams put Mongoose calls straight inside route handlers, HTTP serialization concerns bleed directly into business rules. Imagine later adding a CLI catalog seed command, webhook sync job, or background worker that needs to update product prices or place orders: if those operations live glued to Express <code>req</code> and <code>res</code> objects, reusing them forces awkward workarounds or copy-pasted queries.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Refactoring into dedicated <strong>Routes</strong>, <strong>Controllers</strong>, and <strong>Services</strong> assigns every layer one crisp responsibility. Routes wire HTTP URLs to middleware guards (auth, roles, Zod validation) and controller actions. Controllers extract validated data from Express, call services, and emit uniform status codes via <code>sendSuccess</code> or <code>sendPaginated</code>. Services never import Express at all—they accept plain typed inputs, talk strictly to Mongoose models, and throw typed <code>AppError</code> exceptions cleanly when invariants fail. Under Express 5.3.0, async controller functions propagate any rejected Promise automatically to our centralized <code>errorHandler</code> without repetitive <code>try/catch</code> boilerplate in every file.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Watch how cleanly each layer composes when reading <code>product.routes.ts</code> and <code>product.controller.ts</code> side by side. A route handler never guesses whether query parameters arrived as strings or numbers, never reads authorization headers manually, and never formats Mongoose error codes directly. By the time execution reaches <code>productController.update</code>, <code>requireAuth</code> has verified the caller's token, <code>requireRole('admin')</code> has enforced administrative access, and <code>validate(updateProductSchema)</code> has guaranteed both a 24-character ObjectId parameter and strictly typed patch fields—so the controller stays four lines long and completely predictable.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/controllers/product.controller.ts
import type { Request, Response } from 'express';
import * as productService from '../services/product.service.js';
import { sendPaginated, sendSuccess } from '../utils/response.js';
import type { ListProductsQuery } from '../validators/product.schema.js';

export async function create(req: Request, res: Response): Promise&lt;void&gt; {
  const product = await productService.createProduct(req.body);
  sendSuccess(res, product, 201);
}

export async function list(_req: Request, res: Response): Promise&lt;void&gt; {
  const query = (res.locals.validated as { query: ListProductsQuery }).query;
  const { items, meta } = await productService.listProducts(query);
  sendPaginated(res, items, meta, 200);
}

export async function getById(req: Request, res: Response): Promise&lt;void&gt; {
  const product = await productService.getProductById(String(req.params.id));
  sendSuccess(res, product, 200);
}

export async function update(req: Request, res: Response): Promise&lt;void&gt; {
  const updated = await productService.updateProduct(String(req.params.id), req.body);
  sendSuccess(res, updated, 200);
}

export async function remove(req: Request, res: Response): Promise&lt;void&gt; {
  const deleted = await productService.deleteProduct(String(req.params.id));
  sendSuccess(res, deleted, 200);
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/routes/product.routes.ts
import { Router } from 'express';
import * as productController from '../controllers/product.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createProductSchema,
  listProductsQuerySchema,
  productIdParamSchema,
  updateProductSchema,
} from '../validators/product.schema.js';

export const productRouter = Router();

productRouter.get('/', validate(listProductsQuerySchema), productController.list);
productRouter.get('/:id', validate(productIdParamSchema), productController.getById);
productRouter.post('/', requireAuth, requireRole('admin'), validate(createProductSchema), productController.create);
productRouter.patch('/:id', requireAuth, requireRole('admin'), validate(updateProductSchema), productController.update);
productRouter.delete('/:id', requireAuth, requireRole('admin'), validate(productIdParamSchema), productController.remove);</code></pre>
    </section>

    <!-- 07 -->
    <section class="space-y-4">
      <h2 id="validation-with-zod" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        07. Request Validation with Zod Middleware
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        TypeScript interfaces exist exclusively at compile time; once compiled to JavaScript inside <code>dist/</code>, any client can still send a string where your order expects a number, pass negative <code>priceCents</code>, supply invalid 12-character route IDs, or attach malicious NoSQL query operators like <code>{ "$ne": null }</code> inside JSON inputs. Running Zod schemas at the API boundary validates untrusted payloads synchronously before controllers execute while automatically inferring static TypeScript types via <code>z.infer&lt;typeof schema&gt;</code>.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Because every HTTP route schema wraps <code>body</code>, <code>params</code>, and <code>query</code> consistently, one small reusable <code>validate(schema)</code> middleware handles every endpoint cleanly. Notice an important Express 5 compatibility detail: Express 5 exposes <code>req.query</code> as a read-only getter rather than a writable property, so assigning <code>req.query = data.query</code> crashes with a runtime TypeError. Instead, our middleware updates writable <code>req.body = data.body</code> (automatically stripping unexpected extra fields!) and stores coerced query and route parameters on <code>res.locals.validated</code> for controllers to read safely. Notice also how <code>z.coerce.number().int().min(1).max(50).default(12)</code> handles string query parameters like <code>?page=2&amp;limit=5</code> gracefully while capping maximum page size cleanly at 50 items.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Notice also how calling <code>schema.safeParse(...)</code> delegates error formatting smoothly to our global error handler rather than scattering bespoke <code>res.status(400)</code> JSON objects across dozens of route files. When <code>safeParse</code> fails, forwarding <code>next(result.error)</code> lets <code>errorHandler.ts</code> map every failing Zod issue into an array containing the dotted field path (such as <code>body.priceCents</code> or <code>params.id</code>) and human-readable validation message—keeping error payloads uniform across registration, product updates, and checkout routes. Furthermore, keeping <code>createProductSchema</code>'s body rules as the single source of truth lets <code>updateProductSchema</code> reuse <code>createProductSchema.shape.body.partial()</code> so partial PATCH validation rules never diverge from creation rules.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/validators/product.schema.ts
import { z } from 'zod';

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const productIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid product id format') }),
});

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(140),
    slug: z.string().trim().min(2).max(160).regex(/^[a-z0-9-]+$/),
    description: z.string().trim().min(10).max(2000),
    category: z.string().trim().min(2).max(60),
    priceCents: z.number().int().nonnegative(),
    stock: z.number().int().nonnegative(),
    isActive: z.boolean().optional(),
  }),
});

export const updateProductSchema = z.object({
  params: productIdParamSchema.shape.params,
  body: createProductSchema.shape.body.partial(),
});

export const listProductsQuerySchema = z.object({
  query: z.object({
    category: z.string().trim().optional(),
    q: z.string().trim().optional(),
    sort: z.enum(['price_asc', 'price_desc', 'newest']).default('newest'),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(12),
    cursor: z.string().regex(objectIdRegex).optional(),
  }),
});

export type CreateProductInput = z.infer&lt;typeof createProductSchema&gt;['body'];
export type UpdateProductInput = z.infer&lt;typeof updateProductSchema&gt;['body'];
export type ListProductsQuery = z.infer&lt;typeof listProductsQuerySchema&gt;['query'];</code></pre>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Define the companion Zod schemas for authentication credentials and order line items right alongside products so every router validates incoming bodies identically:
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/validators/auth.schema.ts
import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.email(),
    password: z.string().min(8).max(128),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.email(),
    password: z.string().min(1),
  }),
});

export type RegisterInput = z.infer&lt;typeof registerSchema&gt;['body'];
export type LoginInput = z.infer&lt;typeof loginSchema&gt;['body'];</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/validators/order.schema.ts
import { z } from 'zod';

const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const createOrderSchema = z.object({
  body: z.object({
    items: z
      .array(
        z.object({
          productId: z.string().regex(objectIdRegex, 'Invalid productId'),
          qty: z.number().int().min(1).max(50),
        })
      )
      .min(1)
      .max(20),
    couponCode: z.string().trim().toUpperCase().optional(),
  }),
});

export type CreateOrderInput = z.infer&lt;typeof createOrderSchema&gt;['body'];</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/middleware/validate.ts
import type { Request, Response, NextFunction } from 'express';
import type { ZodTypeAny } from 'zod';

export function validate(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction): void =&gt; {
    const result = schema.safeParse({ body: req.body, params: req.params, query: req.query });
    if (!result.success) {
      next(result.error);
      return;
    }
    const data = result.data as { body?: unknown; params?: unknown; query?: unknown };
    if (data.body !== undefined) req.body = data.body;
    res.locals.validated = data;
    next();
  };
}</code></pre>
    </section>

    <!-- 08 -->
    <section class="space-y-4">
      <h2 id="jwt-authentication" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        08. Authentication: Registration, bcryptjs &amp; JWT Verification
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        User authentication starts with clean registration in <code>src/services/auth.service.ts</code>. First check whether the normalized lowercase email already exists, returning <code>409 EMAIL_EXISTS</code> if taken. Never store plaintext passwords: hash the verified password asynchronously using <code>await bcrypt.hash(input.password, 10)</code> (using <code>bcryptjs</code> keeps pure JavaScript compatibility across Linux/Windows CI environments without native C++ compilation failures), persist the record while explicitly pinning <code>role: 'customer'</code> so signups can never self-escalate to admin, and construct an explicit public return projection omitting <code>passwordHash</code> entirely.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        On login, remember that our <code>User</code> schema sets <code>select: false</code> on <code>passwordHash</code>, so we explicitly request it with <code>UserModel.findOne(...).select('+passwordHash')</code>. Crucially, if either no account matches the email or <code>bcrypt.compare()</code> returns false, throw the exact same generic <code>401 Invalid email or password</code> error. Why? Returning differing error messages such as "Email not registered" vs "Wrong password" lets attackers enumerate valid customer email addresses silently across login forms. Once credentials verify, sign a JWT carrying <code>sub</code> (the user's MongoDB ID), <code>email</code>, and <code>role</code> using your validated secret and expiration window.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        On protected endpoints, our <code>requireAuth</code> middleware extracts the Bearer token from <code>Authorization</code>, verifies its cryptographic signature via <code>jwt.verify</code>, and attaches a typed <code>req.user</code> object cleanly using TypeScript module declaration merging in <code>src/types/express.d.ts</code>. Augmenting Express's global namespace directly eliminates unsafe <code>(req as any).user</code> casts throughout every downstream controller and guard. Review our <a href="/blogs/node-security-first" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Node.js security checklist</a> for additional JWT rotation and token storage considerations.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Notice two subtle engineering details inside <code>auth.service.ts</code> and <code>auth.ts</code>. First, we convert every email input with <code>input.email.toLowerCase()</code> at service boundaries in addition to specifying <code>lowercase: true</code> on the Mongoose schema so lookup queries remain consistent even when hitting raw queries or cache keys. Second, <code>bcrypt.hash(input.password, 10)</code> intentionally executes asynchronously on Node's libuv worker pool rather than using <code>hashSync</code>, preventing password hashing from stalling unrelated concurrent requests while using cost factor <code>10</code> for solid brute-force resistance without excessive latency. Finally, keep JWT payloads minimal (<code>sub</code>, <code>email</code>, <code>role</code> only)—never pack sensitive user profiles or mutable permissions into unencrypted Base64 JWT claims.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/types/express.d.ts
export type UserRole = 'customer' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/services/auth.service.ts
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { UserModel } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';
import type { LoginInput, RegisterInput } from '../validators/auth.schema.js';
import type { UserRole } from '../types/express.js';

function signToken(userId: string, email: string, role: UserRole): string {
  return jwt.sign({ sub: userId, email, role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  });
}

export async function registerUser(input: RegisterInput) {
  const existing = await UserModel.findOne({ email: input.email.toLowerCase() }).lean();
  if (existing) throw new AppError('An account with this email already exists', 409, 'EMAIL_EXISTS');

  const passwordHash = await bcrypt.hash(input.password, 10);
  const created = await UserModel.create({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
    role: 'customer',
  });

  const token = signToken(created._id.toString(), created.email, created.role);
  return {
    token,
    user: { id: created._id.toString(), name: created.name, email: created.email, role: created.role },
  };
}

export async function loginUser(input: LoginInput) {
  const user = await UserModel.findOne({ email: input.email.toLowerCase() }).select('+passwordHash').exec();
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  const token = signToken(user._id.toString(), user.email, user.role);
  return {
    token,
    user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
  };
}</code></pre>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Expose registration and login HTTP handlers via thin Express controllers and wire them under <code>/api/auth</code> with Zod validation:
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/controllers/auth.controller.ts
import type { Request, Response } from 'express';
import { loginUser, registerUser } from '../services/auth.service.js';
import { sendSuccess } from '../utils/response.js';

export async function register(req: Request, res: Response): Promise&lt;void&gt; {
  const result = await registerUser(req.body);
  sendSuccess(res, result, 201);
}

export async function login(req: Request, res: Response): Promise&lt;void&gt; {
  const result = await loginUser(req.body);
  sendSuccess(res, result, 200);
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/routes/auth.routes.ts
import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, registerSchema } from '../validators/auth.schema.js';

export const authRouter = Router();

authRouter.post('/register', validate(registerSchema), authController.register);
authRouter.post('/login', validate(loginSchema), authController.login);</code></pre>
    </section>

    <!-- 09 -->
    <section class="space-y-4">
      <h2 id="role-based-authorization" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        09. Role-Based Authorization Guards
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Authentication and authorization serve distinct jobs and return distinct HTTP codes. Authentication checks credentials and answers <code>401 Unauthorized</code> when the caller is anonymous or sends a bad token. Authorization evaluates permissions on an already authenticated user and returns <code>403 Forbidden</code> when their role lacks permission for the route. Returning 401 instead of 403 when a regular customer hits <code>POST /api/products</code> confuses client interceptors into attempting silent token refreshes or redirecting valid users back to login repeatedly.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Writing <code>requireRole(...allowedRoles: UserRole[])</code> as a higher-order Express middleware keeps route definitions declarative and concise: <code>productRouter.post('/', requireAuth, requireRole('admin'), validate(createProductSchema), productController.create)</code>. Because <code>allowedRoles</code> uses the shared <code>UserRole</code> union type, passing misspelled role strings like <code>requireRole('superadmin')</code> immediately triggers a TypeScript compile error rather than failing silently in production. Note that for administrative security in long-lived token systems where admins could be demoted mid-session, you can augment <code>requireAuth</code> or high-risk endpoints with a lightweight <code>UserModel.exists({ _id: req.user.id, role: 'admin' })</code> check against MongoDB.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Always pair role-based guards cleanly with resource-ownership scoping on user-owned data. Admin role guards restrict store-wide catalog writes to staff accounts, whereas customer routes like <code>GET /api/orders/mine</code> inspect <code>req.user.id</code> directly inside the controller and service query filter (<code>OrderModel.find({ userId })</code>) rather than trusting a <code>?userId=</code> query parameter sent by the client. Enforcing ownership directly from the verified JWT's <code>sub</code> claim stops Insecure Direct Object Reference (IDOR) vulnerabilities where a signed-in user swaps someone else's ObjectId into a URL to read private purchase history. Both <code>requireAuth</code> and <code>requireRole</code> live together in <code>src/middleware/auth.ts</code>:
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/middleware/auth.ts
import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import type { AuthUser, UserRole } from '../types/express.js';

interface JwtPayload extends jwt.JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError('Authentication required', 401, 'UNAUTHORIZED');
  }

  const token = header.slice(7).trim();
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    const authUser: AuthUser = {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
    };
    req.user = authUser;
    next();
  } catch {
    throw new AppError('Invalid or expired token', 401, 'INVALID_TOKEN');
  }
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void =&gt; {
    if (!req.user) {
      throw new AppError('Authentication required', 401, 'UNAUTHORIZED');
    }
    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError('Forbidden: insufficient permissions', 403, 'FORBIDDEN');
    }
    next();
  };
}</code></pre>
    </section>

    <!-- 10 -->
    <section class="space-y-4">
      <h2 id="cart-order-atomic-stock" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        10. Cart Totals, Minor Units &amp; Atomic Order Stock Updates
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Checkout logic hides two classic backend traps: floating-point rounding drift and inventory oversell race conditions. First, never store prices or run tax and discount math using IEEE-754 floating-point dollars such as <code>19.99 * 0.1</code>. Binary floats represent decimal tenths only as approximations—famously <code>0.1 + 0.2 === 0.30000000000000004</code>—producing off-by-one-cent discrepancies between your stored order receipts and payment processor captures. Instead, represent every price in integer minor units (<code>priceCents</code>, so $399.00 equals <code>39900</code> cents), express sales tax in integer basis points (8.25% equals <code>825</code> basis points out of <code>10_000</code>), and apply documented half-up rounding via <code>Math.round(...)</code> cleanly after each calculation step. Notice in our integration test verification: ordering two units at 39,900 cents gives <code>subtotalCents: 79800</code>, a 10% <code>WELCOME10</code> coupon gives <code>discountCents: 7980</code>, 8.25% tax on <code>71820</code> yields <code>taxCents: 5925</code>, and exact total equals <code>77745</code> cents.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Second, understand why naive inventory checks fail under real concurrency. Suppose only one USB-C monitor remains in inventory (<code>stock: 1</code>) and two shoppers click Checkout at the same millisecond. A naive read-check-write implementation calls <code>findById</code> for both requests (both see <code>stock: 1</code>), both pass <code>if (product.stock &gt;= qty)</code>, and then both decrement stock by 1—driving stock to <code>-1</code> and promising one physical monitor to two paying customers!
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Replacing read-then-write with a single conditional <strong>atomic update</strong> in MongoDB eliminates that race completely: <code>ProductModel.findOneAndUpdate({ _id: reqItem.productId, isActive: true, stock: { $gte: reqItem.qty } }, { $inc: { stock: -reqItem.qty } }, { returnDocument: 'after' })</code>. MongoDB serializes document writes atomically at the storage engine level—only the first request satisfies <code>stock: { $gte: 1 }</code> and decrements stock cleanly to <code>0</code>, while the competing concurrent query finds zero matching documents and returns <code>null</code>, immediately triggering our <code>409 OUT_OF_STOCK</code> response. If a multi-item order fails on the second product when running against a standalone local MongoDB server, our <code>catch</code> block issues compensating <code>$inc</code> increments to restore the first item cleanly; when deploying onto MongoDB Atlas or any replica set, swap into the multi-document <code>session.withTransaction()</code> variant shown alongside it (remembering that MongoDB multi-document transactions require a replica set or sharded cluster and throw errors on single standalone nodes).
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Notice one more protective invariant inside <code>placeOrder</code>: our API never accepts product names, unit prices, discounts, or tax amounts from the client's HTTP payload! Instead, clients send only product IDs, desired integer quantities, and an optional promotional code string. Because <code>findOneAndUpdate</code> returns the authoritative catalog document directly from MongoDB, every order snapshots verified server prices (<code>updated.priceCents</code>) and product names at transaction time—making price-tampering attacks impossible while ensuring historical receipts remain accurate even if an administrator later edits product pricing.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/services/order.service.ts
import mongoose from 'mongoose';
import { OrderModel } from '../models/order.model.js';
import { ProductModel } from '../models/product.model.js';
import { AppError } from '../utils/AppError.js';
import type { CreateOrderInput } from '../validators/order.schema.js';

const TAX_RATE_BPS = 825; // 8.25% expressed cleanly in integer basis points
const COUPONS_PCT: Record&lt;string, number&gt; = { WELCOME10: 10 };

export function calculateOrderTotalsCents(subtotalCents: number, couponCode?: string) {
  const pct = couponCode ? COUPONS_PCT[couponCode] ?? 0 : 0;
  const discountCents = Math.round((subtotalCents * pct) / 100);
  const taxableCents = Math.max(0, subtotalCents - discountCents);
  const taxCents = Math.round((taxableCents * TAX_RATE_BPS) / 10_000);
  return { subtotalCents, discountCents, taxCents, totalCents: taxableCents + taxCents };
}

export async function placeOrderAtomic(userId: string, input: CreateOrderInput) {
  const decremented: Array&lt;{ productId: mongoose.Types.ObjectId; name: string; unitPriceCents: number; qty: number; lineTotalCents: number }&gt; = [];
  try {
    for (const reqItem of input.items) {
      const updated = await ProductModel.findOneAndUpdate(
        { _id: reqItem.productId, isActive: true, stock: { $gte: reqItem.qty } },
        { $inc: { stock: -reqItem.qty } },
        { returnDocument: 'after' }
      );
      if (!updated) throw new AppError(\`Insufficient stock or inactive product: \${reqItem.productId}\`, 409, 'OUT_OF_STOCK');

      decremented.push({
        productId: updated._id,
        name: updated.name,
        unitPriceCents: updated.priceCents,
        qty: reqItem.qty,
        lineTotalCents: updated.priceCents * reqItem.qty,
      });
    }
    const subtotalCents = decremented.reduce((sum, i) =&gt; sum + i.lineTotalCents, 0);
    return await OrderModel.create({ userId: new mongoose.Types.ObjectId(userId), items: decremented, ...calculateOrderTotalsCents(subtotalCents, input.couponCode), status: 'pending' });
  } catch (err) {
    for (const item of decremented) await ProductModel.updateOne({ _id: item.productId }, { $inc: { stock: item.qty } });
    throw err;
  }
}

// Multi-document transaction version (requires MongoDB Atlas or replica set):
export async function placeOrderWithTransaction(userId: string, input: CreateOrderInput) {
  const session = await mongoose.startSession();
  try {
    let createdOrder = null;
    await session.withTransaction(async () =&gt; {
      const items = [];
      for (const reqItem of input.items) {
        const updated = await ProductModel.findOneAndUpdate(
          { _id: reqItem.productId, isActive: true, stock: { $gte: reqItem.qty } },
          { $inc: { stock: -reqItem.qty } },
          { returnDocument: 'after', session }
        );
        if (!updated) throw new AppError(\`Insufficient stock: \${reqItem.productId}\`, 409, 'OUT_OF_STOCK');
        items.push({ productId: updated._id, name: updated.name, unitPriceCents: updated.priceCents, qty: reqItem.qty, lineTotalCents: updated.priceCents * reqItem.qty });
      }
      const subtotalCents = items.reduce((sum, i) =&gt; sum + i.lineTotalCents, 0);
      const [order] = await OrderModel.create([{ userId: new mongoose.Types.ObjectId(userId), items, ...calculateOrderTotalsCents(subtotalCents, input.couponCode), status: 'pending' }], { session });
      createdOrder = order;
    });
    return createdOrder;
  } finally {
    await session.endSession();
  }
}</code></pre>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Connect checkout execution to authenticated HTTP callers using <code>src/controllers/order.controller.ts</code> and <code>src/routes/order.routes.ts</code> so every order binds strictly to the verified <code>req.user.id</code>:
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/controllers/order.controller.ts
import type { Request, Response } from 'express';
import { placeOrderAtomic } from '../services/order.service.js';
import { sendSuccess } from '../utils/response.js';
import { AppError } from '../utils/AppError.js';

export async function create(req: Request, res: Response): Promise&lt;void&gt; {
  if (!req.user) {
    throw new AppError('Authentication required', 401, 'UNAUTHORIZED');
  }
  const order = await placeOrderAtomic(req.user.id, req.body);
  sendSuccess(res, order, 201);
}</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/routes/order.routes.ts
import { Router } from 'express';
import * as orderController from '../controllers/order.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createOrderSchema } from '../validators/order.schema.js';

export const orderRouter = Router();

orderRouter.post('/', requireAuth, validate(createOrderSchema), orderController.create);</code></pre>
    </section>

    <!-- 11 -->
    <section class="space-y-4">
      <h2 id="standardized-responses-status-codes" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        11. Standardized API Responses &amp; HTTP Status Codes
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Consistent JSON envelopes simplify client error handling, monitoring alerts, and automated testing. Returning raw arrays on one endpoint, nested objects on another, and bare strings on failures forces mobile and web clients to build brittle special-case decoders. Our typed helpers in <code>src/utils/response.ts</code> enforce a single predictable contract across every endpoint: <code>{ success: true, data, meta? }</code> for successful requests and <code>{ success: false, error: { code, message, details? } }</code> from our global error handler. Pair that shape with accurate HTTP status codes from the reference table below so clients, caches, and reverse proxies interpret every outcome unambiguously.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Also notice the distinction between <code>400 Bad Request</code> and <code>422 Unprocessable Entity</code> when designing endpoints cleanly. Use <code>400</code> when request syntax, schema types, or route parameter formats fail validation before business rules execute (for example, sending a negative <code>qty</code> or non-hex ObjectId). Reserve <code>422</code> for well-formed, schema-valid JSON payloads that violate domain business rules or state-machine transitions—such as attempting to cancel an order already marked <code>delivered</code> or applying an expired promotion outside its eligible window—while keeping stable machine-readable <code>error.code</code> constants like <code>VALIDATION_ERROR</code> or <code>OUT_OF_STOCK</code> so frontend localization never matches fragile English error strings.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/utils/response.ts
import type { Response } from 'express';
import type { ApiSuccess, PaginationMeta } from '../types/common.js';

export function sendSuccess&lt;T&gt;(res: Response, data: T, statusCode = 200): Response {
  const payload: ApiSuccess&lt;T&gt; = { success: true, data };
  return res.status(statusCode).json(payload);
}

export function sendPaginated&lt;T&gt;(res: Response, data: T[], meta: PaginationMeta, statusCode = 200): Response {
  return res.status(statusCode).json({ success: true, data, meta });
}</code></pre>
      <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 my-4">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-100 dark:bg-slate-900 text-gray-900 dark:text-white font-bold">
            <tr>
              <th class="px-4 py-3">Status Code</th>
              <th class="px-4 py-3">Meaning</th>
              <th class="px-4 py-3">When to Use Each Code</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
            <tr><td class="px-4 py-2.5 font-mono">200</td><td>OK</td><td>Product lists, single fetches, updates, deletions, health checks, and logins.</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">201</td><td>Created</td><td>Successful account registrations, created products, and newly placed orders.</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">400</td><td>Bad Request</td><td>Syntax errors, Zod schema failures, or malformed 24-hex ObjectIds.</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">401</td><td>Unauthorized</td><td>Missing Authorization header, expired/forged JWT, or failed login attempt.</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">403</td><td>Forbidden</td><td>Authenticated customer attempting an admin-only product mutation route.</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">404</td><td>Not Found</td><td>Syntactically valid ObjectId matching zero records in MongoDB.</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">409</td><td>Conflict</td><td>Duplicate email/slug unique constraint (<code>11000</code>) or out-of-stock conflict.</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">422</td><td>Unprocessable Entity</td><td>Well-typed payload violating domain state transitions (e.g., cancelling delivered order).</td></tr>
            <tr><td class="px-4 py-2.5 font-mono">500</td><td>Internal Server Error</td><td>Unexpected programming bugs or downed dependencies logged server-side only.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 12 -->
    <section class="space-y-4">
      <h2 id="testing-vitest-supertest" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        12. Integration Testing with Vitest, Supertest &amp; Memory Server
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Mocking Mongoose methods with plain JavaScript objects misses schema validation bugs, unique index errors, field-selection omissions (<code>select: false</code>), and real concurrency semantics. Running Vitest alongside Supertest and <code>mongodb-memory-server</code> exercises the authentic Express 5 middleware pipeline against an ephemeral in-memory MongoDB daemon cleanly inside every pull request. Notice one practical Windows tip we observed during test runs: if a Windows host lacks newer Visual C++ runtime DLLs required by pre-downloaded MongoDB 8 binaries, setting the <code>MONGOMS_SYSTEM_BINARY</code> environment variable points <code>MongoMemoryServer.create()</code> directly to a locally installed <code>mongod.exe</code> while keeping test source code 100% portable.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Look carefully at what our four verified integration specs assert in <code>tests/api.test.ts</code>: the health check reports MongoDB connectivity accurately; customer registration issues a JWT while stripping <code>passwordHash</code> from responses and blocks duplicate emails with <code>409</code>; invalid logins return uniform <code>401</code> messages; protected routes reject anonymous callers with <code>401</code> and block non-admin customers from product creation with <code>403</code>; malformed payloads return <code>400 VALIDATION_ERROR</code>; integer coupon and tax pricing compute cleanly; and firing two simultaneous checkout requests via <code>Promise.all</code> when <code>stock: 1</code> results in one <code>201</code> success and one <code>409 OUT_OF_STOCK</code> failure with final stock remaining exactly <code>0</code>.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// tests/api.test.ts
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import { ProductModel } from '../src/models/product.model.js';
import { UserModel } from '../src/models/user.model.js';
import { OrderModel } from '../src/models/order.model.js';

let mongod: MongoMemoryServer;
const app = createApp();

beforeAll(async () =&gt; {
  mongod = await MongoMemoryServer.create();
  await connectDB(mongod.getUri());
}, 60_000);

afterAll(async () =&gt; {
  await disconnectDB();
  if (mongod) await mongod.stop();
});

beforeEach(async () =&gt; {
  await Promise.all([
    ProductModel.deleteMany({}),
    UserModel.deleteMany({}),
    OrderModel.deleteMany({}),
  ]);
});

describe('E-Commerce REST API Integration Suite', () =&gt; {
  it('exposes /health with database connectivity', async () =&gt; {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  it('registers customer cleanly, rejects duplicate email (409), hides passwordHash, and logs in safely', async () =&gt; {
    const reg = await request(app).post('/api/auth/register').send({
      name: 'Aarav Patel',
      email: 'aarav@example.com',
      password: 'Password123!',
    });

    expect(reg.status).toBe(201);
    expect(reg.body.data.token).toBeTypeOf('string');
    expect(reg.body.data.user.passwordHash).toBeUndefined();

    const dup = await request(app).post('/api/auth/register').send({
      name: 'Duplicate',
      email: 'aarav@example.com',
      password: 'Password123!',
    });
    expect(dup.status).toBe(409);

    const login = await request(app).post('/api/auth/login').send({
      email: 'aarav@example.com',
      password: 'Password123!',
    });
    expect(login.status).toBe(200);

    const badLogin = await request(app).post('/api/auth/login').send({
      email: 'nobody@example.com',
      password: 'wrong',
    });
    expect(badLogin.status).toBe(401);
    expect(badLogin.body.error.message).toBe('Invalid email or password');
  });

  it('blocks unauthenticated orders with 401 and blocks non-admin product writes with 403', async () =&gt; {
    const noAuth = await request(app).post('/api/orders').send({ items: [] });
    expect(noAuth.status).toBe(401);

    const reg = await request(app).post('/api/auth/register').send({
      name: 'Customer User',
      email: 'customer@example.com',
      password: 'Password123!',
    });
    const customerToken = reg.body.data.token;

    const forbidden = await request(app)
      .post('/api/products')
      .set('Authorization', \`Bearer \${customerToken}\`)
      .send({
        name: 'Mechanical Keyboard',
        slug: 'mechanical-keyboard',
        description: 'Compact aluminum wireless mechanical keyboard.',
        category: 'peripherals',
        priceCents: 12900,
        stock: 10,
      });

    expect(forbidden.status).toBe(403);
  });

  it('handles product CRUD, filtering/sorting/pagination, Zod failures (400), and atomic stock race protection (409)', async () =&gt; {
    const passwordHash = await bcrypt.hash('AdminPass123!', 10);
    await UserModel.create({
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash,
      role: 'admin',
    });

    const adminLogin = await request(app).post('/api/auth/login').send({
      email: 'admin@example.com',
      password: 'AdminPass123!',
    });
    const adminToken = adminLogin.body.data.token;

    const badValidation = await request(app)
      .post('/api/products')
      .set('Authorization', \`Bearer \${adminToken}\`)
      .send({ name: 'X' });
    expect(badValidation.status).toBe(400);
    expect(badValidation.body.error.code).toBe('VALIDATION_ERROR');

    const created = await request(app)
      .post('/api/products')
      .set('Authorization', \`Bearer \${adminToken}\`)
      .send({
        name: '4K USB-C Monitor',
        slug: 'usb-c-monitor',
        description: '27-inch IPS matte display for engineering workstations.',
        category: 'monitors',
        priceCents: 39900,
        stock: 3,
      });
    expect(created.status).toBe(201);
    const productId = created.body.data._id;

    const listRes = await request(app).get('/api/products?category=monitors&amp;sort=price_asc&amp;page=1&amp;limit=5');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data).toHaveLength(1);
    expect(listRes.body.meta.total).toBe(1);

    const orderOk = await request(app)
      .post('/api/orders')
      .set('Authorization', \`Bearer \${adminToken}\`)
      .send({ items: [{ productId, qty: 2 }], couponCode: 'WELCOME10' });
    expect(orderOk.status).toBe(201);
    expect(orderOk.body.data.subtotalCents).toBe(79800);
    expect(orderOk.body.data.discountCents).toBe(7980);
    expect(orderOk.body.data.taxCents).toBe(5925);
    expect(orderOk.body.data.totalCents).toBe(77745);

    // Concurrent race test: stock is now 1; two parallel qty=1 requests -&gt; exactly 1 succeeds (201), 1 gets 409
    const [raceA, raceB] = await Promise.all([
      request(app)
        .post('/api/orders')
        .set('Authorization', \`Bearer \${adminToken}\`)
        .send({ items: [{ productId, qty: 1 }] }),
      request(app)
        .post('/api/orders')
        .set('Authorization', \`Bearer \${adminToken}\`)
        .send({ items: [{ productId, qty: 1 }] }),
    ]);

    const statuses = [raceA.status, raceB.status].sort();
    expect(statuses).toEqual([201, 409]);

    const updatedProduct = await ProductModel.findById(productId).lean();
    expect(updatedProduct?.stock).toBe(0);
  });
});</code></pre>
    </section>

    <!-- 13 -->
    <section class="space-y-8">
      <h2 id="common-mistakes" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        13. Ten Common Node.js + TypeScript + MongoDB Mistakes
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Auditing these ten real mistakes catches the majority of production outages and security flaws in Node.js + MongoDB backends before code ships:
      </p>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 1: Forgetting await before Mongoose queries or bcrypt operations</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Calling <code>ProductModel.findByIdAndDelete(id)</code> without <code>await</code> hands your controller an unresolved Query/Promise object, causing the API to return HTTP 200 before checking whether the record actually existed or deleted cleanly.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: returns Promise/Query immediately without awaiting execution!
ProductModel.findByIdAndDelete(id);
// GOOD: always await persistence calls and check null returns
const deleted = await ProductModel.findByIdAndDelete(id).lean();</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 2: Unhandled promise rejections (Express 4 vs Express 5)</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">This project ran on <strong>Express 5.3.0</strong>, which natively intercepts rejected Promises returned by <code>async</code> route handlers and forwards them into your four-argument <code>errorHandler</code>. In contrast, legacy Express 4 ignores rejected async promises—hanging incoming HTTP requests until sockets time out or crashing Node processes unless every async controller wraps calls in <code>try { ... } catch (err) { next(err); }</code> or uses a higher-order wrapper.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// Express 5.3.0 automatically forwards rejected promises to errorHandler:
export async function getById(req: Request, res: Response) {
  const product = await productService.getProductById(String(req.params.id));
  sendSuccess(res, product);
}</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 3: Returning passwordHash fields in registration or profile JSON</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Even when your User schema declares <code>select: false</code> on <code>passwordHash</code>, calling <code>UserModel.create(...)</code> returns the full in-memory Mongoose document including the password hash! Always map an explicit public user DTO rather than passing raw Mongoose documents to <code>res.json()</code>.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: return res.status(201).json(createdUser);
// GOOD: whitelist public fields explicitly
return { id: created._id.toString(), name: created.name, email: created.email, role: created.role };</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 4: Trusting req.body blindly (Mass Assignment vulnerabilities)</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Spreading unvalidated <code>req.body</code> straight into <code>UserModel.create(req.body)</code> or <code>updateProduct(id, req.body)</code> allows callers to inject <code>"role": "admin"</code>, overwrite timestamps, or supply unexpected nested MongoDB operators. Validate strictly with Zod schemas and explicitly pin privileged defaults server-side.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: await UserModel.create(req.body);
// GOOD: validate with Zod + hardcode role: 'customer' on signup</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 5: Leaving pagination limit uncapped on list endpoints</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Letting clients pass arbitrary <code>?limit=1000000</code> values forces MongoDB and Node.js to serialize huge BSON result sets into memory, creating easy Denial-of-Service vectors. Enforce strict positive integer bounds such as <code>z.coerce.number().int().min(1).max(50).default(12)</code> inside Zod query schemas.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: const limit = Number(req.query.limit) || 20;
// GOOD: clamp upper limit in Zod schema validation
limit: z.coerce.number().int().min(1).max(50).default(12)</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 6: Committing .env files or weak fallback JWT secrets in production</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Hardcoding fallback strings like <code>process.env.JWT_SECRET || 'secret'</code> allows attackers who inspect source code to forge valid admin JWTs in production whenever an environment variable is misconfigured. Enforce minimum secret length via Zod in <code>env.ts</code> and keep <code>.env</code> ignored by Git.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: jwt.verify(token, process.env.JWT_SECRET || 'dev');
// GOOD: validate non-empty strong JWT_SECRET at startup in env.ts</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 7: Calculating order prices and discounts with floating-point dollars</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Decimal float operations produce classic binary rounding errors such as <code>19.99 * 0.9 === 17.991</code> or <code>0.1 + 0.2 !== 0.3</code>, leading to checkout reconciliation bugs. Store and compute everything cleanly in integer minor units (<code>priceCents</code>) with documented integer rounding.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: const total = 19.99 * 3; // 59.97000000000001
// GOOD: Math.round((subtotalCents * pct) / 100)</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 8: Decrementing stock with read-then-save instead of atomic updates</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Reading <code>product.stock</code>, verifying availability in Node memory, and calling <code>product.save()</code> leaves a race window where concurrent shoppers oversell limited inventory. Always guard and decrement in one atomic MongoDB <code>findOneAndUpdate</code> command.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: if (p.stock &gt;= qty) { p.stock -= qty; await p.save(); }
// GOOD: conditional atomic update in MongoDB
await ProductModel.findOneAndUpdate({ _id: id, stock: { $gte: qty } }, { $inc: { stock: -qty } }, { returnDocument: 'after' });</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 9: Assigning Express 5 req.query directly or passing undefined keys to countDocuments</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">In Express 5, overwriting <code>req.query = parsed</code> throws a setter TypeError, and spreading <code>{ ...filter, _id: undefined }</code> into <code>countDocuments()</code> matches zero records. Store coerced query params on <code>res.locals.validated</code> and keep filter objects free of undefined keys.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: req.query = parsed.query; countDocuments({ ...filter, _id: undefined });
// GOOD: use res.locals.validated and construct countFilter separately</code></pre>
      </div>

      <div>
        <h3 class="text-base font-bold text-gray-900 dark:text-white">Mistake 10: Leaking email existence in login errors or calling bcrypt synchronously</h3>
        <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Distinguishing unknown email addresses from wrong passwords enables automated credential enumeration, while using blocking <code>bcrypt.hashSync</code> stalls Node's single-threaded event loop across concurrent users. Use async <code>bcrypt.hash</code>/<code>compare</code> and return uniform <code>401 Invalid email or password</code> errors.</p>
        <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-2 border border-slate-800"><code class="language-typescript">// BAD: if (!user) throw new AppError('User not found', 404);
// GOOD: uniform error for unknown email or incorrect password
throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');</code></pre>
      </div>
    </section>

    <!-- 14 -->
    <section class="space-y-4">
      <h2 id="production-checklist" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        14. Production Hardening Checklist
      </h2>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Before deploying your compiled TypeScript server behind a load balancer or container orchestrator, verify every production safeguard cleanly. Validate all runtime secrets and environment config at startup with Zod in <code>src/config/env.ts</code> so invalid deployments fail immediately instead of crashing mid-request hours later. Mount <code>helmet()</code> for hardened HTTP response headers, apply explicit frontend origin allow-listing inside <code>cors()</code> rather than trusting arbitrary origins alongside credentials, and protect login, registration, and public read endpoints with <code>express-rate-limit</code>.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Next, emit structured request logs tracking HTTP method, route path, status code, and elapsed latency so production dashboards catch slow database scans immediately. Expose a dedicated <code>GET /health</code> endpoint verifying live Mongoose connection readiness (<code>readyState === 1</code>, returning <code>503</code> when disconnected) for container health probes, and wire graceful shutdown handlers on <code>SIGTERM</code> and <code>SIGINT</code> in <code>src/server.ts</code> so in-flight checkout requests complete cleanly before closing MongoDB sockets. For complementary TypeScript build and dependency-slimming techniques in Node services, also check our <a href="/blogs/nodejs-shrinking-modules" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">Node.js shrinking modules guide</a> and <a href="/blogs/typescript-strict-mode-migration-guide-legacy-javascript" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">TypeScript strict mode migration guide</a>.
      </p>
      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        Understand why the shutdown sequence inside <code>src/server.ts</code> calls <code>server.close(...)</code> first and disconnects Mongoose inside its completion callback rather than closing the database connection immediately on <code>SIGTERM</code>. When Kubernetes, Docker, or PM2 deploys a new release, orchestrators send <code>SIGTERM</code> while existing HTTP checkout transactions may still be executing database writes. Stopping new socket accepts via <code>server.close</code> lets every active response flush cleanly before tearing down MongoDB connection pools—preventing half-written orders or abrupt client 502 errors during zero-downtime rolling deployments. Always run security and environment checks against your staging container before cutting production traffic over.
      </p>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/config/env.ts
import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  MONGODB_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/ecommerce_ts'),
  JWT_SECRET: z.string().min(16).default('dev-only-secret-change-in-production-32chars'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  CORS_ORIGINS: z.string().default('http://localhost:3000,http://localhost:5173'),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = {
  ...parsed.data,
  corsOriginList: parsed.data.CORS_ORIGINS.split(',').map((o) =&gt; o.trim()).filter(Boolean),
};</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/routes/health.routes.ts
import { Router } from 'express';
import mongoose from 'mongoose';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) =&gt; {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    ok: dbReady,
    uptimeSeconds: Math.round(process.uptime()),
  });
});</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-typescript">// src/server.ts
import { createApp } from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env } from './config/env.js';

const app = createApp();

async function bootstrap() {
  await connectDB(env.MONGODB_URI);
  const server = app.listen(env.PORT, () =&gt; {
    console.info(\`API listening on http://localhost:\${env.PORT}\`);
  });

  const shutdown = async (signal: string) =&gt; {
    console.info(\`Received \${signal}, shutting down gracefully...\`);
    server.close(async () =&gt; {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGTERM', () =&gt; void shutdown('SIGTERM'));
  process.on('SIGINT', () =&gt; void shutdown('SIGINT'));
}

bootstrap().catch((err) =&gt; {
  console.error('Failed to start server:', err);
  process.exit(1);
});</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-bash"># .env.example
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce_ts
JWT_SECRET=replace-with-at-least-32-random-characters
JWT_EXPIRES_IN=7d
CORS_ORIGINS=http://localhost:3000,http://localhost:5173</code></pre>
      <pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-3 border border-slate-800"><code class="language-json">// package.json
{
  "name": "ecommerce-api-lab",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "bcryptjs": "^3.0.3",
    "cors": "^2.8.6",
    "dotenv": "^18.0.10",
    "express": "^5.3.0",
    "express-rate-limit": "^8.7.6",
    "helmet": "^9.0.0",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^9.13.4",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/cors": "^2.8.19",
    "@types/express": "^5.0.6",
    "@types/jsonwebtoken": "^9.0.10",
    "@types/node": "^26.6.12",
    "@types/supertest": "^7.2.1",
    "mongodb-memory-server": "^12.0.0",
    "supertest": "^7.3.2",
    "tsx": "^4.23.15",
    "typescript": "^7.0.2",
    "vitest": "^5.1.2"
  }
}</code></pre>
    </section>

    <!-- 15 -->
    <section class="space-y-4">
      <h2 id="faq-and-next-steps" class="scroll-mt-32 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 border-b pb-3 dark:border-gray-800">
        15. Frequently Asked Questions (FAQ) &amp; Next Steps
      </h2>
      <div class="space-y-4">
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Why did we use InferSchemaType instead of separate manual TypeScript interfaces?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Using <code>InferSchemaType&lt;typeof schema&gt;</code> keeps runtime Mongoose schema validations and TypeScript compile-time definitions generated from one source of truth, eliminating manual interface drift when fields change.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Does Express 5 eliminate try/catch boilerplate inside async controllers?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Yes. Express 5.3.0 catches rejected Promises returned by async routes and middleware automatically and forwards them directly into your global error handler.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">When should I switch from skip/limit pagination to cursor pagination?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Keep offset <code>skip</code>/<code>limit</code> with <code>countDocuments</code> for smaller catalogs needing numbered page bars, and adopt <code>_id &lt; lastId</code> cursors once deep page offsets scan large index ranges.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Why do MongoDB multi-document transactions fail on standalone local servers?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">MongoDB transactions rely on replica-set oplogs available on MongoDB Atlas or replica sets; standalone local servers should rely on conditional atomic single-document <code>findOneAndUpdate</code> operations with compensating rollbacks.</p>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-base text-gray-900 dark:text-white">Should JWTs be stored in localStorage or HttpOnly cookies for browser apps?</h3>
          <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">Bearer Authorization headers work cleanly for APIs and mobile apps, while production web frontends benefit from <code>HttpOnly</code>, <code>SameSite=Lax</code> cookies paired with CSRF defense so XSS scripts cannot steal tokens.</p>
        </div>
      </div>

      <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed pt-4">
        <strong>Next Steps:</strong> Now that you have a clean, tested Node.js + TypeScript + MongoDB REST API running cleanly under strict compilation, a complete React + Axios frontend wired to these product, auth, and checkout endpoints is covered in a follow-up post. If you are preparing for backend or full-stack engineering interviews next, pair what you built here with our <a href="/blogs/frontend-interview-prep-2026-ai-copilot-era" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">full-stack interview prep guide</a> and explore practice drills on our <a href="/interview/javascript" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">JavaScript interview hub</a> and <a href="/interview" class="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">interview prep center</a>.
      </p>
    </section>

    <footer class="border-t pt-8 mt-12 dark:border-gray-800">
      <div class="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 p-6 md:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-900/30">
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Need help building or reviewing a Node.js API?</h3>
        <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
          Book a live code review, optimize MongoDB indexing and concurrency safety, or practice backend system design 1-on-1 with senior engineers.
        </p>
        <div class="flex flex-wrap items-center gap-4">
          <a href="/mentors" class="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-colors">
            Talk to a Mentor
          </a>
          <a href="/hire/nodejs-developer" class="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400">
            Hire a Node.js Developer &rarr;
          </a>
        </div>
      </div>
    </footer>
  </div>
`
};
