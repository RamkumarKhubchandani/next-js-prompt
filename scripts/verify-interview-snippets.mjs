#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import Babel from '@babel/standalone';

const ROOT = process.cwd();
const TUTORIALS_DIR = path.join(ROOT, 'app', 'lib', 'tutorials');

const HTML_ENTITIES = {
  '&lt;': '<',
  '&gt;': '>',
  '&amp;': '&',
  '&quot;': '"',
  '&#39;': "'",
};

function decodeHtmlEntities(text) {
  return text.replace(/&(lt|gt|amp|quot|#39);/g, (m) => HTML_ENTITIES[m] ?? m);
}

function getAttr(attrString, name) {
  const re = new RegExp(`${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = attrString.match(re);
  return m ? (m[1] ?? m[2] ?? '') : null;
}

function extractExpectedOutput(code) {
  const lines = code.split(/\r?\n/);
  const markerIdx = lines.findIndex((line) => /^\s*\/\/\s*Expected output:\s*$/i.test(line));
  if (markerIdx === -1) return null;

  const expectedLines = [];
  for (let i = markerIdx + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (!/^\s*\/\//.test(line)) break;
    expectedLines.push(line.replace(/^\s*\/\/\s?/, ''));
  }

  return expectedLines.join('\n').trimEnd();
}

function findPrecedingQuestionId(html, index) {
  const before = html.slice(0, index);
  const matches = [...before.matchAll(/data-question-id="((?:JS|PW|RE)-\d{3})"/gi)];
  return matches.length > 0 ? matches[matches.length - 1][1] : 'UNKNOWN';
}

async function resolveTargetFiles(cliArgs) {
  if (cliArgs.length > 0) {
    return cliArgs.map((p) => path.resolve(ROOT, p));
  }
  const entries = fs.readdirSync(TUTORIALS_DIR);
  return entries
    .filter((name) => /^(?:javascript|playwright|react)-interview-questions(?:-[^.]+)?\.js$/.test(name))
    .sort()
    .map((name) => path.join(TUTORIALS_DIR, name));
}

function runPlaywrightBlocksBatch(pwBlocks, results) {
  if (pwBlocks.length === 0) return;

  const pwCli = path.join(ROOT, 'node_modules', '@playwright', 'test', 'cli.js');
  if (!fs.existsSync(pwCli)) {
    for (const blk of pwBlocks) {
      results.failures.push({
        questionId: blk.questionId,
        error: '@playwright/test is not installed in node_modules',
      });
    }
    return;
  }

  const tmpDir = fs.mkdtempSync(path.join(ROOT, 'pw-verify-tmp-'));
  const reportJsonPath = path.join(tmpDir, 'pw-results.json');
  const reporterPath = path.join(tmpDir, 'reporter.mjs');
  const configPath = path.join(tmpDir, 'playwright.config.mjs');

  try {
    fs.writeFileSync(
      reporterPath,
      `import fs from 'node:fs';
export default class BatchReporter {
  constructor() { this.records = new Map(); this.globalErrors = []; }
  onError(error) {
    this.globalErrors.push(error?.message || error?.stack || String(error));
  }
  onTestBegin(test) {
    const key = test.location?.file || '';
    if (!this.records.has(key)) this.records.set(key, { stdout: [], errors: [], statuses: [] });
  }
  onStdOut(chunk, test) {
    const key = test?.location?.file || '';
    if (!key) return;
    if (!this.records.has(key)) this.records.set(key, { stdout: [], errors: [], statuses: [] });
    this.records.get(key).stdout.push(typeof chunk === 'string' ? chunk : chunk.toString('utf8'));
  }
  onTestEnd(test, result) {
    const key = test.location?.file || '';
    if (!this.records.has(key)) this.records.set(key, { stdout: [], errors: [], statuses: [] });
    const rec = this.records.get(key);
    rec.statuses.push(result.status);
    if (result.error) rec.errors.push(result.error.message || String(result.error));
  }
  onEnd() {
    const out = { __globalErrors__: this.globalErrors };
    for (const [k, v] of this.records.entries()) {
      out[k] = { stdout: v.stdout.join(''), errors: v.errors, statuses: v.statuses };
    }
    fs.writeFileSync(${JSON.stringify(reportJsonPath)}, JSON.stringify(out, null, 2));
  }
}
`
    );

    fs.writeFileSync(
      configPath,
      `export default {
  testDir: '.',
  workers: 1,
  retries: 0,
  timeout: 15000,
  use: { headless: true },
  reporter: [[${JSON.stringify(reporterPath)}]],
};
`
    );

    const specMap = new Map();
    for (let i = 0; i < pwBlocks.length; i += 1) {
      const blk = pwBlocks[i];
      const specName = `${String(i + 1).padStart(3, '0')}-${blk.questionId}.spec.ts`;
      const specPath = path.join(tmpDir, specName);
      fs.writeFileSync(specPath, blk.code, 'utf8');
      specMap.set(path.resolve(specPath), blk);
    }

    const child = spawnSync(
      process.execPath,
      [pwCli, 'test', '--config', configPath],
      { cwd: ROOT, encoding: 'utf8', timeout: 120000, env: { ...process.env, NO_COLOR: '1' } }
    );

    if (!fs.existsSync(reportJsonPath)) {
      const detail = (child.stderr || child.stdout || 'Playwright runner produced no report').trim();
      for (const blk of pwBlocks) {
        results.failures.push({
          questionId: blk.questionId,
          error: `Playwright batch failed (exit ${child.status}): ${detail}`,
        });
      }
      return;
    }

    const parsed = JSON.parse(fs.readFileSync(reportJsonPath, 'utf8'));
    const globalErrors = parsed.__globalErrors__ || [];
    const normalizedEntries = new Map(
      Object.entries(parsed)
        .filter(([k]) => k !== '__globalErrors__')
        .map(([k, v]) => [path.resolve(k), v])
    );

    if (globalErrors.length > 0 && normalizedEntries.size === 0) {
      results.failures.push({
        questionId: pwBlocks[0]?.questionId || 'UNKNOWN',
        error: `Playwright batch load error: ${globalErrors.join(' | ')}`,
      });
      return;
    }

    for (const [specPath, blk] of specMap.entries()) {
      const rec = normalizedEntries.get(specPath);
      if (!rec) {
        const diag = (child.stderr || child.stdout || '').trim().slice(0, 400);
        results.failures.push({
          questionId: blk.questionId,
          error: `No test execution record found for Playwright block (${path.basename(specPath)}; recorded=${normalizedEntries.size}; diag=${diag})`,
        });
        continue;
      }
      if (rec.errors.length > 0 || rec.statuses.some((s) => s !== 'passed')) {
        results.failures.push({
          questionId: blk.questionId,
          error: `Playwright test failed (${rec.statuses.join(', ')}): ${rec.errors.join(' | ')}`,
        });
        continue;
      }
      const actualOutput = (rec.stdout || '')
        .replace(/\u001b\[[0-9;]*m/g, '')
        .replace(/\r\n/g, '\n')
        .trimEnd();
      if (actualOutput !== blk.expectedOutput) {
        results.failures.push({
          questionId: blk.questionId,
          error: `Playwright output mismatch.\n  Expected: ${JSON.stringify(blk.expectedOutput)}\n  Actual:   ${JSON.stringify(actualOutput)}`,
        });
        continue;
      }
      results.passedCount += 1;
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function runReactBlocksBatch(reactBlocks, results) {
  if (reactBlocks.length === 0) return;

  const tmpDir = fs.mkdtempSync(path.join(ROOT, 'react-verify-tmp-'));
  const setupPath = path.join(tmpDir, 'setup-dom.mjs');

  try {
    fs.writeFileSync(
      setupPath,
      `import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });
const win = dom.window;
globalThis.window = win;
globalThis.document = win.document;
for (const key of [
  'navigator', 'HTMLElement', 'Element', 'Node', 'Event', 'MouseEvent', 'KeyboardEvent',
  'FocusEvent', 'InputEvent', 'CustomEvent', 'MutationObserver', 'HTMLInputElement',
  'HTMLTextAreaElement', 'HTMLSelectElement', 'HTMLButtonElement', 'HTMLFormElement',
  'NodeFilter', 'Range', 'Selection', 'getComputedStyle', 'FormData', 'AbortController',
]) {
  if (key in win) {
    Object.defineProperty(globalThis, key, {
      value: key === 'getComputedStyle' ? win[key].bind(win) : win[key],
      configurable: true,
      writable: true,
    });
  }
}
if (!globalThis.requestAnimationFrame) {
  globalThis.requestAnimationFrame = (cb) => setTimeout(cb, 0);
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
`
    );

    for (let i = 0; i < reactBlocks.length; i += 1) {
      const blk = reactBlocks[i];
      let compiled;
      try {
        compiled = Babel.transform(blk.code, {
          presets: [
            ['typescript', { allExtensions: true, isTSX: true }],
            ['react', { runtime: 'automatic' }],
          ],
          filename: `${blk.questionId}.tsx`,
        }).code;
      } catch (err) {
        results.failures.push({
          questionId: blk.questionId,
          error: `JSX/TSX transform error: ${err.message}`,
        });
        continue;
      }

      const specPath = path.join(tmpDir, `${String(i + 1).padStart(3, '0')}-${blk.questionId}.mjs`);
      fs.writeFileSync(specPath, `import './setup-dom.mjs';\n${compiled}\n`, 'utf8');

      const child = spawnSync(process.execPath, [specPath], {
        cwd: ROOT,
        encoding: 'utf8',
        timeout: 10000,
      });

      if (child.error) {
        results.failures.push({
          questionId: blk.questionId,
          error: `React snippet execution error: ${child.error.message}`,
        });
        continue;
      }

      if (child.status !== 0) {
        results.failures.push({
          questionId: blk.questionId,
          error: `React snippet non-zero exit (${child.status}): ${(child.stderr || '').trim()}`,
        });
        continue;
      }

      const actualOutput = (child.stdout || '').replace(/\r\n/g, '\n').trimEnd();
      if (actualOutput !== blk.expectedOutput) {
        results.failures.push({
          questionId: blk.questionId,
          error: `React snippet output mismatch.\n  Expected: ${JSON.stringify(blk.expectedOutput)}\n  Actual:   ${JSON.stringify(actualOutput)}`,
        });
        continue;
      }

      results.passedCount += 1;
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function verifyFile(filePath) {
  const mod = await import(pathToFileURL(filePath).href);
  const tutorial = Object.values(mod).find((v) => v && typeof v === 'object' && typeof v.content === 'string');
  if (!tutorial) {
    throw new Error(`No tutorial object with HTML content exported from ${path.relative(ROOT, filePath)}`);
  }

  const html = tutorial.content;
  const preRegex = /<pre\b([^>]*)>\s*<code\b([^>]*)>([\s\S]*?)<\/code>\s*<\/pre>/gi;
  const results = {
    file: path.relative(ROOT, filePath),
    totalBlocks: 0,
    runCount: 0,
    passedCount: 0,
    eventLoopChecked: [],
    skipped: [],
    failures: [],
  };

  const pwBlocks = [];
  const reactBlocks = [];

  for (const match of html.matchAll(preRegex)) {
    results.totalBlocks += 1;
    const preAttrs = match[1] || '';
    const codeAttrs = match[2] || '';
    const rawHtmlCode = match[3] || '';
    const questionId = findPrecedingQuestionId(html, match.index ?? 0);

    const runAttr = getAttr(preAttrs, 'data-run') || getAttr(codeAttrs, 'data-run');
    const noRunAttr = getAttr(preAttrs, 'data-no-run') || getAttr(codeAttrs, 'data-no-run');
    const isNoRun =
      runAttr === 'no-run' ||
      noRunAttr === 'true' ||
      /\bno-run\b/.test(codeAttrs) ||
      /\bno-run\b/.test(preAttrs);

    if (isNoRun) {
      const reason =
        getAttr(preAttrs, 'data-skip-reason') ||
        getAttr(codeAttrs, 'data-skip-reason') ||
        'Marked no-run (browser-only or non-runnable snippet)';
      results.skipped.push({ questionId, reason });
      continue;
    }

    const runnerAttr = getAttr(preAttrs, 'data-runner') || getAttr(codeAttrs, 'data-runner');
    const isEventLoop = getAttr(preAttrs, 'data-event-loop') === 'true' || getAttr(codeAttrs, 'data-event-loop') === 'true';
    const runsRequired = isEventLoop ? 3 : 1;

    const ALLOWED_NODE_FLAGS = new Set(['--expose-gc']);
    const rawNodeFlags = getAttr(preAttrs, 'data-node-flags') || getAttr(codeAttrs, 'data-node-flags') || '';
    const nodeFlags = rawNodeFlags
      .split(/\s+/)
      .map((f) => f.trim())
      .filter(Boolean);
    const unsupportedFlag = nodeFlags.find((f) => !ALLOWED_NODE_FLAGS.has(f));

    results.runCount += 1;
    const code = decodeHtmlEntities(rawHtmlCode);
    const expectedOutput = extractExpectedOutput(code);

    if (unsupportedFlag) {
      results.failures.push({
        questionId,
        error: `Unsupported data-node-flags value "${unsupportedFlag}"`,
      });
      continue;
    }

    if (expectedOutput === null) {
      results.failures.push({
        questionId,
        error: 'Missing "// Expected output:" comment block in runnable snippet',
      });
      continue;
    }

    const isPlaywrightTest =
      runnerAttr === 'playwright-test' ||
      (/@playwright\/test/.test(code) && /\btest(?:\.describe)?\s*\(/.test(code));

    if (isPlaywrightTest) {
      pwBlocks.push({ questionId, code, expectedOutput });
      continue;
    }

    const isReactBlock =
      runnerAttr === 'react' ||
      runnerAttr === 'react-jsdom' ||
      /from\s+['"](?:react|react-dom|@testing-library\/react)/.test(code) ||
      /\blanguage-(?:jsx|tsx)\b/.test(codeAttrs);

    if (isReactBlock) {
      reactBlocks.push({ questionId, code, expectedOutput });
      continue;
    }

    const outputs = [];
    let blockFailed = false;
    for (let runIdx = 0; runIdx < runsRequired; runIdx += 1) {
      const child = spawnSync(process.execPath, [...nodeFlags, '--input-type=module'], {
        input: code,
        encoding: 'utf8',
        timeout: 5000,
      });

      if (child.error) {
        results.failures.push({
          questionId,
          error: `Run ${runIdx + 1}/${runsRequired} execution error: ${child.error.message}`,
        });
        blockFailed = true;
        break;
      }

      if (child.status !== 0) {
        results.failures.push({
          questionId,
          error: `Run ${runIdx + 1}/${runsRequired} non-zero exit (${child.status}): ${(child.stderr || '').trim()}`,
        });
        blockFailed = true;
        break;
      }

      const actualOutput = (child.stdout || '').replace(/\r\n/g, '\n').trimEnd();
      if (actualOutput !== expectedOutput) {
        results.failures.push({
          questionId,
          error: `Run ${runIdx + 1}/${runsRequired} output mismatch.\n  Expected: ${JSON.stringify(expectedOutput)}\n  Actual:   ${JSON.stringify(actualOutput)}`,
        });
        blockFailed = true;
        break;
      }
      outputs.push(actualOutput);
    }

    if (blockFailed) continue;

    if (isEventLoop) {
      const allIdentical = outputs.every((out) => out === outputs[0]);
      if (!allIdentical) {
        results.failures.push({
          questionId,
          error: 'Event-loop snippet produced non-deterministic output across 3 runs',
        });
        continue;
      }
      results.eventLoopChecked.push(questionId);
    }

    results.passedCount += 1;
  }

  runPlaywrightBlocksBatch(pwBlocks, results);
  runReactBlocksBatch(reactBlocks, results);

  return results;
}

async function main() {
  const files = await resolveTargetFiles(process.argv.slice(2));
  if (files.length === 0) {
    console.error('No interview bank tutorial files found to verify.');
    process.exit(1);
  }

  let totalBlocks = 0;
  let totalRun = 0;
  let totalPassed = 0;
  let totalSkipped = 0;
  let totalFailures = 0;

  for (const filePath of files) {
    const res = await verifyFile(filePath);
    totalBlocks += res.totalBlocks;
    totalRun += res.runCount;
    totalPassed += res.passedCount;
    totalSkipped += res.skipped.length;
    totalFailures += res.failures.length;

    console.log(`\nFile: ${res.file}`);
    console.log(`  Blocks found: ${res.totalBlocks}`);
    console.log(`  Blocks run:   ${res.runCount} (passed: ${res.passedCount}, failed: ${res.failures.length})`);
    if (res.eventLoopChecked.length > 0) {
      console.log(`  Event-loop 3x deterministic: ${res.eventLoopChecked.join(', ')}`);
    }
    console.log(`  Skipped (no-run): ${res.skipped.length}`);
    for (const s of res.skipped) {
      console.log(`    - ${s.questionId}: ${s.reason}`);
    }
    for (const f of res.failures) {
      console.error(`  FAIL [${f.questionId}]: ${f.error}`);
    }
  }

  console.log(`\nSummary: total=${totalBlocks}, run=${totalRun}, passed=${totalPassed}, skipped=${totalSkipped}, failed=${totalFailures} (Node ${process.version})`);

  if (totalRun === 0 || totalFailures > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
