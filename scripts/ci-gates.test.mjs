// CI splits `npm run check` across parallel jobs. Fail when a gate of the chain has no CI step, or
// when the release can sign or write the draft without those gates.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const scripts = JSON.parse(read("package.json")).scripts;

// A script made only of npm script calls is a chain; anything else is a gate.
function gates(name) {
  const calls = scripts[name].split(" && ").map((part) => /^npm (?:run )?([\w:-]+)$/.exec(part)?.[1]);
  return calls.every(Boolean) ? calls.flatMap(gates) : [name];
}

test("CI runs every gate of npm run check", () => {
  const ci = read(".github/workflows/ci.yml");
  const missing = gates("check").filter((gate) => !new RegExp(`- run: npm run ${gate}(?![\\w:-])`).test(ci));
  assert.deepEqual(missing, []);
});

test("CI runs every Playwright project", () => {
  const projects = [...read("playwright.config.ts").matchAll(/\{ name: "(\w+)"/g)].map((match) => match[1]);
  assert.ok(projects.length > 0);
  assert.match(read(".github/workflows/ci.yml"), new RegExp(`\n        project: \\[${projects.join(", ")}\\]\n`));
});

test("release jobs with secrets or draft access need the CI gates", () => {
  const release = read(".github/workflows/release.yml");
  assert.match(release, /\n  checks:\n    uses: \.\/\.github\/workflows\/ci\.yml\n/);
  const jobs = release.slice(release.indexOf("\njobs:\n")).split(/\n(?=  [\w-]+:\n)/).slice(1);
  const guarded = jobs.filter((job) => /environment: release|contents: write/.test(job));
  assert.equal(guarded.length, 3);
  for (const job of guarded) assert.match(job, /\n    needs: (checks|\[checks, [^\]]+\])\n/);
});
