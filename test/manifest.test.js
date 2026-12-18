import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

function wordsOf(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function extractHrefs(html) {
  const hrefs = [];
  const re = /href=["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html))) hrefs.push(m[1]);
  return hrefs;
}

test("README.md exists with Usage section and copy-paste commands", () => {
  assert.ok(existsSync("README.md"), "README.md is missing");
  const readme = read("README.md");
  assert.match(readme, /^## Usage/m, "README missing Usage section");
  assert.match(readme, /```/, "README missing copy-paste code blocks");
  assert.match(readme, /Asdale Dynamics, LLC/, "README missing Asdale Dynamics credit");
});

test("LICENSE has exact copyright line", () => {
  assert.ok(existsSync("LICENSE"), "LICENSE is missing");
  const license = read("LICENSE");
  assert.match(license, /Copyright \(c\) 2026 Asdale Dynamics, LLC/, "LICENSE missing exact copyright line");
  assert.match(license, /MIT License/, "LICENSE missing MIT header");
});

test("docs directory has at least 3 markdown documents", () => {
  const docs = readdirSync("docs").filter((f) => f.endsWith(".md"));
  assert.ok(docs.length >= 3, `expected 3+ docs, found ${docs.length}`);
});

test("docs contain 3000+ words total", () => {
  const docs = readdirSync("docs").filter((f) => f.endsWith(".md"));
  let total = 0;
  for (const f of docs) total += wordsOf(read(join("docs", f)));
  assert.ok(total >= 3000, `docs have ${total} words, need 3000+`);
});

test("no stubs, TODOs, or placeholder content in docs or HTML", () => {
  const files = [];
  for (const dir of ["docs", "site"]) {
    for (const f of readdirSync(dir)) {
      if (f.endsWith(".md") || f.endsWith(".html")) files.push(join(dir, f));
    }
  }
  for (const f of files) {
    const text = read(f);
    assert.ok(!/TODO|FIXME|placeholder|lorem ipsum|stub/i.test(text), `${f} contains placeholder/stub/TODO text`);
  }
});

test("site HTML files exist with working local links", () => {
  assert.ok(existsSync("site/index.html"), "site/index.html is missing");
  const htmlFiles = readdirSync("site").filter((f) => f.endsWith(".html"));
  assert.ok(htmlFiles.length >= 2, "expected multiple HTML pages");
  for (const f of htmlFiles) {
    const html = read(join("site", f));
    for (const href of extractHrefs(html)) {
      if (href.startsWith("http") || href.startsWith("#")) continue;
      const target = join("site", href);
      assert.ok(existsSync(target), `${f} links to missing local file ${href}`);
    }
  }
});

test("no .github/workflows directory", () => {
  assert.ok(!existsSync(".github/workflows"), ".github/workflows must not exist");
});

test("site HTML files credit Asdale Dynamics, LLC", () => {
  const htmlFiles = readdirSync("site").filter((f) => f.endsWith(".html"));
  assert.ok(htmlFiles.length > 0, "no HTML files found in site/");
  for (const f of htmlFiles) {
    const html = read(join("site", f));
    assert.match(html, /Asdale Dynamics, LLC/, `${f} missing Asdale Dynamics credit`);
  }
});
