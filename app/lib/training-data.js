import { getSkillContent, getLocationContent } from './seo-content.js';

export const TRAINING_TIMEZONES = [
  {
    region: 'US East',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Weekdays 6:00 PM – 9:30 PM EST / EDT or Sat – Sun mornings',
  },
  {
    region: 'US West',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Weekdays 6:00 PM – 9:00 PM PST / PDT or weekend slots',
  },
  {
    region: 'Canada',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Weekday evenings across Eastern & Pacific zones + weekend mornings',
  },
  {
    region: 'UK and Ireland',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Weekdays 6:00 PM – 9:30 PM GMT / BST or Sat – Sun daytime',
  },
  {
    region: 'Europe',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Weekdays 6:00 PM – 9:30 PM CET / CEST or weekend windows',
  },
  {
    region: 'UAE and Gulf',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Sun – Thu evenings (7:00 PM – 10:30 PM GST) or Fri – Sat slots',
  },
  {
    region: 'India',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Weekdays 7:00 PM – 10:30 PM IST or Saturday – Sunday batches',
  },
  {
    region: 'Singapore and Australia',
    window: 'Evenings and weekends in your local time',
    exampleOverlap: 'Weekday evenings SGT / AEST (6:30 PM – 9:30 PM) or weekend mornings',
  },
];

export const TRAINING_FORMATS = [
  {
    id: 'one-on-one',
    badge: 'Personalized Pace',
    title: '1:1 Mentorship',
    whoItSuits: 'Working engineers switching stacks, preparing for upcoming technical interviews, or debugging workplace codebases on a flexible schedule.',
    howSessionsRun: 'Private live video calls over screen share where a practitioner mentor tailors examples, reviews your commits line by line, and adapts pacing to your background.',
    progressTracking: 'Shared milestone checklist per sprint, pull-request critiques on every assignment, and targeted mock interview debriefs.',
  },
  {
    id: 'small-group',
    badge: 'Collaborative Cohort',
    title: 'Small Group Classes',
    whoItSuits: 'Developers and QA engineers who enjoy learning alongside peers, discussing edge cases together, and sticking to a steady weekly rhythm.',
    howSessionsRun: 'Live interactive coding sessions structured sprint by sprint with guided labs, group Q&A, and practical architecture walkthroughs.',
    progressTracking: 'Weekly sprint repositories submitted for mentor review, peer debugging labs, and capstone evaluation at the end of Sprint 6.',
  },
];

export const MATCHING_STEPS = [
  {
    step: '01',
    title: 'Send your requirements',
    description: 'Share your current tech background, preferred skill track, 1:1 or group preference, and timezone through the enquiry form.',
  },
  {
    step: '02',
    title: 'We shortlist your mentor',
    description: 'Our team reviews your goals and shortlists a practitioner mentor whose production background, teaching style, level, and schedule align with yours.',
  },
  {
    step: '03',
    title: 'We confirm your demo call by hand',
    description: 'We coordinate directly with both sides and schedule a 1-on-1 demo call so you can validate the syllabus and expectations before starting.',
  },
];

