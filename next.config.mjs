/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["hybrid-overture-blurred.ngrok-free.dev"],
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;