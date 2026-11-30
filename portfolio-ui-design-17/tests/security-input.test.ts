import assert from "node:assert/strict";
import { test } from "node:test";
import { validateOgInput } from "../app/api/og/validate-input";
import { safeRedirectPath } from "../app/auth/callback/safe-redirect";

test("OG inputs accept known image names and reject traversal, unknown files and oversized values", () => {
  const allowed = new Set(["article.jpeg"]);
  assert.deepEqual(validateOgInput(new URLSearchParams({ title: "Article", image: "article.jpeg" }), allowed), {
    title: "Article", imageName: "article.jpeg",
  });
  assert.deepEqual(validateOgInput(new URLSearchParams(), allowed), { title: "Blog Post", imageName: "" });
  for (const image of ["../article.jpeg", "/article.jpeg", "other.jpeg", "article.jpeg/../secret", "article\\.jpeg"]) {
    assert.equal(validateOgInput(new URLSearchParams({ image }), allowed), null);
  }
  assert.equal(validateOgInput(new URLSearchParams({ title: "a".repeat(201) }), allowed), null);
  assert.equal(validateOgInput(new URLSearchParams({ summary: "a".repeat(1001) }), allowed), null);
});

test("OAuth redirect accepts only same-origin relative paths", () => {
  const origin = "https://portfolio.example";
  const fallback = "/community-wall?show=true";
  assert.equal(safeRedirectPath("/about?tab=one#part", origin), "/about?tab=one#part");
  for (const candidate of [null, "", "https://attacker.example/", "//attacker.example/", "/\\attacker.example", "/\n//attacker.example", "/path/..//attacker.example/"]) {
    assert.equal(safeRedirectPath(candidate, origin), fallback);
  }
});
