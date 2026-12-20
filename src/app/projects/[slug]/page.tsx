import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { PROJECTS } from '@/data/site';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found | Drushika Real Estate' };
  return {
    title: `${project.name} | Drushika Real Estate`,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar initialVisible />
      <main className="inner-page project-detail-page">
        <div className="project-detail-wrap">
          <Link className="ul back-link" href="/projects">
            ← All Drushika Projects
          </Link>
          <small className="lab">
            {project.number} · {project.tag}
          </small>
          <h1>{project.officialTitle}</h1>
          <p className="inner-lead">{project.exactAddress}</p>
          {project.rera && (
            <p className="project-rera">
              MP RERA Registration: <strong>{project.rera}</strong>
            </p>
          )}

          <div className="project-video-stage">
            <YouTubeEmbed
              youtubeId={project.youtubeId}
              title={project.youtubeTitle}
              posterSrc={project.posterSrc}
              fallbackVideoSrc={project.videoSrc}
              autoEmbed
            />
          </div>

          <div className="project-info-grid">
            <div>
              <h2>Overview</h2>
              <p>{project.overview}</p>
              <h3>Connectivity</h3>
              <ul>
                {project.connectivity.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Infrastructure &amp; Planning</h3>
              <ul>
                {project.infrastructureSpecs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>Planned Amenities</h3>
              <ul>
                {project.officialAmenities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="article-cta">
            <div>
              <h3>Schedule a Site Visit to {project.name}</h3>
              <p>Verify layout plans, documents, and plot availability directly with our team.</p>
            </div>
            <div className="btns">
              <Link className="solid" href="/?section=visit">
                Book a site visit
              </Link>
              <Link className="ul" href="/projects">
                View all projects
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
