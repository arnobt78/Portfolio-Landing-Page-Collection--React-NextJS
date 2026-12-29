import assert from "node:assert/strict";
import { test } from "node:test";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { config } from "../middleware";

test("auth middleware skips static assets and OG generation while preserving pages and 410 routes", () => {
  for (const url of ["/blog/image.jpeg", "/previews/manifest.json", "/audio/episode.mp3", "/_next/image?url=x", "/api/og?title=Post"]) {
    assert.equal(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }), false, url);
  }
  for (const url of ["/", "/blog", "/blog/hello-world!", "/blog/a-post", "/community-wall", "/auth/callback"]) {
    assert.equal(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }), true, url);
  }
});
