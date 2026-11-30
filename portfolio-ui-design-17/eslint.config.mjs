import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextVitals,
  { ignores: [".next/**", ".velite/**", "node_modules/**", "public/**", "out/**"] },
  {
    // New React Compiler diagnostics are tracked as warnings for existing components.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/use-memo": "warn",
    },
  },
  {
    files: [
    "app/about/page.tsx",
    "app/api/og/route.tsx",
    "app/changelog/page.tsx",
    "app/components/AboutMeBento.tsx",
    "app/components/AnimatedMobilePhotos.tsx",
    "app/components/CommunityWallCard.tsx",
    "app/components/ConnectionsBento.tsx",
    "app/components/CurrentlyReadingBento.tsx",
    "app/components/FeaturedBlogCard.tsx",
    "app/components/Footer.tsx",
    "app/components/LinkPreview/LinkPreviewImage.tsx",
    "app/components/LinkPreview/LinkPreviewPopover.tsx",
    "app/components/Navbar.tsx",
    "app/components/ScrapbookBento.tsx",
    "app/components/SpeakingBento.tsx",
    "app/components/ToolboxBento.tsx",
    "app/components/mdx-content.tsx",
    "app/components/mdx.tsx",
    "app/connections/page.tsx",
    "app/projects/page.tsx",
    "app/speaking/page.tsx",
    "app/toolbox/page.tsx"
],
    rules: { "@next/next/no-img-element": "off" },
  },
];

export default config;
