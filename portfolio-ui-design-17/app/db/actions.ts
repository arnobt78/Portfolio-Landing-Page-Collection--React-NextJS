"use server";

/** Server actions for article counters, reactions, the newsletter and Spotify. */
import { posts } from "#site/content";
import { createSupabaseAdminClient, hasSupabaseAdminConfig } from "../lib/supabase/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";
import { type CurrentlyPlaying, getCurrentlyPlaying as getSpotifyCurrentlyPlaying } from "./spotify";
import { isKnownArticleSlug, isReactionType, normalizeNewsletterEmail, readReactionCookie, VALID_REACTIONS, type ReactionType } from "../lib/action-validation";

type CreateContactResponse = { success: boolean; error?: string };

// Restrict public actions to real posts before using a slug in cookies, queries or paths.
function validSlug(slug: unknown): slug is string {
  return isKnownArticleSlug(slug, posts);
}

/** Increment a known article's view counter; missing or failed storage returns zero. */
export async function incrementViewCount(slug: string) {
  if (!validSlug(slug) || !hasSupabaseAdminConfig()) return 0;
  try {
    const supabase = await createSupabaseAdminClient();
    const { data: article, error: readError } = await supabase
      .from("article_views").select("view_count").eq("slug", slug).maybeSingle();
    if (readError) throw readError;
    const nextCount = (article?.view_count ?? 0) + 1;
    const { error } = article
      ? await supabase.from("article_views").update({ view_count: nextCount, last_viewed_at: new Date().toISOString() }).eq("slug", slug)
      : await supabase.from("article_views").insert({ slug, view_count: nextCount });
    if (error) throw error;
    return nextCount;
  } catch {
    return 0;
  }
}

/** Fetch counts for the supported reaction types on a known article. */
export async function getArticleReactions(slug: string) {
  if (!validSlug(slug) || !hasSupabaseAdminConfig()) return {};
  try {
    const supabase = await createSupabaseAdminClient();
    const { data, error } = await supabase.from("article_reactions")
      .select("reaction_type, count").eq("article_slug", slug);
    if (error) throw error;
    const reactionCounts: Record<string, number> = Object.fromEntries(VALID_REACTIONS.map((type) => [type, 0]));
    data?.forEach((row) => {
      if (isReactionType(row.reaction_type)) reactionCounts[row.reaction_type] = row.count;
    });
    return reactionCounts;
  } catch {
    return {};
  }
}

/** Read the validated reaction types stored in this visitor's article cookie. */
export async function getUserReactions(slug: string) {
  if (!validSlug(slug)) return [];
  const cookieStore = await cookies();
  return readReactionCookie(cookieStore.get(`article_reactions_${slug}`)?.value);
}

/** Persist a reaction before updating the visitor cookie and refreshing the article. */
export async function toggleReaction(slug: string, reactionType: ReactionType) {
  if (!validSlug(slug) || !isReactionType(reactionType)) {
    return { success: false, message: "Invalid reaction" };
  }
  if (!hasSupabaseAdminConfig()) return { success: false, message: "Reactions are not configured." };

  try {
    const supabase = await createSupabaseAdminClient();
    const cookieStore = await cookies();
    const cookieKey = `article_reactions_${slug}`;
    const currentReactions = readReactionCookie(cookieStore.get(cookieKey)?.value);
    const hasReacted = currentReactions.includes(reactionType);
    const userReactions = hasReacted
      ? currentReactions.filter((type) => type !== reactionType)
      : [...currentReactions, reactionType];

    const { data: reaction, error: readError } = await supabase.from("article_reactions")
      .select("count").eq("article_slug", slug).eq("reaction_type", reactionType).maybeSingle();
    if (readError) throw readError;

    if (hasReacted && reaction) {
      const { error } = reaction.count > 1
        ? await supabase.from("article_reactions").update({ count: reaction.count - 1, updated_at: new Date().toISOString() }).eq("article_slug", slug).eq("reaction_type", reactionType)
        : await supabase.from("article_reactions").delete().eq("article_slug", slug).eq("reaction_type", reactionType);
      if (error) throw error;
    } else if (!hasReacted) {
      const { error } = reaction
        ? await supabase.from("article_reactions").update({ count: reaction.count + 1, updated_at: new Date().toISOString() }).eq("article_slug", slug).eq("reaction_type", reactionType)
        : await supabase.from("article_reactions").insert({ article_slug: slug, reaction_type: reactionType, count: 1 });
      if (error) throw error;
    }

    // Do not mark a failed database write as successful in the browser cookie.
    if (!cookieStore.get("visitor_id")?.value) {
      cookieStore.set("visitor_id", uuidv4(), {
        expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        path: "/", httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production",
      });
    }
    cookieStore.set(cookieKey, JSON.stringify(userReactions), {
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      path: "/", httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    });
    revalidatePath(`/blog/${slug}`);
    return {
      success: true,
      added: !hasReacted,
      removed: hasReacted,
      userReactions,
      count: hasReacted ? Math.max((reaction?.count ?? 0) - 1, 0) : (reaction?.count ?? 0) + 1,
    };
  } catch {
    return { success: false, message: "Error processing reaction" };
  }
}

/** Add a validated email to the optional newsletter provider. */
export async function createContact(email: string, honeypot?: string): Promise<CreateContactResponse> {
  if (typeof honeypot !== "undefined" && (typeof honeypot !== "string" || honeypot.length > 0)) {
    return { success: true };
  }
  const normalizedEmail = normalizeNewsletterEmail(email);
  if (!normalizedEmail) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (!process.env.LOOPS_API_KEY) return { success: false, error: "Newsletter signup is not configured." };
  try {
    const response = await fetch("https://app.loops.so/api/v1/contacts/create", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.LOOPS_API_KEY}` },
      body: JSON.stringify({ email: normalizedEmail, userGroup: "Blogfolio" }),
    });
    if (!response.ok) throw new Error("Newsletter request failed");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to create contact" };
  }
}

/** Fetch currently playing music; optional integration failures do not break the page. */
export async function getCurrentlyPlaying(): Promise<CurrentlyPlaying | null> {
  if (!process.env.SPOTIFY_CLIENT_ID || !process.env.SPOTIFY_CLIENT_SECRET || !process.env.SPOTIFY_REFRESH_TOKEN) return null;
  try {
    return (await getSpotifyCurrentlyPlaying()) || null;
  } catch {
    return null;
  }
}
