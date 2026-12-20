/**
 * Performance Optimization Utilities
 * 
 * Tools for optimizing images, fonts, and resources for Core Web Vitals and SEO.
 * Includes lazy loading, preload strategies, and technical performance enhancements.
 */

/**
 * Image optimization configuration
 * 
 * Usage in Astro components:
 * ```astro
 * import { getImageOptimization } from '../lib/performance';
 * const imgOptimization = getImageOptimization('large-hero');
 * ```
 */
export interface ImageOptimization {
  loading: 'lazy' | 'eager';
  decoding: 'async' | 'sync';
  fetchPriority: 'high' | 'low' | 'auto';
}

export function getImageOptimization(context: 'hero' | 'content' | 'gallery' | 'thumbnail'): ImageOptimization {
  const configs: Record<string, ImageOptimization> = {
    hero: {
      loading: 'eager',
      decoding: 'sync',
      fetchPriority: 'high',
    },
    content: {
      loading: 'lazy',
      decoding: 'async',
      fetchPriority: 'low',
    },
    gallery: {
      loading: 'lazy',
      decoding: 'async',
      fetchPriority: 'low',
    },
    thumbnail: {
      loading: 'lazy',
      decoding: 'async',
      fetchPriority: 'low',
    },
  };

  return configs[context] || configs.content;
}

/**
 * Preload critical resources
 * Used in BaseLayout or document head
 */
export function getPreloadLinks(): Array<{
  rel: 'preload' | 'prefetch' | 'preconnect';
  href: string;
  as?: string;
  type?: string;
  crossorigin?: boolean;
}> {
  return [
    // Preload fonts
    {
      rel: 'preload',
      href: '/fonts/JetBrainsMono[wght].ttf',
      as: 'font',
      type: 'font/ttf',
      crossorigin: true,
    },
    {
      rel: 'preload',
      href: '/fonts/JetBrainsMono-Italic[wght].ttf',
      as: 'font',
      type: 'font/ttf',
      crossorigin: true,
    },
    // Preconnect to external domains
    {
      rel: 'preconnect',
      href: 'https://open.spotify.com',
    },
    {
      rel: 'preconnect',
      href: 'https://github.com',
    },
    {
      rel: 'preconnect',
      href: 'https://x.com',
    },
    // Prefetch for external links
    {
      rel: 'prefetch',
      href: 'https://www.linkedin.com',
    },
  ];
}

/**
 * Core Web Vitals optimization tips
 * Reference for manual optimization
 */
export const coreWebVitalsGuide = {
  LCP: {
    name: 'Largest Contentful Paint',
    target: '2.5s',
    tips: [
      'Images should be preloaded and optimized',
      'Critical CSS should be inlined',
      'JavaScript that blocks rendering should be deferred',
      'Hero images should load eagerly with high fetch priority',
    ],
  },
  FID: {
    name: 'First Input Delay',
    target: '100ms',
    tips: [
      'Avoid long JavaScript execution tasks',
      'Break up long tasks into smaller chunks',
      'Use web workers for heavy computations',
      'Optimize event handlers for quick response',
    ],
  },
  CLS: {
    name: 'Cumulative Layout Shift',
    target: '0.1',
    tips: [
      'Images should have explicit dimensions (width/height)',
      'Avoid inserting content above existing content',
      'Use CSS transforms for animations',
      'Set font-display: swap for web fonts',
    ],
  },
};

/**
 * Responsive image sizes for different viewports
 * Use with `srcset` in image tags
 */
export const responsiveImageSizes = {
  hero: {
    srcset: [
      { width: 320, descriptor: '320w' },
      { width: 640, descriptor: '640w' },
      { width: 1024, descriptor: '1024w' },
      { width: 1536, descriptor: '1536w' },
    ],
    sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1024px',
  },
  content: {
    srcset: [
      { width: 320, descriptor: '320w' },
      { width: 640, descriptor: '640w' },
      { width: 1024, descriptor: '1024w' },
    ],
    sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 800px',
  },
  thumbnail: {
    srcset: [
      { width: 160, descriptor: '160w' },
      { width: 320, descriptor: '320w' },
      { width: 480, descriptor: '480w' },
    ],
    sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px',
  },
};

