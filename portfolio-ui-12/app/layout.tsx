import type { Metadata } from "next";
import "./globals.css";
import Navbar from "app/components/Navbar";
import { siteMetadata } from "app/data/siteMetadata";
import { Footer } from "./components/Footer";
import { BgGradient } from "./components/BgGradient";
import { cx } from "./lib/utils";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import Script from "next/script";
import { ViewportMotion } from "./components/ViewportMotion";

/**
 * Root layout: wraps every page. Defines global metadata (SEO, OG, Twitter),
 * fonts (Geist), and the main shell (Navbar, content area with decorative
 * side stripes, Footer). Third-party scripts load after interactive.
 */
export const metadata: Metadata = {
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  metadataBase: new URL(siteMetadata.siteUrl),
  authors: [
    {
      name: siteMetadata.authorName,
      url: siteMetadata.authorUrl,
    },
  ],
  creator: siteMetadata.authorName,
  publisher: siteMetadata.authorName,
  keywords: [
    "portfolio",
    "John Doe",
    "front-end engineer",
    "blog",
    "developer",
    "Next.js",
    "Tailwind CSS",
    "speaker",
  ],
  openGraph: {
    type: "website",
    locale: siteMetadata.locale,
    url: siteMetadata.siteUrl,
    title: siteMetadata.title,
    description: siteMetadata.description,
    siteName: siteMetadata.title,
    images: [
      {
        url: "/braydon_coyer_blogfolio_og.jpg",
        width: 1200,
        height: 630,
        alt: siteMetadata.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: ["/braydon_coyer_blogfolio_og.jpg"],
  },
  icons: {
    icon: "/bcoyerlogo_dark.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const vemetricToken = process.env.NEXT_PUBLIC_VEMETRIC_TOKEN;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`bg-bg-primary ${GeistMono.variable} ${GeistSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col font-sans md:max-w-7xl lg:mx-auto lg:flex-row"
      >
        <main
          className={cx(
            "site-shell relative flex flex-1 flex-col overflow-x-hidden border-x border-border-primary/50",
          )}
        >
          <ViewportMotion />
          <Navbar />
          <div className="grid flex-1 grid-cols-1 lg:grid-cols-[32px_1fr_32px]">
            <div aria-hidden="true" className="hidden w-full border-r border-border-primary opacity-40 [background-image:linear-gradient(45deg,theme(colors.border-primary)_12.50%,transparent_12.50%,transparent_50%,theme(colors.border-primary)_50%,theme(colors.border-primary)_62.50%,transparent_62.50%,transparent_100%)] [background-size:5px_5px] lg:block"></div>
            <div className="relative col-span-1 min-w-0 px-3 sm:px-5 lg:px-6">
              <BgGradient />
              {children}
            </div>
            <div aria-hidden="true" className="hidden w-full border-l border-border-primary opacity-40 [background-image:linear-gradient(45deg,theme(colors.border-primary)_12.50%,transparent_12.50%,transparent_50%,theme(colors.border-primary)_50%,theme(colors.border-primary)_62.50%,transparent_62.50%,transparent_100%)] [background-size:5px_5px] lg:block"></div>
          </div>
          <Footer />
        </main>
      </body>

      {vemetricToken && <Script id="vemetric-loader" strategy="afterInteractive">
        {`
          window.vmtrcq = window.vmtrcq || [];
          window.vmtrc = window.vmtrc || ((...args) => window.vmtrcq.push(args));
        `}
      </Script>}

      {vemetricToken && <Script
        src="https://cdn.vemetric.com/main.js"
        data-token={vemetricToken}
        strategy="afterInteractive"
      />}
    </html>
  );
}
