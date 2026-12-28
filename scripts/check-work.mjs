#!/usr/bin/env node
/**
 * check-work.mjs — runs the two official ICM checks over this repo (ADR-0030).
 *
 *   1. Every link, and every input path a stage names, resolves (work/_tools/links.py).
 *   2. work/features/_index.md matches what work/_tools/index.py generates from the feature
 *      folders. A stale index would report the wrong status for a feature.
 *
 * A stale index is rewritten in place, and the run still fails, so the fix is to commit it.
 * Both scripts are unmodified copies from the icm-architect skill. Needs Python 3, nothing else.
 */

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const INDEX = join(ROOT, "work", "features", "_index.md");

/** `-I` keeps Python from importing anything out of the working directory. */
const python = (...args) =>
  spawnSync("python3", ["-I", ...args], { cwd: ROOT, encoding: "utf8", stdio: "pipe" });

const problems = [];

// Feature folders are skipped: a merged one is a frozen record that may name files since renamed.
const links = python("work/_tools/links.py", ".", "--skip", "features");
if (links.status !== 0) problems.push((links.stdout || links.stderr || String(links.error)).trim());

const before = existsSync(INDEX) ? readFileSync(INDEX, "utf8") : "";
const index = python("work/_tools/index.py", "work/features");
if (index.status !== 0) problems.push((index.stderr || String(index.error)).trim());
else if (readFileSync(INDEX, "utf8") !== before) {
  problems.push("work/features/_index.md was stale. It has been regenerated: commit it.");
}

if (problems.length > 0) {
  console.error(`\n${problems.join("\n\n")}\n`);
  process.exit(1);
}
console.log(`✓ work check passed (${links.stdout.trim()})`);
