/**
 * Breadcrumb Utility
 * 
 * Generates breadcrumb navigation and schema.org BreadcrumbList markup
 * for improved SEO and navigation clarity.
 */

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Generate breadcrumbs based on current URL path
 * 
 * Usage:
 * const breadcrumbs = generateBreadcrumbs(Astro.url.pathname);
 * // Returns: [{ name: 'Home', url: '/' }, { name: 'Projects', url: '/build' }, ...]
 */
export function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Home', url: '/' }
  ];

  // Remove trailing slash
  const path = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  
  if (path === '' || path === '/') {
    return breadcrumbs;
  }

  const segments = path.split('/').filter(Boolean);

  segments.forEach((segment, index) => {
    const url = '/' + segments.slice(0, index + 1).join('/');
    
    // Human-readable names for segments
    const names: Record<string, string> = {
      'build': 'Work',
      'about': 'About',
      'writing': 'Writing & Research',
      'listening': 'Music',
      'pictures': 'Photos',
      'life': 'Life',
      'reading': 'Reading',
      'work': 'Work',
    };

    const name = names[segment] || capitalize(segment);
    breadcrumbs.push({ name, url });
  });

  return breadcrumbs;
}

/**
 * Generate breadcrumbs for dynamic routes with custom names
 * 
 * Usage for /build/safe-exam:
 * const breadcrumbs = generateDynamicBreadcrumbs('/build', 'SafeExam', 'safe-exam');
 * // Returns: [{ name: 'Home', ... }, { name: 'Projects', ... }, { name: 'SafeExam', ... }]
 */
export function generateDynamicBreadcrumbs(parentPath: string, itemName: string, itemId: string): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Home', url: '/' }
  ];

  const names: Record<string, string> = {
    'build': 'Work',
      'about': 'About',
    'writing': 'Writing & Research',
    'work': 'Work',
  };

  const parentSegment = parentPath.replace(/^\/|\/$/g, '');
  const parentName = names[parentSegment] || capitalize(parentSegment);
  
  breadcrumbs.push({ name: parentName, url: parentPath });
  breadcrumbs.push({ name: itemName, url: `${parentPath}/${encodeURIComponent(itemId)}` });

  return breadcrumbs;
}

/**
 * Capitalize first letter of a string
 */
function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Generate schema.org BreadcrumbList JSON-LD
 * 
 * This is used by search engines to display breadcrumb navigation in results
 */
export function generateBreadcrumbSchema(breadcrumbs: BreadcrumbItem[], siteUrl = 'https://akshatt.in') {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteUrl}${item.url}`,
    })),
  };
}
