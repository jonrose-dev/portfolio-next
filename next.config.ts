import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export to out/, deployed to Firebase Hosting (headers live in firebase.json).
  output: 'export',
  reactStrictMode: true,
  reactCompiler: true,
  turbopack: {
    // A stray pnpm-lock.yaml in the home directory would otherwise be detected as the root.
    root: __dirname,
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
};

export default nextConfig;
