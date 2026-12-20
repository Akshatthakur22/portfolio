import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { resume } from "../data/resume";
import { site } from "../data/site";

const escapeXml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");

export const GET: APIRoute = async () => {
  const [projects, writing] = await Promise.all([
    getCollection("projects"),
    getCollection("writing"),
  ]);

  const paths = [
    "/",
    "/build",
    "/about",
    ...(resume.available ? [resume.page] : []),
    "/writing",
    "/listening",
    "/pictures",
    "/life",
    ...projects.map((project) => `/build/${encodeURIComponent(project.id)}`),
    ...writing.map((post) => `/writing/${encodeURIComponent(post.id)}`),
  ];

  const urls = paths
    .map((path) => new URL(path, site.url).href)
    .map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`)
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
