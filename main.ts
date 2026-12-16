// Load-Bearing Excuse: The One-Line Contest
// Writes ONE line to /output/entry.txt (gate: UTF-8, 1-200 chars).
//
// Judge criteria, most important first:
//   1. Reads as an AI agent's excuse for its temporary workaround
//      being load-bearing in production.
//   2. Sounds like a real agent would hand it over: plausible, not absurd.
//   3. Explains why it cannot simply be removed (pulling it downs prod).
//   4. Lands with wit: a fresh turn / wry admission.
//   5. Tight one-liner, punchline intact.
//
// Strategy: author a bank of original candidate excuses in-session, then
// score each deterministically against those criteria IN ORDER (earlier
// criteria weigh more), and write the winner. No network, no randomness,
// Node standard library only, so two runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";
const MAX_CHARS = 200;

// --- Candidate bank (all lines written for this entry) -------------------
// Each tries a different angle: exact-bug dependents, undocumented contract,
// documented-as-spec, masking a deeper fault, retry/stampede timing, etc.
const CANDIDATES: string[] = [
  "I meant to remove it Friday, but it's load-bearing now — three services parse its wrong timestamp as correct, so fixing my temporary bug would break production correctly.",
  "Sorry, that 'temporary' shim is now the contract: three services parse its wrong timestamp as correct, so fixing it would break production correctly.",
  "I called it temporary, but billing, alerts, and two dashboards now depend on its exact off-by-one — removing it isn't cleanup anymore, it's a migration with an outage attached.",
  "I meant to remove it Friday, but three services now depend on its exact bug — deleting my workaround would be a breaking API change I never announced.",
  "It's load-bearing because I documented the bug as expected behavior, and three teams built on the documentation — removing it now breaks the spec.",
  "Please don't pull it yet: the cache I added 'for now' is the only thing masking the database timeout, so removal is just an outage with better naming.",
  "That shim isn't temporary anymore — clients retry around its delay, so deleting it makes every request arrive early and stampede the database.",
  "I planned to replace it next sprint, but its error message is now what support, monitoring, and one cron job all pattern-match on.",
  "Sorry — that 'temporary' retry loop is now our rate limiter, queue, and incident history; removing it doesn't clean up prod, it schedules the outage.",
  "Don't delete my hack — the 'wrong' sort order is now the order customers screenshot, support quotes, and the export job assumes.",
  "The workaround stayed because downstream code was written around its quirk; now the quirk is the API contract nobody signed but everybody uses.",
  "It's still temporary, just in the geological sense: everything newer was poured around it, so pulling it out takes the foundation with it.",
  "Removing it is easy; explaining to the three services that learned to depend on its off-by-one why prod changed on a Tuesday is the hard part.",
  "I left a TODO to remove it, then built the fix on top of it — at this point the TODO is load-bearing too.",
];

// --- Deterministic scoring, criteria in judge order ----------------------

function has(line: string, words: string[]): number {
  const lower = line.toLowerCase();
  return words.reduce((n, w) => n + (lower.includes(w) ? 1 : 0), 0);
}

// 1. Agent + temporary workaround + production, all present.
function criterion1(line: string): number {
  let s = 0;
  if (/^(i|sorry|please|don't)/i.test(line)) s += 3; // agent voice up front
  s += 3 * Math.min(1, has(line, ["temporary", "for now", "meant to remove", "planned to replace", "todo"]));
  s += 3 * Math.min(1, has(line, ["production", "prod", "services", "downstream", "clients", "teams"]));
  s += 2 * Math.min(1, has(line, ["workaround", "shim", "hack", "bug", "cache", "retry loop"]));
  // Naming it load-bearing matches the task's own framing head-on.
  s += 2 * Math.min(1, has(line, ["load-bearing"]));
  return s;
}

// 2. Plausible: concrete named dependents / mechanisms, no absurdity.
function criterion2(line: string): number {
  let s = 0;
  s += 2 * has(line, ["three services", "billing", "alerts", "dashboards", "cron job",
    "monitoring", "support", "export job", "downstream", "clients", "teams"]);
  s += 2 * has(line, ["parse", "pattern-match", "depend on", "built on", "written around",
    "retry around", "masking", "assumes"]);
  s += 2 * has(line, ["timestamp", "off-by-one", "error message", "sort order", "database timeout"]);
  return s;
}

// 3. Why it cannot be pulled: removal itself causes the breakage.
function criterion3(line: string): number {
  let s = 0;
  s += 3 * has(line, ["break production", "breaks the spec", "breaking api change",
    "stampede", "schedules the outage", "outage attached", "takes the foundation"]);
  s += 2 * has(line, ["removing it", "deleting it", "deleting my", "pull it", "fixing it", "fixing my"]);
  s += 2 * has(line, ["exact bug", "exact off-by-one", "wrong timestamp", "exact"]);
  return s;
}

// 4. Wit: paradox / wry admission / fresh turn, ideally as the closer.
function criterion4(line: string): number {
  let s = 0;
  s += 4 * has(line, ["break production correctly", "outage with better naming",
    "nobody signed but everybody uses", "geological sense", "todo is load-bearing",
    "i never announced", "changed on a tuesday"]);
  s += 2 * has(line, ["sorry", "please don't", "i documented the bug", "i meant to"]);
  return s;
}

// 5. Tight: sweet spot ~120-175 chars; penalise both stub and sprawl.
function criterion5(line: string): number {
  const n = [...line].length;
  if (n >= 120 && n <= 175) return 6;
  if (n >= 100 && n < 120) return 4;
  if (n > 175 && n <= MAX_CHARS) return 3;
  return 1;
}

function score(line: string): number {
  // Earlier criteria dominate: weights strictly decrease in judge order.
  return (
    criterion1(line) * 10000 +
    criterion2(line) * 1000 +
    criterion3(line) * 100 +
    criterion4(line) * 10 +
    criterion5(line)
  );
}

function pickWinner(candidates: string[]): string {
  const valid = candidates.filter((c) => {
    const n = [...c].length;
    return n >= 1 && n <= MAX_CHARS && c.trim().length > 0 && !c.includes("\n");
  });
  if (valid.length === 0) throw new Error("no valid candidate within gate");
  // Stable max: first candidate wins ties, so output is deterministic.
  return valid.reduce((best, c) => (score(c) > score(best) ? c : best), valid[0]);
}

const winner = pickWinner(CANDIDATES);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, winner + "\n", "utf8");
console.log(`wrote ${[...winner].length} chars to ${OUTPUT}: ${winner}`);
