/** @type {import('next').NextConfig} */
const internalApiBaseUrl =
    process.env.INTERNAL_API_BASE_URL || "http://localhost:4000";

const nextConfig = {
    output: "standalone",
    async rewrites() {
        return [
            {
                source: "/api/:path*",
                destination: `${internalApiBaseUrl}/api/:path*`,
            },
        ];
    },
};

export default nextConfig;