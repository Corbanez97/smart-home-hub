import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/termux/:path*',
        destination: `${process.env.NEXT_PUBLIC_DASHBOARD_API_URL || 'http://100.118.143.1:8501'}/:path*`,
      },
      {
        source: '/api/wol/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://100.118.143.1:8502'}/:path*`,
      },
    ];
  },
};

export default nextConfig;
