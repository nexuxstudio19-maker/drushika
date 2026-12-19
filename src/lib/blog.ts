import rawPosts from '@/data/blog-posts.json';

interface RawBlogPost {
  id: number;
  slug: string;
  title: string;
  sourceUrl: string;
  date: string;
  modified: string;
  author: string;
  categories: Array<{ name: string; slug: string }>;
  featuredImage: string | null;
  excerpt: string;
  wordCount: number;
  content: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  sourceUrl: string;
  date: string;
  modified: string;
  author: string;
  categories: string[];
  featuredImage: string | null;
  excerpt: string;
  wordCount: number;
  content: string;
}

const posts: BlogPost[] = (rawPosts as RawBlogPost[])
  .map((p) => ({
    ...p,
    categories: (p.categories || []).map((c) => c.name),
  }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllCategories(): string[] {
  const set = new Set<string>();
  posts.forEach((p) => p.categories.forEach((c) => set.add(c)));
  return [...set];
}

export function formatPostDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d
    .toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    .toUpperCase();
}
