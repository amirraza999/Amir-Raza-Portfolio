import type { NextConfig } from "next";
import { execSync } from "node:child_process";

// Commit used for jsDelivr image URLs (see app/asset.ts). Falls back to "main" if git is unavailable.
function commitRef() {
  const fromEnv = process.env.NEXT_PUBLIC_ASSET_REF || process.env.GIT_COMMIT || process.env.COMMIT_SHA;
  if (fromEnv) return fromEnv;
  try { return execSync("git rev-parse HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { return "main"; }
}

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_ASSET_REF: commitRef() },
  // One canonical host: send www.amirraza.me to amirraza.me (301) so search engines see a single site.
  async redirects() {
    // Old static-site URLs that Search Console still crawls, sent to their current pages.
    const moved = [
      ["/index.html", "/"],
      ["/portfolio.html", "/portfolio"],
      ["/daraz-management.html", "/daraz-management"],
      ["/case-study-scenterio.html", "/case-studies"],
      ["/case-study-scenterio", "/case-studies"],
      ["/case-study-:slug.html", "/case-studies/:slug"],
      ["/case-study-:slug", "/case-studies/:slug"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
    // Case studies renamed to anonymous slugs at the client's request.
    const anonymised = [
      ["infinitemart", "multi-category-cod-store"],
      ["uniqo", "general-ecommerce-pkr-usd"],
      ["pikzy", "general-ecommerce-product-testing"],
      ["autocrafte", "automotive-accessories-store"],
      ["broscenz", "footwear-store"],
    ].map(([from, to]) => ({ source: `/case-studies/${from}`, destination: `/case-studies/${to}`, permanent: true }));
    return [
      ...moved,
      ...anonymised,
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.amirraza.me" }],
        destination: "https://amirraza.me/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
