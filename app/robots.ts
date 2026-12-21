import type { MetadataRoute } from 'next';

// Required for output: 'export'
export const dynamic = 'force-static';

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/' },
  sitemap: 'https://jonrose.dev/sitemap.xml',
});

export default robots;
