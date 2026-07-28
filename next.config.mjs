/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages 는 정적 파일만 서빙하므로 static export 로 빌드한다.
  output: 'export',
  // user site(hyeonZIP.github.io)라 basePath/assetPrefix 는 필요 없다.
  trailingSlash: true,
  images: {
    // next/image 최적화 서버가 없으므로 비활성화
    unoptimized: true,
  },
};

export default nextConfig;
