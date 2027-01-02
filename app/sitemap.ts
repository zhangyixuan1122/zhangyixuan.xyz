import type { MetadataRoute } from 'next';

import { canonicalUrl } from '@/app/lib/site';

const updatedPages = new Set([
  '/articles/zhang-yixuan-profile', '/articles/thinkbridge', '/articles/zhicai-xueban',
  '/', '/about', '/timeline', '/projects', '/research', '/competitions', '/awards',
  '/media', '/campus', '/articles', '/contact', '/articles/competition-record', '/articles/ai-resource-manager',
]);

const revised = new Set(['/', '/about', '/timeline', '/projects', '/research', '/competitions', '/awards', '/media', '/campus', '/articles', '/articles/zhang-yixuan-profile', '/articles/zhicai-xueban', '/articles/thinkbridge', '/articles/systems-practice-path', '/contact']);

const restored = new Set(['/articles/ai-aerospace-practice', '/articles/resource-manager-thinking', '/articles/technology-team-practice']);

const pages = [
  '/',
  '/about',
  '/timeline',
  '/projects',
  '/research',
  '/competitions',
  '/awards',
  '/media',
  '/campus',
  '/articles',
  '/articles/zhang-yixuan-profile',
  '/articles/ai-resource-manager',
  '/articles/competition-record',
  '/articles/zhicai-xueban',
  '/articles/thinkbridge',
  '/articles/public-project-records',
  '/articles/ai-aerospace-practice', '/articles/resource-manager-thinking', '/articles/technology-team-practice',
  '/articles/baoding-innovation-record',
  '/articles/aircraft-digital-challenge',
  '/articles/systems-practice-path',
  '/articles/team-records-and-collaboration',
  '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: canonicalUrl(path),
    lastModified: new Date(updatedPages.has(path) ? '2027-01-02' : path === '/articles/public-project-records' || path === '/articles' ? '2026-12-28' : revised.has(path) ? '2026-12-26' : restored.has(path) ? '2026-09-13' : path.startsWith('/articles/') ? '2026-09-11' : '2026-09-09'),
    changeFrequency: path.startsWith('/articles') ? 'monthly' : 'weekly',
    priority: path === '/' ? 1 : ['/about', '/timeline', '/projects', '/research', '/competitions', '/awards'].includes(path) ? 0.9 : 0.7,
  }));
}
