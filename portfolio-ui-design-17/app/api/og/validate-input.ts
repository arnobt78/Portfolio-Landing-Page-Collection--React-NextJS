/** Validate public OG inputs before any filesystem reads or image rendering. */
export function validateOgInput(
  params: URLSearchParams,
  allowedImages: ReadonlySet<string>,
): { title: string; imageName: string } | null {
  const title = params.get("title") || "Blog Post";
  const summary = params.get("summary") || "";
  const imageName = params.get("image") || "";

  if (title.length > 200 || summary.length > 1000 || imageName.length > 128) return null;
  if (imageName && (!/^[a-z0-9][a-z0-9_.-]*\.(?:png|jpe?g|webp)$/i.test(imageName) || !allowedImages.has(imageName))) {
    return null;
  }
  return { title, imageName };
}
