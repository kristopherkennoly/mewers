/** @type {import('next').NextConfig} */
// NEXT_DIST_DIR permite rodar o build sem atropelar o servidor de desenvolvimento.
const nextConfig = { distDir: process.env.NEXT_DIST_DIR || '.next' };
export default nextConfig;
