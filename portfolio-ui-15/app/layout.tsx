import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navigation from "@/components/home/navigation";
import Footer from "@/components/footer/Footer";
import React from "react";
import { siteUrl } from "@/lib/site-url";

/** Google font (Outfit) loaded via next/font; CSS variable --font-outfit used in Tailwind */
const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

/** Central config for site title, URL, OG image; used by metadata and SEO */
const siteConfig = {
  title: "John Doe's Portfolio",
  defaultTitle: "John Doe - Fullstack Developer",
  description:
    "John Doe's portfolio — fullstack developer specializing in performant web applications with TypeScript, Next.js and NestJS. Demo showcase by Arnob Mahmud.",
  author: "John Doe",
  /** Project author / maintainer (SEO). Contact: contact@arnobmahmud.com */
  projectAuthor: {
    name: "Arnob Mahmud",
    url: "https://www.arnobmahmud.com",
  },
  url: siteUrl,
  ogImage: "/og-image.png",
};

/** Root metadata: SEO, Open Graph, Twitter cards, icons, robots. Affects all pages unless overridden. */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | John Doe's Portfolio`,
  },
  description: siteConfig.description,
  authors: [
    { name: siteConfig.author, url: siteConfig.url },
    { name: siteConfig.projectAuthor.name, url: siteConfig.projectAuthor.url },
  ],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  applicationName: "John Doe's Portfolio",
  keywords: [
    // --- English Keywords ---
    // Roles & Titles
    "Full-Stack Developer",
    "Software Engineer",
    "Web Developer",
    "Backend Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Expert",
    "Freelance Developer",
    "Software Architect",
    "DevOps Engineer",
    "UI/UX Engineer",
    "Creative Developer",

    // Technologies - Core
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Express",
    "HTML5",
    "CSS3",

    // Technologies - Styles & UI
    "Tailwind CSS",
    "Framer Motion",
    "Three.js",
    "React Three Fiber",
    "Shadcn UI",
    "Radix UI",
    "GSAP",

    // Technologies - Backend & Data
    "PostgreSQL",
    "MongoDB",
    "Prisma",
    "TypeORM",
    "GraphQL",
    "REST API",
    "Docker",
    "Kubernetes",
    "AWS",
    "Vercel",

    // Concepts & Skills
    "Web Development",
    "App Development",
    "SaaS Development",
    "API Design",
    "Database Architecture",
    "Performance Optimization",
    "SEO Optimization",
    "Responsive Design",
    "Accessible Web Design",
    "Clean Code",
    "Agile Methodology",
    "CI/CD",
    "Git",
    "Testing",
    "Cybersecurity",

    // Locations & Attributes
    "Freelance",
    "Remote",
    "Available for hire",
    "Open Source Contributor",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "fr_FR",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: "John Doe's Portfolio",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "John Doe - Fullstack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@JohnDoe", // Placeholder, update if known
    site: "@JohnDoe",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  verification: {
    google: "your-google-verification-code", // Replace with your Google verification code
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "fr-FR": "/fr",
    },
  },
  category: "technology",
};

/** Viewport theme color for browser UI (e.g. mobile address bar) in light/dark mode */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

/** Root layout: wraps every page with font, providers, nav, main content area, and footer */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${outfit.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {/* Reveal server-rendered motion content if scripts cannot run. */}
        <noscript><style>{'[style*="opacity:0"], [style*="opacity: 0"] { opacity: 1 !important; transform: none !important; filter: none !important; }'}</style></noscript>
        <Providers>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
