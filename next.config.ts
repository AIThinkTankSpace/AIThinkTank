import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/for/parent", destination: "/for/homemaker", permanent: true }];
  },
};

export default nextConfig;
