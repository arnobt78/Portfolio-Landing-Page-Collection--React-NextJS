import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const { hasLocalMatch } = require("next/dist/shared/lib/match-local-pattern");

test("image optimizer accepts intended files but rejects dynamic routes and query strings", async () => {
  const { default: config } = await import("../next.config.mjs");
  assert.ok(config.images?.localPatterns);
  const patterns = config.images.localPatterns;
  for (const image of ["/blog/2021_goals.jpeg", "/braydon_headshot_3.jpg", "/braydon_commit_your_code.jpeg", "/braydon_stir_trek.jpeg", "/showcase/speaker-one.webp"]) {
    assert.equal(hasLocalMatch(patterns, image), true, image);
  }
  for (const source of ["/blog/a-real-post", "/api/og", "/blog/2021_goals.jpeg?x=1", "/showcase/speaker-one.webp?x=1", "/showcase/unknown.png", "/unlisted.png"]) {
    assert.equal(hasLocalMatch(patterns, source), false, source);
  }
});
