/**
 * Metadata Configuration
 * 
 * Centralized metadata for all pages to ensure consistent SEO, GEO, and AEO signals.
 * Used with SEOHead and StructuredData components.
 */

import { site } from './site';

export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile' | 'book';
  author?: string;
  publishDate?: string;
  updateDate?: string;
}

/**
 * Homepage metadata
 */
export const homeMetadata: PageMetadata = {
  title: `${site.name} — ${site.role}`,
  description: "Akshat Thakur — Full-stack developer & software engineer from Indore. Building MailMyCertificate, SafeExam.in, and 37+ utilities. Research on quantum computing & sustainable energy. GitHub, LinkedIn, X.",
  keywords: [
    'Akshat Thakur',
    'software developer',
    'full-stack engineer',
    'backend systems',
    'Python',
    'JavaScript',
    'TypeScript',
    'Next.js',
    'FastAPI',
    'web development',
    'AI integration',
    'automation',
    'Indore developer',
    'portfolio',
    'projects',
    'quantum computing research',
    'sustainable energy',
    'certificate automation',
    'exam proctoring',
  ],
  image: '/og.jpg',
  imageAlt: `${site.name} - ${site.role}`,
  type: 'profile',
};

/**
 * Build/Portfolio page metadata
 */
export const buildMetadata: PageMetadata = {
  title: 'Build — Projects & Portfolio',
  description:
    'Full-stack systems, backend infrastructure, AI automation pipelines, and hackathon initiatives. Production-grade projects from certificate automation to online proctoring.',
  keywords: [
    'portfolio projects',
    'full-stack development',
    'backend systems',
    'automation pipelines',
    'AI integration',
    'certificate automation',
    'proctoring systems',
    'MailMyCertificate',
    'SafeExam.in',
    'Rzult',
    'focal.ai',
  ],
  image: '/og.jpg',
  imageAlt: 'Akshat Thakur - Portfolio Projects',
  type: 'website',
};

/**
 * Writing/Research page metadata
 */
export const writingMetadata: PageMetadata = {
  title: 'Writing & Research',
  description:
    'Research papers and technical analysis on quantum computing hardware bottlenecks, sustainable energy optimization, and crystalline materials science.',
  keywords: [
    'research papers',
    'technical writing',
    'quantum computing',
    'sustainable energy',
    'crystalline materials',
    'physics',
    'hardware optimization',
    'ICSEE 2024',
    'academic research',
  ],
  image: '/og.jpg',
  imageAlt: 'Akshat Thakur - Research & Writing',
  type: 'website',
};

/**
 * Listening page metadata
 */
export const listeningMetadata: PageMetadata = {
  title: 'Listening — Music Taste',
  description:
    'Spotify playlist showcasing music taste. Indie, electronic, hip-hop, and experimental genres that fuel coding sessions and creative thinking.',
  keywords: [
    'music playlist',
    'Spotify',
    'music taste',
    'indie music',
    'electronic',
    'hip-hop',
  ],
  image: '/og.jpg',
  imageAlt: 'Akshat Thakur - Music Playlist',
  type: 'website',
};

/**
 * Pictures page metadata
 */
export const picturesMetadata: PageMetadata = {
  title: 'Pictures — Community & Events',
  description:
    'Photo gallery from hackathons, technical conferences, and developer communities. Frames from ICSEE 2024, HackWave, and tech events.',
  keywords: [
    'photo gallery',
    'hackathons',
    'conferences',
    'community',
    'events',
    'developer meetups',
    'HackWave',
    'ICSEE',
    'tech events',
  ],
  image: '/og.jpg',
  imageAlt: 'Akshat Thakur - Community Photos',
  type: 'website',
};

/**
 * Life page metadata
 */
export const lifeMetadata: PageMetadata = {
  title: 'Life — Beyond Code',
  description:
    'Personal interests, passions, and perspectives. Building, art, cricket, classic comedies, food culture, and curiosity-driven research.',
  keywords: [
    'personal interests',
    'passions',
    'building',
    'art',
    'cricket',
    'Bollywood',
    'food',
    'Indore cuisine',
    'creator mindset',
  ],
  image: '/og.jpg',
  imageAlt: 'Akshat Thakur - Life & Interests',
  type: 'website',
};

/**
 * Article/Post metadata template
 * Use this for dynamic content pages
 */
export const createArticleMetadata = (
  title: string,
  description: string,
  options: Partial<PageMetadata> = {}
): PageMetadata => ({
  title: `${title} — Research & Writing`,
  description,
  type: 'article',
  keywords: [],
  ...options,
});

/**
 * Project metadata template
 * Use this for individual project pages
 */
export const createProjectMetadata = (
  title: string,
  description: string,
  options: Partial<PageMetadata> = {}
): PageMetadata => ({
  title: `${title} — Portfolio`,
  description,
  type: 'website',
  keywords: [],
  ...options,
});

/**
 * Map of all page routes to their metadata
 */
export const pageMetadataMap: Record<string, PageMetadata> = {
  '/': homeMetadata,
  '/build': buildMetadata,
  '/writing': writingMetadata,
  '/listening': listeningMetadata,
  '/pictures': picturesMetadata,
  '/life': lifeMetadata,
};

/**
 * Get metadata for a route
 */
export function getPageMetadata(route: string): PageMetadata {
  return pageMetadataMap[route] || homeMetadata;
}
