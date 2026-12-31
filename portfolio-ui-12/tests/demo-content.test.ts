import { strict as assert } from "node:assert";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

// The demo intentionally keeps three articles in each of five categories.
test("curated blog categories and local article links remain consistent", () => {
  const directory = join(process.cwd(), "content/blog");
  const files = readdirSync(directory).filter((file) => file.endsWith(".mdx"));
  const slugs = new Set(files.map((file) => file.slice(0, -4)));
  const counts = new Map<string, number>();
  assert.equal(files.length, 15);
  for (const file of files) {
    const source = readFileSync(join(directory, file), "utf8");
    const category = source.match(/^categories:\s*\["([a-z]+)"\]/m)?.[1];
    assert.ok(category, `${file} must have one demo category`);
    counts.set(category, (counts.get(category) ?? 0) + 1);
    for (const match of source.matchAll(/\]\(\/blog\/([a-z0-9-]+)\/?(?:#[^)]+)?\)/g)) {
      assert.ok(slugs.has(match[1]), `${file} refers to missing article ${match[1]}`);
    }
  }
  assert.deepEqual(Object.fromEntries([...counts.entries()].sort()), {
    css: 3, design: 3, javascript: 3, programming: 3, react: 3,
  });
});
