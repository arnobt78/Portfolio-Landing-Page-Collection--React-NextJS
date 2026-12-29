import "server-only";
import { existsSync, lstatSync } from "node:fs";
import path from "node:path";

/** Preserve the layout when a post references artwork missing from the collection. */
export function getBlogCover(imageName: string): string | null {
  if (!imageName || path.basename(imageName) !== imageName) return null;
  const file = path.join(process.cwd(), "public", "blog", imageName);
  try {
    return existsSync(file) && lstatSync(file).isFile() ? `/blog/${encodeURIComponent(imageName)}` : null;
  } catch {
    return null;
  }
}
