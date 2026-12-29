/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static imports are the only images served through Next's optimizer.
  images: {
    localPatterns: [{ pathname: "/_next/static/media/**", search: "" }],
    qualities: [75],
  },
};

export default nextConfig;
