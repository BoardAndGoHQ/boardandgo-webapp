import type { NextConfig } from 'next';

// Routes from the old consumer app. They now point to the agent site.
const retired = ['/login', '/register', '/dashboard', '/track', '/search', '/bookings', '/settings', '/careers', '/support', '/status', '/auth', '/notifications'];

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return retired.flatMap((path) => [
      { source: path, destination: '/', permanent: true },
      { source: `${path}/:rest*`, destination: '/', permanent: true },
    ]);
  },
};

export default nextConfig;