export const TRAINING_PROGRAMS = [
  {
    slug: 'playwright-typescript-training',
    skillId: 'playwright',
    skillLabel: 'Playwright (TypeScript)',
    shortName: 'Playwright TypeScript Training',
    h1: 'Playwright Automation Training with TypeScript | 1:1 and Group',
    metaTitle: 'Playwright TypeScript Training | 1:1 & Group',
    metaDescription: 'Build a reliable Playwright automation framework in TypeScript with live mentoring, trace debugging, API testing, and GitHub Actions CI.',
    tagline: 'End-to-End & API Test Automation',
    summary: 'Learn to build a reliable Playwright test framework in TypeScript, from first test to CI, with a mentor reviewing your code.',
    heroBullets: [
      '1:1 private coaching or small group sessions',
      'Live coding sessions with real GitHub pull-request reviews',
      'End-to-end UI, API, and CI sharding capstone framework',
      'Scenario-based QA automation interview preparation',
    ],
    outcomes: [
      'Write stable UI and API tests without brittle CSS selectors or arbitrary sleeps.',
      'Design a clean Page Object Model and custom Playwright fixture architecture.',
      'Debug flaky test failures quickly using Playwright Trace Viewer and UI Mode.',
      'Run parallel browser suites in GitHub Actions CI with uploaded HTML reports and traces.',
    ],
    interviewPrepLine: 'Includes dedicated interview practice with scenario questions on locators, waits, flaky tests, Page Object Model vs fixtures, and parallel runs.',
    sprints: [
      {
        number: 1,
        title: 'Foundations',
        topics: [
          'Node.js and TypeScript setup, npm init playwright, and playwright.config.ts',
          'Resilient user-facing locators: getByRole, getByLabel, and getByTestId',
          'Auto-waiting mechanics and web-first async assertions',
        ],
        build: 'Build your first 10 stable end-to-end tests covering catalog browse and filters for a demo shop.',
      },
      {
        number: 2,
        title: 'Real-World UI Flows',
        topics: [
          'Multi-step forms, file uploads, modal dialogs, and nested iframes',
          'Handling new tabs, popup windows, file downloads, and keyboard/mouse actions',
          'Structuring test.step blocks for clear, human-readable HTML reports',
        ],
        build: 'Automate full checkout, address validation, and account management flows cleanly.',
      },
      {
        number: 3,
        title: 'Framework Design',
        topics: [
          'Page Object Model boundaries vs composable custom Playwright fixtures',
          'Typed test data factories and environment config with dotenv',
          'Organizing test tags (@smoke, @regression) and browser projects cleanly',
        ],
        build: 'Refactor test suites into a reusable TypeScript Page Object + fixture architecture.',
      },
      {
        number: 4,
        title: 'Auth and Speed',
        topics: [
          'Reusing signed-in sessions safely with storageState and global setup projects',
          'Executing fast API setup and assertions with the Playwright request fixture',
          'Mocking endpoints, inspecting headers, and network assertions via page.route',
        ],
        build: 'Build authenticated test suites that skip the login UI and verify network edge cases.',
      },
      {
        number: 5,
        title: 'Debugging and Stability',
        topics: [
          'Inspecting DOM snapshots, console logs, and network waterfalls in Trace Viewer',
          'Authoring selectors rapidly with Playwright Codegen and interactive UI Mode',
          'Fixing race conditions at the root rather than masking failures with high retries, timeouts, and soft assertions',
        ],
        build: 'Harden a deliberately flaky suite using deterministic waits and trace diagnostics.',
      },
      {
        number: 6,
        title: 'CI and Reporting',
        topics: [
          'GitHub Actions workflows with parallel workers, matrix sharding, and retries',
          'Uploading HTML reports, trace zips, and failure videos plus official Docker image runs',
          'Visual regression checks with toHaveScreenshot and accessibility audits using axe',
        ],
        build: 'Final milestone: submit your complete framework repository for mentor code review and a mock interview.',
      },
    ],
    faqs: [
      {
        question: 'Do I need strong TypeScript or coding experience before joining Playwright TypeScript training?',
        answer: 'Basic familiarity with JavaScript helps, though Sprint 1 covers the exact TypeScript interfaces, async/await patterns, and module imports used in automation frameworks. Because sessions are hands-on and your mentor reviews your code directly, testers coming from basic scripting or manual QA background pick up the syntax quickly by building real tests from week one.',
      },
      {
        question: 'How does Playwright compare to Cypress and Selenium for modern web apps?',
        answer: 'Playwright runs out-of-process over the Chrome DevTools Protocol WebSocket API, giving reliable auto-waiting, native multi-tab and multi-origin support, and built-in parallel workers. Selenium uses WebDriver HTTP commands and requires explicit wait boilerplate for dynamic React or Next.js UIs. Cypress executes inside the browser event loop, which makes multi-tab or multi-domain auth flows harder without workarounds.',
      },
      {
        question: 'Can I transition from manual testing into Playwright automation with this track?',
        answer: 'Yes. Sprint 1 starts from installing Node and initializing a clean Playwright repository before moving step by step into locator design, Page Object Model, authentication reuse, and CI pipelines. Your mentor walks through programming concepts in plain engineering terms rather than skipping foundational steps.',
      },
      {
        question: 'Is this training only for browser UI testing?',
        answer: 'No. Sprint 4 covers REST API automation using Playwright APIRequestContext and the request fixture for test data seeding, response verification, and schema checks alongside UI network interception with page.route. Knowing both UI and API layers lets you keep suites fast while maintaining reliable end-to-end coverage.',
      },
      {
        question: 'Do you also provide separate on-the-job automation support?',
        answer: 'Yes. If you are already working in a QA or SDET role and need confidential day-to-day help debugging failing pipelines, reviewing PRs, or structuring a new framework, mention job support in your enquiry form. Our team arranges separate sprint support sessions tailored to your active workplace stack.',
      },
      {
        question: 'Which timezones do you accommodate for live sessions?',
        answer: 'We arrange sessions in your timezone across US East, US West, Canada, UK and Ireland, Europe, UAE and Gulf, India, Singapore, and Australia—typically in weekday evenings or weekend mornings. Share your preferred hours in the form or check the Timezones section on this page before your demo call.',
      },
    ],
  },
  {
    slug: 'playwright-java-training',
    skillId: 'playwright',
    skillLabel: 'Playwright (Java)',
    shortName: 'Playwright Java Training',
    h1: 'Playwright with Java Training | Selenium to Playwright',
    metaTitle: 'Playwright with Java Training | Selenium to Playwright',
    metaDescription: 'Transition from Selenium to Playwright for Java with JUnit 5, Maven, thread-safe BrowserContext design, Trace Viewer, and CI integration.',
    tagline: 'Selenium to Playwright Migration in Java',
    summary: 'Move from Selenium or manual testing to Playwright for Java with JUnit 5, Maven and a clean framework design.',
    heroBullets: [
      '1:1 private coaching or small group sessions',
      'Designed specifically for Java & Selenium QA engineers',
      'Thread-safe JUnit 5 + Maven framework capstone review',
      'Direct Selenium-to-Playwright migration walkthroughs',
    ],
    outcomes: [
      'Build a clean Maven automation project configured with Playwright for Java.',
      'Structure readable test suites using JUnit 5 lifecycle hooks and assertions.',
      'Design Page Objects and thread-safe BrowserContext isolation for parallel execution.',
      'Configure CI pipelines with Maven Surefire forks, traces, and HTML reports.',
    ],
    interviewPrepLine: 'Covers practical migration interviews comparing WebDriver waits vs Playwright auto-waiting, thread safety, and parallel Maven Surefire execution.',
    seleniumToPlaywrightMap: [
      { selenium: 'WebDriver driver = new ChromeDriver()', playwright: 'Playwright.create() -> Browser -> BrowserContext -> Page' },
      { selenium: 'WebDriverWait + ExpectedConditions', playwright: 'Built-in auto-waiting + PlaywrightAssertions.assertThat(locator)' },
      { selenium: 'driver.findElement(By.xpath(...))', playwright: 'page.getByRole(...) / page.getByText(...) / locator chaining' },
      { selenium: 'ThreadLocal<WebDriver> per test', playwright: 'Dedicated Playwright + BrowserContext per thread/test' },
    ],
    sprints: [
      {
        number: 1,
        title: 'Setup',
        topics: [
          'JDK 17 or 21 configuration, Maven pom.xml, and com.microsoft.playwright dependency',
          'Understanding Playwright.create(), Browser, BrowserContext, and Page lifecycles',
          'Installing Chromium/Firefox/WebKit binaries and running your first JUnit 5 test',
        ],
        build: 'Scaffold a Maven project with JUnit 5 tests launching cleanly in isolated BrowserContext windows.',
      },
      {
        number: 2,
        title: 'Locators and Assertions',
        topics: [
          'Accessible locators with getByRole, getByText, and scoped locator chaining',
          'Web-first retries using PlaywrightAssertions.assertThat vs explicit WebDriverWait',
          'Hands-on Selenium-to-Playwright API mapping across waits, frames, and alerts',
        ],
        build: 'Rewrite flaky XPath Selenium scripts into crisp auto-waiting Playwright Java tests.',
      },
      {
        number: 3,
        title: 'Framework',
        topics: [
          'Clean Page Object Model encapsulation returning void or typed domain pages',
          'Base test setup with @BeforeAll and @BeforeEach isolating one BrowserContext per test',
          'Thread-safe parallel execution (one Playwright instance per thread) and environment properties',
        ],
        build: 'Architect a parallel-safe JUnit 5 Page Object framework with environment property overrides.',
      },
      {
        number: 4,
        title: 'Data and API',
        topics: [
          'Data-driven execution via JUnit 5 @ParameterizedTest sources',
          'Reading strongly typed JSON test fixtures with Jackson ObjectMapper',
          'Using APIRequestContext for fast test data seeding/teardown mixed with UI verification',
        ],
        build: 'Create an API + UI hybrid checkout suite backed by Jackson JSON payloads.',
      },
      {
        number: 5,
        title: 'Debugging and Reports',
        topics: [
          'Capturing zip archives with context.tracing().start(...) and inspecting in Trace Viewer',
          'Configuring built-in failure screenshots and recorded test videos cleanly',
          'Interactive codegen CLI usage alongside Allure and Maven Surefire HTML reporting',
        ],
        build: 'Wire automatic trace capture on failures into clean Allure / Surefire execution reports.',
      },
      {
        number: 6,
        title: 'CI',
        topics: [
          'Running headless Maven suites inside GitHub Actions or Jenkinsfiles',
          'Official Playwright Java Docker image setup for reproducible browser fonts and OS libs',
          'Tuning parallel forkCount in Maven Surefire safely across shared test data',
        ],
        build: 'Final milestone: submit your Java Playwright framework for architecture review and mock interview.',
      },
    ],
    faqs: [
      {
        question: 'Why switch from Selenium to Playwright for Java on new automation frameworks?',
        answer: 'Playwright for Java eliminates brittle Thread.sleep calls and verbose WebDriverWait boilerplate because locators auto-wait for visibility and actionability by default. Creating lightweight BrowserContext sessions takes milliseconds compared to launching separate browsers, and Trace Viewer bundles DOM snapshots, console logs, and network traffic for rapid root-cause debugging.',
      },
      {
        question: 'Is TestNG supported instead of JUnit 5?',
        answer: 'Playwright for Java is completely test-runner agnostic—it works seamlessly with JUnit 5, TestNG, or Cucumber. The default curriculum uses JUnit 5 because of its clean @BeforeEach extension model and built-in parallel execution controls, and your mentor can adapt framework templates to TestNG upon request.',
      },
      {
        question: 'Can I reuse my existing Selenium and Java QA experience?',
        answer: 'Yes. Your core engineering strengths—Object-Oriented Java, Maven dependency hygiene, Page Object separation, assertion strategy, and CI knowledge—transfer directly. Sprint 2 includes an explicit Selenium-to-Playwright API translation walkthrough so you map familiar WebDriver patterns to Playwright idioms rapidly.',
      },
      {
        question: 'Do I need to learn JavaScript or TypeScript to use Playwright for Java?',
        answer: 'No. Playwright ships first-class official Java bindings (com.microsoft.playwright) maintained by the Playwright team. You write tests, page objects, JUnit 5 extensions, API clients, and Jackson models 100% in Java without authoring JavaScript application test files.',
      },
      {
        question: 'Which Java JDK version should I install before starting?',
        answer: 'We use modern LTS Java versions—JDK 17 or JDK 21—paired with Apache Maven 3.8+ in IntelliJ IDEA or VS Code. If your workplace currently standardizes on an older JDK or legacy POM layout, mention that during your demo call so we align setup cleanly.',
      },
      {
        question: 'Do you also help with ongoing Playwright Java job support?',
        answer: 'Yes. If you need direct guidance migrating an active enterprise Selenium suite or troubleshooting CI failures at work, you can request dedicated 1-on-1 job support sessions separately through the enquiry form.',
      },
    ],
  },
  {
    slug: 'full-stack-mern-training',
    skillId: 'fullstack',
    skillLabel: 'Full Stack MERN (TypeScript)',
    shortName: 'Full Stack MERN Training',
    h1: 'Full Stack MERN Training | MongoDB, Express, React, Node',
    metaTitle: 'Full Stack MERN Training | MongoDB, Express, React, Node',
    metaDescription: 'Build and deploy a TypeScript MERN e-commerce app with REST APIs, Mongoose, JWT auth, React UI, automated tests, and CI mentorship.',
    tagline: 'Production MERN Stack with TypeScript',
    summary: 'Build and deploy a complete MERN application with a mentor: MongoDB, Express, React and Node.js with TypeScript.',
    heroBullets: [
      '1:1 private coaching or small group sessions',
      'End-to-end TypeScript across Express API and React UI',
      'Complete e-commerce capstone reviewed line by line',
      'Full-stack system design and backend interview prep',
    ],
    outcomes: [
      'Design a structured Node.js + Express REST API with Zod validation and JWT authentication.',
      'Model MongoDB schemas in Mongoose with proper indexing, pagination, and query safety.',
      'Build a responsive React frontend integrated cleanly with authenticated backend endpoints.',
      'Deploy services with validated environment configs, Docker basics, and GitHub Actions CI.',
    ],
    interviewPrepLine: 'Prepares you to explain auth token lifecycles, database indexing vs embedding tradeoffs, atomic stock updates, and frontend state design confidently in interviews.',
    sprints: [
      {
        number: 1,
        title: 'JavaScript and TypeScript for Full Stack',
        topics: [
          'Modern ES module patterns, async/await concurrency, and clean error propagation',
          'Strict tsconfig setup, interfaces vs type aliases, unions, generics, and utility types',
          'Sharing clean request and response DTO contracts across frontend and backend',
        ],
        build: 'Initialize a strict TypeScript Node workspace with shared DTO definitions and lint checks.',
      },
      {
        number: 2,
        title: 'Node and Express API',
        topics: [
          'App factory vs process entrypoint separation, modular express.Router architecture',
          'Request validation middleware with Zod and centralized operational AppError handling',
          'Consistent status codes, structured JSON envelopes, CORS allow-lists, and Helmet',
        ],
        build: 'Implement validated product and health REST endpoints with clean controller-service separation.',
      },
      {
        number: 3,
        title: 'MongoDB and Mongoose',
        topics: [
          'Relational tables vs MongoDB BSON documents: when to embed snapshots vs reference IDs',
          'Typed Mongoose schemas with InferSchemaType, text search, and compound indexes',
          'Deterministic sorting, offset skip/limit metadata, cursor pagination, and aggregation basics',
        ],
        build: 'Wire searchable, paginated MongoDB catalog and order persistence models safely.',
      },
      {
        number: 4,
        title: 'Authentication',
        topics: [
          'Password hashing with bcrypt, safe credential error handling, and JWT signing',
          'Access vs refresh token strategies, declaration-merged req.user typing, and role guards',
          'Preventing mass assignment, passwordHash leaks, and common API security mistakes',
        ],
        build: 'Build register, login, and role-protected admin and checkout endpoints.',
      },
      {
        number: 5,
        title: 'React Front End',
        topics: [
          'Component architecture, custom hooks, React Router navigation, and protected routes',
          'Forms with client validation, optimistic or clean loading/error/empty UI states',
          'Connecting typed API clients cleanly and managing authenticated user session state',
        ],
        build: 'Build the storefront catalog, cart checkout flow, and login dashboard wired to your API.',
      },
      {
        number: 6,
        title: 'Testing and Deployment',
        topics: [
          'API integration tests using Vitest or Jest alongside Supertest',
          'Strict startup env validation, multi-stage Dockerfile fundamentals, and cloud hosting deploy',
          'Automated GitHub Actions test and build pipeline checks on every pull request',
        ],
        build: 'Final milestone: complete e-commerce capstone deployment, code review, and full-stack mock interview.',
      },
    ],
    faqs: [
      {
        question: 'When should I learn MERN vs Next.js for full-stack roles?',
        answer: 'Building a standalone Express API plus a separate React client teaches clear HTTP boundaries, REST status design, CORS, JWT verification, and MongoDB query tuning that apply to every backend job (and mobile clients). Next.js excels when you want SEO-driven SSR or unified frontend-BFF deployments—learning pure MERN first makes Next.js Server Components far easier to reason about.',
      },
      {
        question: 'Is this MERN training beginner-friendly?',
        answer: 'It suits learners who already understand basic HTML, CSS, and core JavaScript variables/loops/functions and want to become job-ready across full-stack JavaScript and TypeScript. If you are completely brand new to programming syntax, let us know in your enquiry form so we match you at an introductory pace.',
      },
      {
        question: 'Does the curriculum include TypeScript throughout or plain JavaScript?',
        answer: 'TypeScript is included across the stack. Starting in Sprint 1, you configure strict TypeScript compilation, infer request types directly from Zod schemas, derive Mongoose model types cleanly, and connect typed API payloads into React components so employers see modern engineering discipline.',
      },
      {
        question: 'What portfolio projects will I have to show interviewers?',
        answer: 'You build one cohesive, production-structured e-commerce system step by step—complete with product filtering and pagination, JWT authentication and role guards, checkout validation, automated Supertest integration specs, and live cloud deployment you can walk interviewers through line by line.',
      },
      {
        question: 'Do you provide separate full-stack job support as well?',
        answer: 'Yes. If you are working on an existing Node.js, MongoDB, or React project at work and need on-demand sprint coaching or pull-request review, mention job support in the form and our team will arrange dedicated support separately.',
      },
      {
        question: 'How long does the Full Stack MERN training take to finish?',
        answer: 'Duration depends on your weekly pace and chosen format (1:1 sessions adapt directly to your schedule and prior experience, while small group cohorts follow a steady sprint cadence). During your free demo call, we map out a realistic milestone plan tailored to your availability.',
      },
    ],
  },
  {
    slug: 'react-training',
    skillId: 'react',
    skillLabel: 'React',
    shortName: 'React Training',
    h1: 'React Training | 1:1 Mentoring and Group Classes',
    metaTitle: 'React Training | 1:1 Mentoring and Group Classes',
    metaDescription: 'Master modern React hooks, TanStack Query, Zustand or Redux Toolkit, performance profiling, TypeScript, and React Testing Library with a mentor.',
    tagline: 'Modern React Engineering & State Design',
    summary: 'Learn modern React properly: hooks, state, performance and testing, with code review from a working engineer.',
    heroBullets: [
      '1:1 private coaching or small group sessions',
      'Clean state, effects, and re-render architecture reviews',
      'Production-grade portfolio app + React Testing Library specs',
      'Mock frontend interviews covering hooks and real debugging',
    ],
    outcomes: [
      'Build clean, predictable React applications without unnecessary effect chains or stale closures.',
      'Choose the right state tool between local state, Context, TanStack Query, Zustand, and Redux Toolkit.',
      'Profile and fix slow component trees using DevTools Profiler, code splitting, and memoization wisely.',
      'Write confident integration tests in React Testing Library and pass senior React interviews.',
    ],
    interviewPrepLine: 'Includes live mock interviews targeting hook rules, stale closures, rendering waterfalls, state architecture choices, and live component refactoring.',
    sprints: [
      {
        number: 1,
        title: 'Core React',
        topics: [
          'Mental model of JSX rendering, pure components, props composition, and children patterns',
          'State updates, event handling, controlled forms, and proper array key identity rules',
          'Structuring clean component hierarchies and avoiding prop-drilling clutter',
        ],
        build: 'Build an interactive filterable catalog workspace with multi-field controlled forms.',
      },
      {
        number: 2,
        title: 'Hooks in Depth',
        topics: [
          'useEffect synchronization rules, cleanup functions, AbortController, and when NOT to use effects',
          'useRef for DOM nodes vs mutable instance values without extra renders',
          'useMemo and useCallback trade-offs—and authoring reusable custom hooks cleanly',
        ],
        build: 'Refactor noisy effect-heavy widgets into composable, race-free custom hooks.',
      },
      {
        number: 3,
        title: 'State and Data',
        topics: [
          'Context boundaries vs useReducer state machines for complex multi-step workflows',
          'Server-state caching, invalidation, and optimistic updates with TanStack Query',
          'Choosing cleanly between lightweight Zustand stores and Redux Toolkit slices',
        ],
        build: 'Wire real API pagination, optimistic mutations, and client UI state cleanly.',
      },
      {
        number: 4,
        title: 'Routing and Forms',
        topics: [
          'React Router nested routes, URL search-param state, and authenticated route guards',
          'Scalable form libraries, schema validation, and server error mapping',
          'Catching unexpected runtime UI crashes cleanly with Error Boundaries',
        ],
        build: 'Implement an authenticated multi-view dashboard with URL-synced filters and guarded forms.',
      },
      {
        number: 5,
        title: 'Performance and Quality',
        topics: [
          'Diagnosing wasted renders in React DevTools Profiler and fixing context fan-out',
          'Route-level React.lazy code splitting and Suspense fallback patterns',
          'Semantic HTML accessibility (ARIA, keyboard focus) and TypeScript component typing',
        ],
        build: 'Profile and eliminate slow rendering hotspots on a data-dense interactive table.',
      },
      {
        number: 6,
        title: 'Testing and Delivery',
        topics: [
          'User-centric integration tests with React Testing Library and MSW network mocking',
          'Adding an end-to-end Playwright component or critical-path smoke test',
          'Production bundling, environment variables, and clean cloud deployment checks',
        ],
        build: 'Final milestone: submit your tested React portfolio app for senior review and a mock interview.',
      },
    ],
    faqs: [
      {
        question: 'Which React version does this React training cover?',
        answer: 'Sessions teach current stable React patterns using functional components and hooks cleanly across production apps. We also cover React Compiler memoization principles and React Server Components at an architectural overview level so you recognize how modern frameworks apply them, and dive deeper into Server Components if you request it.',
      },
      {
        question: 'Should I learn React thoroughly before Next.js?',
        answer: 'Yes. Understanding how React reconciliation, hooks, client state, data fetching boundaries, and memoization behave makes Next.js App Router intuitive rather than confusing. If your goal is Next.js roles, mastering React fundamentals in Sprints 1 through 5 saves weeks of debugging client-vs-server boundary errors later.',
      },
      {
        question: 'Do teams still use Redux, or should I just use Context or Zustand?',
        answer: 'Context works well for low-frequency globals like themes or active user info, while TanStack Query now replaces most boilerplate Redux data-fetching code. However, Redux Toolkit and Zustand remain widely used in existing enterprise frontends and complex client workspaces—Sprint 3 teaches how to evaluate and use both cleanly.',
      },
      {
        question: 'How does the training help with React technical interviews?',
        answer: 'Every sprint reinforces why React behaves the way it does rather than just syntax memorization. During Sprint 6, your mentor runs a realistic coding and architecture mock interview covering custom hooks, re-render debugging, race conditions inside effects, and state design.',
      },
      {
        question: 'Should I pick Small Group Classes or 1:1 Mentoring?',
        answer: 'Choose 1:1 Mentoring if you want custom pacing, workplace code reviews, or flexible evening slots across timezones. Choose Small Group Classes if you want a consistent weekly cohort rhythm and enjoy hearing questions from fellow React developers.',
      },
      {
        question: 'What if I need urgent help debugging a React sprint at my current job?',
        answer: 'You can request separate 1-on-1 React job support through the same form by selecting Job Support as your goal. Our team matches you with a senior React engineer for focused debugging and code-review sessions.',
      },
    ],
  },
  {
    slug: 'python-fastapi-training',
    skillId: 'python',
    skillLabel: 'Python & FastAPI',
    shortName: 'Python & FastAPI Training',
    h1: 'Python and FastAPI Training with AI Agents | 1:1',
    metaTitle: 'Python & FastAPI Training with AI Agents | 1:1',
    metaDescription: '1:1 live Python and FastAPI training: modern Python, SQLite, REST APIs with JWT, Cursor AI workflow and AI agents with tool calling.',
    tagline: 'Backend APIs, SQLite & AI Agents',
    summary: 'Build a complete, secured REST API in Python with FastAPI, then add AI tooling and agents on top, with a mentor reviewing your code.',
    primaryFormatNote: 'Primary format: 1-on-1 live mentoring built for personal pace (small-group classes are also available on request).',
    heroBullets: [
      '1-on-1 live mentoring built for personal pace (small-group on request)',
      'Modern Python typing, async endpoints, and SQLite parameterized queries',
      'FastAPI REST service with Pydantic v2, JWT auth, Cursor rules, and AI agents',
      'Code review on every sprint milestone plus interview preparation',
    ],
    outcomes: [
      'Write clean modern Python with type hints and async workflows.',
      'Store and query data with SQLite safely using parameterized queries.',
      'Build and secure a FastAPI service with JWT authentication and clean response models.',
      'Use Cursor and LLM tool calling to build features faster and connect an AI agent to your own API.',
    ],
    interviewPrepLine: 'Primary format: 1-on-1 live (small-group sessions available on request). Includes technical interview practice on Python internals, SQL injection defense, async FastAPI design, and tool-calling agents.',
    sprints: [
      {
        number: 1,
        title: 'Modern Python Core and Programming Foundations',
        topics: [
          'Variables and I/O, primitive types and conversion, operators, if/elif/else, and for/while loops with break/continue/pass',
          'Lists, tuples, dictionaries, sets, comprehensions, functions (positional, keyword, *args, **kwargs), scope, and lambdas',
          'Type annotations (Optional, Union, Literal, list[str], dict[str, Any]), classes, __init__, inheritance, @dataclass, and async def/await with the event loop',
        ],
        build: 'Build a small command-line task tracker structured cleanly with dataclasses and type hints.',
      },
      {
        number: 2,
        title: 'Data Handling, File Formats and SQLite',
        topics: [
          'Files using the with-open context manager, CSV read/write (csv.reader, DictReader, DictWriter), and JSON (loads, dumps, indent)',
          'Cleaning and reshaping records reliably before storing them',
          'SQLite via the standard sqlite3 module: creating tables, SQL CRUD, parameterized queries to prevent SQL injection, commit, and rollback',
        ],
        build: 'Build an import tool that loads CSV records into SQLite safely and exports clean JSON.',
      },
      {
        number: 3,
        title: 'REST APIs with FastAPI and JWT Security',
        topics: [
          'ASGI with uvicorn and reload, GET/POST/PUT/PATCH/DELETE routes, path/query parameters, Swagger UI (/docs), and ReDoc (/redoc)',
          'Pydantic v2 models with Field() constraints, response_model to avoid leaking fields such as password hashes, HTTPException, and status codes (200, 201, 400, 404)',
          'Password hashing (pwdlib or bcrypt) and JWT login protected with OAuth2PasswordBearer',
        ],
        build: 'Build a secured tasks API with user accounts, hashed passwords, and JWT authentication.',
      },
      {
        number: 4,
        title: 'AI-Assisted API Development with Cursor',
        topics: [
          'Writing .cursorrules for project conventions covering FastAPI, SQLModel, async patterns, and typing',
          'Scaffolding feature modules (models, schemas, routes) from plain-English requirements with the Cursor agent while always reviewing AI output yourself',
          'Refactoring blocking code into async endpoints and generating clear OpenAPI docstrings and endpoint descriptions',
        ],
        build: 'Extend your FastAPI modules using project .cursorrules and carefully reviewed pull requests.',
      },
      {
        number: 5,
        title: 'AI Agents and Tool Calling',
        topics: [
          'LLM tool (function) calling so a model chooses and calls your FastAPI endpoints with valid arguments',
          'Model Context Protocol (MCP) fundamentals and configuring an MCP server cleanly',
          'Optional (depending on your setup and cloud access): deploying the containerized API and agent runner to a free-tier cloud host such as Render or Google Cloud Run',
        ],
        build: 'Connect a tool-calling AI agent to your FastAPI service (plus an Optional free-tier cloud deployment walkthrough).',
      },
    ],
    faqs: [
      {
        question: 'Do I need programming experience before joining Python and FastAPI training?',
        answer: 'No. Sprint 1 starts from variables, loops, data structures, and functions cleanly. Developers who already know programming move faster through the early topics and spend extra time on async FastAPI architecture, SQLite modeling, and agent tooling.',
      },
      {
        question: 'Why FastAPI rather than Django or Flask for Python APIs?',
        answer: 'FastAPI gives you native async support over ASGI alongside standard Python type hints and Pydantic v2 validation, generating interactive Swagger UI and OpenAPI docs automatically. Django suits larger all-in-one web apps that want a built-in ORM and admin site, while Flask is a minimal sync-first microframework where schema validation and docs rely on third-party extensions.',
      },
      {
        question: 'Do I need a paid AI or Cursor account for the AI modules?',
        answer: 'That depends on the plan each learner chooses to use. Your mentor demonstrates how to work with free-tier options where available, without promising any specific third-party quota or access.',
      },
      {
        question: 'Is cloud deployment included in this training?',
        answer: 'Deployment in Sprint 5 is Optional and depends on your container setup and cloud account access. When your environment is ready, we walk through deploying the API and agent runner to a free-tier host such as Render or Google Cloud Run.',
      },
      {
        question: 'Can I use this training for job interviews and workplace job support?',
        answer: 'Yes. Mention interview prep or workplace support in your enquiry form and ask our team during the demo call so your sessions cover relevant Python, FastAPI, SQL, and AI agent scenarios.',
      },
      {
        question: 'Which timezones do you arrange live sessions in?',
        answer: 'We arrange sessions in your timezone across US East, US West, Canada, UK and Ireland, Europe, UAE and Gulf, India, Singapore, and Australia. Check the Timezones section (#timezones) on this page or share your local window in the enquiry form.',
      },
    ],
  },
];

export function getTrainingBySlug(slug) {
  return TRAINING_PROGRAMS.find((item) => item.slug === slug) || null;
}

export function getRelatedMentorLinks(skillId) {
  if (!skillId) return [];
  const skillOk = !getSkillContent(skillId).isFallback;
  if (!skillOk) return [];

  const targets = [
    { locationId: 'india', label: 'Mentors in India' },
    { locationId: 'usa', label: 'Mentors in USA' },
  ];

  return targets
    .filter((target) => !getLocationContent(target.locationId, target.locationId).isFallback)
    .map((target) => {
      const prefixLabel = skillId === 'fullstack' ? 'Full Stack' : skillId.charAt(0).toUpperCase() + skillId.slice(1);
      return {
        href: '/mentors/' + skillId + '-mentors-in-' + target.locationId,
        label: prefixLabel + ' ' + target.label,
      };
    });
}
