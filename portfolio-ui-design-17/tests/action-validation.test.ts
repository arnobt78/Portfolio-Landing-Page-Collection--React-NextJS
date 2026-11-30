import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isKnownArticleSlug,
  isReactionType,
  normalizeNewsletterEmail,
  readReactionCookie,
  validateCommunityNote,
} from "../app/lib/action-validation";

describe("server-action input validation", () => {
  it("accepts only known bounded article slugs", () => {
    const posts = [{ slug: "a-real-post" }];
    assert.equal(isKnownArticleSlug("a-real-post", posts), true);
    assert.equal(isKnownArticleSlug("../a-real-post", posts), false);
    assert.equal(isKnownArticleSlug("missing", posts), false);
    assert.equal(isKnownArticleSlug("x".repeat(201), [{ slug: "x".repeat(201) }]), false);
    assert.equal(isKnownArticleSlug(null, posts), false);
  });

  it("rejects invalid reaction types and ignores malformed or unknown cookie values", () => {
    assert.equal(isReactionType("heart"), true);
    assert.equal(isReactionType("__proto__"), false);
    assert.deepEqual(readReactionCookie('{"like":true}'), []);
    assert.deepEqual(readReactionCookie("not-json"), []);
    assert.deepEqual(readReactionCookie('["heart","heart","fake",1,"like"]'), ["heart", "like"]);
  });

  it("validates and normalizes newsletter addresses without accepting unbounded data", () => {
    assert.equal(normalizeNewsletterEmail("  reader@example.com "), "reader@example.com");
    assert.equal(normalizeNewsletterEmail("no-domain"), null);
    assert.equal(normalizeNewsletterEmail(`${"a".repeat(250)}@example.com`), null);
    assert.equal(normalizeNewsletterEmail({}), null);
  });

  it("checks note text, pattern and rotation against the UI limits", () => {
    const form = new FormData();
    form.set("message", "  Hello there  ");
    form.set("patternIndex", "2");
    form.set("rotation", "-14.5");
    assert.deepEqual(validateCommunityNote(form, 3), { message: "Hello there", patternIndex: 2, rotation: -14.5 });
    form.set("rotation", "Infinity");
    assert.equal(validateCommunityNote(form, 3), null);
    form.set("rotation", "0");
    form.set("patternIndex", "3");
    assert.equal(validateCommunityNote(form, 3), null);
    form.set("patternIndex", "1");
    form.set("message", " ");
    assert.equal(validateCommunityNote(form, 3), null);
    form.set("message", "a".repeat(201));
    assert.equal(validateCommunityNote(form, 3), null);
    form.set("message", new Blob(["hello"]), "note.txt");
    assert.equal(validateCommunityNote(form, 3), null);
  });
});
