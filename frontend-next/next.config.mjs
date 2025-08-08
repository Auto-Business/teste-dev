/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['rickandmortyapi.com'],
    // ou, se preferir usar patterns:
    // remotePatterns: [
    //   {
    //     protocol: 'https',
    //     hostname: 'rickandmortyapi.com',
    //     port: '',
    //     pathname: '/api/character/avatar/**',
    //   },
    // ],
  },
};

export default nextConfig;
