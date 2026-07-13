/** @type {import('next').NextConfig} */

// 상품 이미지 S3 호스트는 환경변수로 지정 (예: streampocket-reviews.s3.ap-northeast-2.amazonaws.com).
// 미설정 시 상품 이미지가 next/image로 표시되지 않을 수 있다.
const productImageHostname = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_HOSTNAME;

const nextConfig = {
  images: {
    remotePatterns: [
      ...(productImageHostname
        ? [
            {
              protocol: 'https',
              hostname: productImageHostname,
              pathname: '/**',
            },
          ]
        : []),
    ],
  },
};

export default nextConfig;
