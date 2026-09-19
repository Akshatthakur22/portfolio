import { getCollection } from 'astro:content';

export async function GET() {
  const projects = await getCollection('projects');
  const writing = await getCollection('writing');

  const pages = [
    { url: '', priority: '1.0', changefreq: 'weekly' },
    { url: 'build', priority: '0.9', changefreq: 'weekly' },
    { url: 'writing', priority: '0.9', changefreq: 'monthly' },
    { url: 'listening', priority: '0.5', changefreq: 'monthly' },
    { url: 'pictures', priority: '0.6', changefreq: 'monthly' },
    { url: 'life', priority: '0.5', changefreq: 'monthly' },
  ];

  const projectUrls = projects
    .sort((a, b) => b.data.order - a.data.order)
    .map((project) => ({
      url: `build/${project.id}`,
      priority: '0.8',
      changefreq: 'monthly',
    }));

  const writingUrls = writing
    .sort((a, b) => (a.data.order ?? 1) - (b.data.order ?? 1))
    .map((post) => ({
      url: `writing/${post.id}`,
      priority: '0.7',
      changefreq: 'yearly',
    }));

  const allUrls = [...pages, ...projectUrls, ...writingUrls];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    ({ url, priority, changefreq }) => `  <url>
    <loc>https://akshatt.in${url ? '/' + url : ''}</loc>
    <priority>${priority}</priority>
    <changefreq>${changefreq}</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
