/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export to out/, deployed to Firebase Hosting (cache headers live in firebase.json).
  output: 'export',
  reactStrictMode: true,
  reactCompiler: true,
  // A stray pnpm-lock.yaml in the home directory would otherwise be detected as the root.
  turbopack: {
    root: __dirname,
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
};

module.exports = nextConfig;
