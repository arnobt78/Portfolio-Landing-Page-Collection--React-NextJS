const DEFAULT_PATH = "/community-wall?show=true";

/** Only allow same-origin absolute paths after OAuth; reject URL and backslash tricks. */
export function safeRedirectPath(candidate: string | null, origin: string): string {
  if (!candidate || !candidate.startsWith("/") || candidate.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(candidate)) {
    return DEFAULT_PATH;
  }
  try {
    const parsed = new URL(candidate, origin);
    // Dot-segment normalization can turn a single-leading-slash path into //host.
    if (parsed.origin !== origin || parsed.pathname.startsWith("//")) return DEFAULT_PATH;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return DEFAULT_PATH;
  }
}
