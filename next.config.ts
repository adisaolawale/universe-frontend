import type { NextConfig } from "next";

const api = process.env.BACKEND_URL;

const nextConfig: NextConfig = {
  experimental: { proxyTimeout: 90_000 }, // time for Render to wake
  async rewrites() {
    return ["/api/:path*", "/email-verified", "/email-changed", "/reset-password"]
      .map((source) => ({ source, destination: `${api}${source}` }));
  },
};

export default nextConfig;




// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // Optional: proxy /api/* to backend so cookies become same-origin in local testing.
//   // Uncomment the rewrite if you want same-origin cookies while developing.
//   async rewrites() {
//     // const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
//     // return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
//     return [];
//   },
// };

// export default nextConfig;
