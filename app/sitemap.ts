import type { MetadataRoute } from 'next';

// Required for output: 'export'
export const dynamic = 'force-static';

// No lastModified: a build-time date would stop this from being prerendered
const sitemap = (): MetadataRoute.Sitemap => [{ url: 'https://jonrose.dev', priority: 1 }];

export default sitemap;
