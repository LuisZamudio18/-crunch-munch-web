/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  async headers() {
    // The catalog in the code, read by the agenda's editor (another site), so it starts from it
    return [{ source: '/catalogo-base.json', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }, { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] }];
  },
};

export default nextConfig;
