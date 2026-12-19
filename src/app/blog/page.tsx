import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { formatPostDate, getAllCategories, getAllPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog & Insights | Drushika Real Estate',
  description:
    'Guides for buying residential plots in Indore’s Super Corridor: RERA checks, registration, stamp duty, metro, plot rates, and Drushika project details.',
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allPosts = getAllPosts();
  const categories = getAllCategories();
  const activeCategory = category?.trim() || '';
  const filteredPosts = activeCategory
    ? allPosts.filter((p) =>
        p.categories.some((c) => c.toLowerCase() === activeCategory.toLowerCase())
      )
    : allPosts;

  return (
    <>
      <Navbar initialVisible />
      <main className="inner-page blog-page">
        <div className="inner-head">
          <small className="lab">DRUSHIKA JOURNAL · {filteredPosts.length} ARTICLES</small>
          <h1>
            Guides &amp; <em>Insights.</em>
          </h1>
          <p className="inner-lead">
            Practical guides for buying residential plots in Indore’s Super Corridor: MP RERA
            verification, registry, stamp duty, metro connectivity, and project deep-dives.
          </p>
          <div className="chips">
            <Link className={!activeCategory ? 'active' : ''} href="/blog">
              All ({allPosts.length})
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                className={activeCategory.toLowerCase() === cat.toLowerCase() ? 'active' : ''}
                href={`/blog?category=${encodeURIComponent(cat)}`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        <div className="blog-grid-all">
          {filteredPosts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <Link className="blog-card-img" href={`/blog/${post.slug}`}>
                {post.featuredImage ? (
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="blog-card-fb">{post.categories[0] || 'Article'}</span>
                )}
              </Link>
              <div className="blog-card-body">
                <small>
                  {post.categories[0] || 'INSIGHTS'} · {formatPostDate(post.date)}
                </small>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
                <Link className="ul" href={`/blog/${post.slug}`}>
                  Read article ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
