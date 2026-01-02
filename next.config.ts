/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed output: 'export' to enable server-side rendering for dynamic routes
  // This allows dynamic routes like /admin/users/[id] to work with Firebase Hosting
};

export default nextConfig;
