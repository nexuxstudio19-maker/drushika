import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/site';
import { getAllPosts } from '@/lib/blog';

const BASE = 'https://www.drushikarealestate.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/projects`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/coming-soon`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.9 },
    ...PROJECTS.map((p) => ({
      url: `${BASE}${p.href}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...posts.map((post) => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: post.modified || post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
