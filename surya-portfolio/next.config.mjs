/**
 * Static export so the site can be dropped straight onto GitHub Pages.
 *
 * Deploying to  https://<user>.github.io/<repo>/  ?  set NEXT_PUBLIC_BASE_PATH=/<repo>
 * Deploying to  https://<user>.github.io/        ?  leave it unset.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
