import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { DATA } from "@/data/resume";

async function loadAvatar(): Promise<string | undefined> {
  // Only checked-in local images may be read; remote URLs are never fetched.
  const src = DATA.avatarUrl;
  const types: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" };
  if (!src.startsWith("/") || src.startsWith("//") || src.includes("\\") || src.split("/").includes("..")) return undefined;
  const mime = types[extname(src).toLowerCase()];
  if (!mime) return undefined;
  try {
    const avatar = await readFile(join(process.cwd(), "public", src.slice(1)));
    return `data:${mime};base64,${avatar.toString("base64")}`;
  } catch {
    return undefined;
  }
}

// Read the checked-in assets so social previews do not fetch the demo domain.
export async function loadOgAssets() {
  const root = join(process.cwd(), "public");
  const [cabinetGrotesk, clashDisplay, avatar] = await Promise.all([
    readFile(join(root, "fonts", "CabinetGrotesk-Medium.ttf")),
    readFile(join(root, "fonts", "ClashDisplay-Semibold.ttf")),
    loadAvatar(),
  ]);
  return {
    cabinetGrotesk: Uint8Array.from(cabinetGrotesk).buffer,
    clashDisplay: Uint8Array.from(clashDisplay).buffer,
    avatar,
  };
}
