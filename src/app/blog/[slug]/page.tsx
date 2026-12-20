import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { formatPostDate, getAllPosts, getPostBySlug } from '@/lib/blog';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | Drushika Real Estate' };
  }
  return {
    title: `${post.title} | Drushika Real Estate`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar initialVisible />
      <main className="inner-page article-page">
        <div className="article-wrap">
          <Link className="ul back-link" href="/blog">
            ← Back to all articles
          </Link>
          <small className="lab">
            {post.categories.join(' · ')} · {formatPostDate(post.date)}
          </small>
          <h1>{post.title}</h1>
          <p className="article-meta">
            By {post.author} · {post.wordCount} words
          </p>

          {post.featuredImage && (
            <figure className="article-hero">
              <img src={post.featuredImage} alt={post.title} />
            </figure>
          )}

          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="article-cta">
            <div>
              <h3>Interested in Indore’s Super Corridor?</h3>
              <p>Schedule a guided site visit or verify RERA details with our team.</p>
            </div>
            <div className="btns">
              <Link className="solid" href="/?section=visit">
                Book a site visit
              </Link>
              <Link className="ul" href="/projects">
                Explore projects
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