/**
 * Font loading strategy
 * Optimize font delivery for better LCP and CLS
 */
export const fontOptimization = {
  display: 'swap', // Show fallback font while custom font loads
  preload: true, // Preload critical fonts
  strategy: 'preload' as const, // Preload vs async
};

/**
 * Script loading optimization
 * Defer non-critical scripts
 */
export const scriptOptimization = {
  criticalScripts: [
    // Scripts needed for initial render
    'theme-toggle', // If needed immediately
  ],
  deferredScripts: [
    // Scripts that can load after page is interactive
    'analytics',
    'external-embeds',
  ],
  asyncScripts: [
    // Independent scripts
    'social-widgets',
    'third-party-tracking',
  ],
};

/**
 * CSS optimization strategy
 */
export const cssOptimization = {
  // Inline critical CSS for above-the-fold content
  inlineCritical: true,
  // Defer non-critical CSS
  deferNonCritical: true,
  // Enable CSS code splitting
  codeSplit: true,
  // Minimize and compress
  minify: true,
};

/**
 * Generate SEO-friendly canonical URL
 */
export function getCanonicalUrl(path: string, baseUrl: string = 'https://akshatt.in'): string {
  // Remove trailing slashes except for root
  const cleanPath = path === '/' ? '/' : path.replace(/\/$/, '');
  return new URL(cleanPath, baseUrl).href;
}

/**
 * Generate breadcrumb schema for navigation
 */
export function generateBreadcrumbs(
  pathname: string,
  baseUrl: string = 'https://akshatt.in'
): Array<{ name: string; url: string }> {
  const parts = pathname.split('/').filter(Boolean);
  const breadcrumbs: Array<{ name: string; url: string }> = [
    { name: 'Home', url: '/' },
  ];

  let path = '';
  for (const part of parts) {
    path += `/${part}`;
    const name = part.charAt(0).toUpperCase() + part.slice(1);
    breadcrumbs.push({
      name,
      url: path,
    });
  }

  return breadcrumbs;
}

/**
 * Optimize image with proper formats and sizes
 * Returns srcset string for use in img tags
 */
export function generateSrcSet(
  basename: string,
  formats: Array<'jpg' | 'webp'> = ['jpg', 'webp'],
  sizes: number[] = [320, 640, 1024, 1536]
): string {
  return sizes
    .flatMap((size) =>
      formats.map((format) => `/images/${basename}-${size}.${format} ${size}w`)
    )
    .join(', ');
}

/**
 * Calculate image aspect ratio for responsive sizing
 */
export function calculateAspectRatio(width: number, height: number): number {
  return (height / width) * 100;
}

/**
 * AEO: Generate FAQ schema for featured snippets
 */
export interface FAQItem {
  question: string;
  answer: string;
}

export function generateFAQSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * GEO: Generate LocalBusiness schema for geographic signals
 */
export function generateLocalBusinessSchema(overrides: Record<string, any> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Akshat Thakur',
    description: 'Software Developer and Full-Stack Engineer',
    url: 'https://akshatt.in',
    email: 'thakurakshat013@gmail.com',
    telephone: '+91-9755533614',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Indore',
      addressRegion: 'MP',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '22.7196',
      longitude: '75.8577',
    },
    ...overrides,
  };
}

/**
 * Performance metrics tracking helper
 * Use with Web Vitals library or custom monitoring
 */
export interface PerformanceMetrics {
  LCP?: number; // Largest Contentful Paint
  FID?: number; // First Input Delay
  CLS?: number; // Cumulative Layout Shift
  TTFB?: number; // Time to First Byte
  FCP?: number; // First Contentful Paint
  DOMContentLoaded?: number;
  Load?: number;
}

export function getPerformanceMetrics(): PerformanceMetrics {
  if (typeof window === 'undefined') return {};

  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  const paint = performance.getEntriesByType('paint');

  return {
    TTFB: navigation?.responseStart - navigation?.fetchStart,
    FCP: paint.find((p) => p.name === 'first-contentful-paint')?.startTime,
    DOMContentLoaded: navigation?.domContentLoadedEventEnd - navigation?.fetchStart,
    Load: navigation?.loadEventEnd - navigation?.fetchStart,
  };
}
