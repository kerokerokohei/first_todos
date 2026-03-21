#!/usr/bin/env node

import { readdir, stat } from 'node:fs/promises';
import { relative, resolve, sep } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const repoRoot = process.cwd();
const debounceMs = Number.parseInt(process.env.JJ_AUTOSAVE_DEBOUNCE_MS ?? '1200', 10);
const scanMs = Number.parseInt(process.env.JJ_AUTOSAVE_SCAN_MS ?? '1500', 10);
const ignoredPrefixes = [
  '.git/',
  '.jj/',
  'backend/node_modules/',
];

let timer = null;
let isCommitting = false;
let pendingCommit = false;
let isScanning = false;
let lastSnapshot = new Map();

function toRepoPath(filePath) {
  const relativePath = relative(repoRoot, resolve(repoRoot, filePath));
  return relativePath.split(sep).join('/');
}

function shouldIgnore(repoPath) {
  if (!repoPath || repoPath === '.' || repoPath.startsWith('..')) {
    return true;
  }

  return ignoredPrefixes.some((prefix) => repoPath === prefix.slice(0, -1) || repoPath.startsWith(prefix));
}

async function runJj(args) {
  return execFileAsync('jj', args, {
    cwd: repoRoot,
    maxBuffer: 10 * 1024 * 1024,
  });
}

async function collectSnapshot(currentPath = repoRoot, snapshot = new Map()) {
  const entries = await readdir(currentPath, { withFileTypes: true });

  for (const entry of entries) {
    const absolutePath = resolve(currentPath, entry.name);
    const repoPath = toRepoPath(absolutePath);

    if (shouldIgnore(repoPath)) {
      continue;
    }

    if (entry.isDirectory()) {
      await collectSnapshot(absolutePath, snapshot);
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    const fileStat = await stat(absolutePath);
    snapshot.set(repoPath, `${fileStat.mtimeMs}:${fileStat.size}`);
  }

  return snapshot;
}

function snapshotChanged(nextSnapshot) {
  if (nextSnapshot.size !== lastSnapshot.size) {
    return true;
  }

  for (const [filePath, fingerprint] of nextSnapshot) {
    if (lastSnapshot.get(filePath) !== fingerprint) {
      return true;
    }
  }

  return false;
}

function buildMessage(summary) {
  const changedFiles = summary
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.replace(/^[AMDRC]\s+/, ''))
    .slice(0, 6);

  const suffix = changedFiles.length > 0 ? `: ${changedFiles.join(', ')}` : '';
  return `autosave ${new Date().toISOString()}${suffix}`;
}

async function commitIfNeeded() {
  if (isCommitting) {
    pendingCommit = true;
    return;
  }

  isCommitting = true;

  try {
    const { stdout } = await runJj(['diff', '--summary']);
    const summary = stdout.trim();

    if (!summary) {
      return;
    }

    const message = buildMessage(summary);
    await runJj(['commit', '-m', message]);
    process.stdout.write(`[jj-autosave] committed ${message}\n`);
  } catch (error) {
    const stderr = error.stderr?.trim();
    const message = stderr || error.message;
    process.stderr.write(`[jj-autosave] ${message}\n`);
  } finally {
    isCommitting = false;
    if (pendingCommit) {
      pendingCommit = false;
      scheduleCommit();
    }
  }
}

function scheduleCommit() {
  if (timer) {
    clearTimeout(timer);
  }

  timer = setTimeout(() => {
    timer = null;
    void commitIfNeeded();
  }, debounceMs);
}

async function scanLoop() {
  if (isScanning) {
    return;
  }

  isScanning = true;

  try {
    const nextSnapshot = await collectSnapshot();
    if (snapshotChanged(nextSnapshot)) {
      lastSnapshot = nextSnapshot;
      scheduleCommit();
      return;
    }

    lastSnapshot = nextSnapshot;
  } catch (error) {
    process.stderr.write(`[jj-autosave] ${error.message}\n`);
  } finally {
    isScanning = false;
  }
}

lastSnapshot = await collectSnapshot();
setInterval(() => {
  void scanLoop();
}, scanMs);

process.stdout.write(
  `[jj-autosave] polling ${repoRoot} (scan ${scanMs}ms, debounce ${debounceMs}ms)\n`,
);
