import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), "utf8");
}
function exists(p) {
  return existsSync(join(ROOT, p));
}
function words(t) {
  return t.split(/\s+/).filter((w) => w.length > 0).length;
}

const MD_FILES = [
  "jury-duty-courthouse-checklist.md",
  "jury-duty-employer-letter-template.md",
  "jury-duty-expense-log.md",
  "jury-duty-what-to-bring.md",
  "jury-duty-date-tracker.md",
];
const HTML_FILES = MD_FILES.map((f) => f.replace(/\.md$/, ".html"));

describe("free jury duty kit", () => {
  it("idea.md exists with a VERDICT: BUILD line", () => {
    const idea = read("idea.md");
    assert.ok(idea.includes("VERDICT: BUILD"), "idea.md must contain VERDICT: BUILD");
    for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"]) {
      assert.ok(idea.includes(label), `idea.md missing label: ${label}`);
    }
  });

  it("README.md exists with a Usage section and copy-paste commands", () => {
    const readme = read("README.md");
    assert.ok(/^#{1,6}\s*Usage/m.test(readme), "README missing Usage section");
    assert.ok(readme.includes("```"), "README missing copy-paste code blocks");
    assert.ok(/Asdale Dynamics, LLC/.test(readme), "README must credit Asdale Dynamics, LLC");
  });

  it("LICENSE exists with exact copyright line", () => {
    const lic = read("LICENSE");
    assert.ok(
      lic.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
      "LICENSE missing exact copyright line",
    );
    assert.ok(lic.includes("MIT License"), "LICENSE missing MIT header");
  });

  it("all five Markdown docs exist", () => {
    for (const f of MD_FILES) {
      assert.ok(exists(f), `missing ${f}`);
    }
  });

  it("all five printable HTML files exist", () => {
    for (const f of HTML_FILES) {
      assert.ok(exists(f), `missing ${f}`);
    }
  });

  it("Markdown docs are substantive (3000+ words across 3+ docs)", () => {
    let total = 0;
    let substantial = 0;
    for (const f of MD_FILES) {
      const w = words(read(f));
      total += w;
      if (w > 400) substantial += 1;
    }
    assert.ok(substantial >= 3, `expected 3+ docs over 400 words, got ${substantial}`);
    assert.ok(total >= 3000, `expected 3000+ total words, got ${total}`);
  });

  it("HTML files are printable and substantive", () => {
    for (const f of HTML_FILES) {
      const t = read(f);
      assert.ok(t.includes("@media print"), `${f} missing print stylesheet`);
      assert.ok(words(t.replace(/<[^>]*>/g, " ")) > 400, `${f} too short`);
    }
  });

  it("no stubs, TODOs, or placeholder content", () => {
    for (const f of [...MD_FILES, ...HTML_FILES, "README.md", "LICENSE", "idea.md"]) {
      const t = read(f);
      assert.ok(!/TODO|STUB|placeholder|lorem ipsum/gi.test(t), `${f} contains placeholder/stub/TODO text`);
    }
  });

  it("README local links resolve to existing files", () => {
    const readme = read("README.md");
    const links = [...readme.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    const local = links.filter((l) => !l.startsWith("http") && !l.startsWith("#"));
    assert.ok(local.length > 0, "README should contain local links");
    for (const l of local) {
      assert.ok(exists(l), `README local link does not resolve: ${l}`);
    }
  });

  it("files credit Asdale Dynamics, LLC and contain no affiliate links", () => {
    for (const f of [...MD_FILES, ...HTML_FILES, "README.md"]) {
      const t = read(f);
      assert.ok(/Asdale Dynamics, LLC/.test(t), `${f} missing Asdale Dynamics, LLC credit`);
      assert.ok(!/amzn\.to|amazon\.com\/dp|\breferral\b/i.test(t), `${f} contains affiliate content`);
    }
  });

  it("no secrets or personal data in files", () => {
    const patterns = [/sk\-/, /AKIA[0-9A-Z]{16}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\b\d{3}[- ]\d{2}[- ]\d{4}\b/];
    for (const f of [...MD_FILES, ...HTML_FILES, "README.md", "LICENSE", "idea.md"]) {
      const t = read(f);
      for (const re of patterns) {
        assert.ok(!re.test(t), `${f} contains potential secret/personal data matching ${re}`);
      }
    }
  });
});
