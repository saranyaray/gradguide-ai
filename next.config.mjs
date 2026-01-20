/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        // Use production backend URL in production, localhost in dev
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:8000';

        return [
            {
                source: '/api/python/:path*',
                destination: `${backendUrl}/:path*`,
            },
        ];
    },
};

export default nextConfig;
