import type { NextConfig } from "next";
import path from "path";

const securityHeaders = [
  // Only this site itself may show its pages in a frame (clickjacking).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only the domain, never the full address.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Location stays allowed for this site: the Planity widget on /termin contains code that asks for it.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
];

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // The Planity widget on /termin ships relative links like "/de-DE/privacy-policy" that only
  // exist on planity.com; on this domain they 404. The site has no /de-DE routes of its own.
  async redirects() {
    return [
      { source: "/de-DE/:path*", destination: "https://www.planity.com/de-DE/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
