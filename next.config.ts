import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/for", destination: "/", permanent: true },
      { source: "/for/parent", destination: "/for/homemaker", permanent: true },
      // Level 2 is not open yet. Send people back to the free steps.
      { source: "/for/office-and-bank-staff/level-2", destination: "/for/office-and-bank-staff", permanent: false },
    ];
  },
};

export default nextConfig;
