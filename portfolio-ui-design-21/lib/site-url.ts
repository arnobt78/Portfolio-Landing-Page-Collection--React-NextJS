// Use one canonical base across metadata, structured data and crawl files.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-ui-21.vercel.app").replace(/\/$/, "");
