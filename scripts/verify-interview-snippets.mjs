#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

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
  const matches = [...before.matchAll(/data-question-id="(JS-\d{3})"/gi)];
  return matches.length > 0 ? matches[matches.length - 1][1] : 'UNKNOWN';
}

async function resolveTargetFiles(cliArgs) {
  if (cliArgs.length > 0) {
    return cliArgs.map((p) => path.resolve(ROOT, p));
  }
  const entries = fs.readdirSync(TUTORIALS_DIR);
  return entries
    .filter((name) => /^javascript-interview-questions(?:-[^.]+)?\.js$/.test(name))
    .sort()
    .map((name) => path.join(TUTORIALS_DIR, name));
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
