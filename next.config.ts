import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The site uses ordinary <img> elements for Supabase Storage media.
  // Do not permit arbitrary remote image hosts if next/image is added later.
  images: { remotePatterns: [] },
};

export default nextConfig;
