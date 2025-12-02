import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack에서 redis 패키지의 잘못된 소스맵 처리를 회피하기 위해 서버 번들에서 제외
  serverExternalPackages: [
    'redis',
    '@redis/client',
    '@redis/bloom',
    '@redis/json',
    '@redis/search',
    '@redis/time-series'
  ]
};

export default nextConfig;
