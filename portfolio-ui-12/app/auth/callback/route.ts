import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { safeRedirectPath } from "./safe-redirect";

/**
 * OAuth callback: exchanges code for Supabase session and redirects.
 * Query: code (from provider), next (optional redirect path). Requires Supabase env.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeRedirectPath(searchParams.get("next"), origin);
  const authHeaders: Record<string, string> = {};

  if (code && process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON) {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet, headers) {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
            Object.assign(authHeaders, headers);
          },
        },
      },
    );
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL(next, origin), { headers: authHeaders });
    }
  }

  return NextResponse.redirect(new URL("/community-wall?auth=error", origin), { headers: authHeaders });
}
