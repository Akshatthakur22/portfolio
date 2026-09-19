import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";

/**
 * Markdown links come out as plain anchors, but every external link elsewhere
 * on the site opens in a new tab and says so. This gives markdown links the
 * same treatment.
 *
 * The visible ↗ is left to CSS (`.note a[target="_blank"]::after`); only the
 * screen-reader half is added here, because it is real text and CSS `content`
 * is not a dependable place to put any.
 */
const externalLinks = {
  name: "external-links",
  element: {
    filter: ["a"],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href !== "string" || !/^https?:\/\//.test(href)) return;

      ctx.setProperty(node, "target", "_blank");
      ctx.setProperty(node, "rel", "noreferrer");

      // Heading ids are slugged from the heading's text, and this span is text.
      // Injected inside a linked heading it produced ids like
      // "scratch-blogs-opens-in-a-new-tab". The ↗ still marks the link, and the
      // target is still set; only the spoken hint is skipped here.
      const parent = ctx.parent(node);
      if (parent && /^h[1-6]$/.test(parent.tagName ?? "")) return;

      ctx.appendChild(node, {
        type: "element",
        tagName: "span",
        properties: { className: ["sr-only"] },
        children: [{ type: "text", value: " (opens in a new tab)" }],
      });
    },
  },
};

export default defineConfig({
  // === SEO & SITE CONFIGURATION ===
  site: "https://akshatt.in",
  trailingSlash: "ignore",
  compressHTML: true,

  // === PREFETCH & PERFORMANCE ===
  prefetch: {
    prefetchAll: true,
  },

  // === REDIRECTS ===
  redirects: {
    "/reading": "/writing",
    "/work": "/build",
  },

  // === BUILD & OUTPUT ===
  output: "static",
  build: {
    // Optimize for production builds
    format: "directory",
    inlineStylesheets: "auto",
  },

  // === VITE CONFIG FOR OPTIMIZATION ===
  vite: {
    build: {
      // Use default minifier (esbuild) instead of terser
      minify: "esbuild",
      // CSS optimization
      cssCodeSplit: true,
      // Source maps disabled in production for better performance
      sourcemap: false,
    },
    // Image optimization configuration
    ssr: {
      external: ["sharp"],
    },
  },

  // === MARKDOWN CONFIGURATION ===
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
    // Syntax highlighting configuration
    syntaxHighlight: "shiki",
    shikiConfig: {
      theme: "github-dark",
      wrap: true,
    },
    // Optimize markdown rendering
    remarkPlugins: [],
    rehypePlugins: [],
  },

  // === INTEGRATIONS & PERFORMANCE ===
  integrations: [
    // Note: Add integrations here as needed (image optimization, etc.)
  ],

});
