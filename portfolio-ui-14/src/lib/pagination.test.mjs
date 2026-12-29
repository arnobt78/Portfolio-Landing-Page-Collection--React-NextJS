import { strict as assert } from "node:assert";
import { test } from "node:test";
import { normalizePage, paginate } from "./pagination.ts";

test("normalizes missing, invalid, empty and out-of-range page numbers", () => {
  assert.equal(normalizePage(undefined, 0), 1);
  assert.equal(normalizePage("2abc", 2), 1);
  assert.equal(normalizePage("-1", 2), 1);
  assert.equal(normalizePage("2", 2), 2);
  assert.equal(normalizePage("999", 2), 2);
  assert.equal(normalizePage(NaN, 2), 1);
  assert.equal(normalizePage(1.5, 2), 1);
});

test("paginates the seven blog posts without losing or duplicating entries", () => {
  const posts = Array.from({ length: 7 }, (_, index) => index);
  const first = paginate(posts, { page: 1, pageSize: 5 });
  const second = paginate(posts, { page: 2, pageSize: 5 });
  assert.deepEqual([...first.items, ...second.items], posts);
  assert.equal(first.pagination.hasNextPage, true);
  assert.equal(second.pagination.hasPreviousPage, true);
  assert.equal(second.pagination.hasNextPage, false);
});
