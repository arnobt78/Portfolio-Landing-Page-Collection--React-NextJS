import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Middleware runs on every request (except static assets per matcher).
 * 1) Returns 410 Gone for old/invalid URLs so search engines drop them.
 * 2) When Supabase env is set, creates a Supabase client with cookie-based
 *    session and calls getUser() to refresh auth state before the request continues.
 */
// URLs that should return 410 Gone (crawler errors, never existed)
const GONE_URLS = [
  "/blog/themeContext",
  "/blog/README.template.md",
  "/blog/greeting",
  "/blog/m",
  "/blog/hello-world!",
];

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Return 410 Gone for URLs that never existed (tells Google to stop crawling)
  if (GONE_URLS.includes(pathname)) {
    return new NextResponse("Gone", { status: 410 });
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Skip Supabase when env is missing (e.g. demo deploy without configuring env)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON;
  if (!supabaseUrl || !supabaseAnon) {
    return response;
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnon,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          const previousCookies = response.cookies.getAll();
          const previousHeaders = ["cache-control", "expires", "pragma"].map((name) => [name, response.headers.get(name)] as const);
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          previousCookies.forEach((cookie) => response.cookies.set(cookie));
          previousHeaders.forEach(([name, value]) => { if (value) response.headers.set(name, value); });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
        },
      },
    },
  );

  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - the public OG renderer, previews, and static media files
     */
    "/((?!_next/static|_next/image|favicon.ico|api/og(?:/|$)|previews/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp3|mp4|webm|woff|woff2|ttf)$).*)",
  ],
};
