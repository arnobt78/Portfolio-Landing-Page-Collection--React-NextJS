/** Validation shared by server actions; none of the caller's values are trusted. */
export const VALID_REACTIONS = ["like", "heart", "celebrate", "insightful"] as const;
export type ReactionType = (typeof VALID_REACTIONS)[number];

export function isKnownArticleSlug(slug: unknown, posts: ReadonlyArray<{ slug: string }>): slug is string {
  return typeof slug === "string" && slug.length <= 200 && posts.some((post) => post.slug === slug);
}

export function isReactionType(value: unknown): value is ReactionType {
  return typeof value === "string" && (VALID_REACTIONS as readonly string[]).includes(value);
}

export function readReactionCookie(value: string | undefined): ReactionType[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? [...new Set(parsed.filter(isReactionType))] : [];
  } catch {
    return [];
  }
}

export function normalizeNewsletterEmail(email: unknown): string | null {
  if (typeof email !== "string" || email.length > 254) return null;
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? trimmed : null;
}

export function validateCommunityNote(formData: FormData, patternCount: number) {
  const rawMessage = formData.get("message");
  const rawPattern = formData.get("patternIndex");
  const rawRotation = formData.get("rotation");
  if (typeof rawMessage !== "string" || typeof rawPattern !== "string" || typeof rawRotation !== "string") return null;
  const message = rawMessage.trim();
  const patternIndex = Number(rawPattern);
  const rotation = Number(rawRotation);
  if (!message || message.length > 200 || !/^\d+$/.test(rawPattern) ||
      !Number.isInteger(patternIndex) || patternIndex < 0 || patternIndex >= patternCount ||
      !rawRotation.trim() || !Number.isFinite(rotation) || rotation < -15 || rotation > 15) return null;
  return { message, patternIndex, rotation };
}
