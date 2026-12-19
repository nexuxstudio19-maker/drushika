import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { COMING_SOON_PROJECTS, PROJECTS } from '@/data/site';

export const metadata: Metadata = {
  title: 'Projects | Drushika Real Estate',
  description:
    'Explore Drushika Real Estate gated residential plotted townships in Indore’s Super Corridor and Sanwer Road.',
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar initialVisible />
      <main className="inner-page projects-page">
        <div className="inner-head">
          <small className="lab">DRUSHIKA RESIDENCES</small>
          <h1>
            Residences <em>inspired by you.</em>
          </h1>
          <p className="inner-lead">
            Five active plotted residential townships with full walkthrough experiences, plus three
            upcoming developments.
          </p>
        </div>

        <div className="proj-list-grid">
          {PROJECTS.map((project) => (
            <article className="proj-list-card" key={project.slug}>
              <div className="proj-list-media">
                <YouTubeEmbed
                  youtubeId={project.youtubeId}
                  title={project.youtubeTitle}
                  posterSrc={project.posterSrc}
                  fallbackVideoSrc={project.videoSrc}
                />
              </div>
              <div className="proj-list-body">
                <small>
                  {project.number} · {project.tag}
                </small>
                <h2>
                  <Link href={project.href}>{project.name}</Link>
                </h2>
                <p>{project.location}</p>
                {project.rera && (
                  <p className="rr">
                    RERA <span>{project.rera}</span>
                  </p>
                )}
                <Link className="ul" href={project.href}>
                  {project.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="coming-strip">
          <small className="lab">UPCOMING DEVELOPMENTS · COMING SOON</small>
          <div className="coming-cards">
            {COMING_SOON_PROJECTS.map((item) => (
              <div className="coming-card" key={item.name}>
                <span>COMING SOON</span>
                <h3>{item.name}</h3>
                <p>Details will be published once official registration and layouts are released.</p>
                <Link className="ul" href="/coming-soon">
                  Register interest ↗
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
