import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The sample product images are SVGs. Remove these two lines once you use photos.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
