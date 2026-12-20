import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { COMING_SOON_PROJECTS } from '@/data/site';

export const metadata: Metadata = {
  title: 'Upcoming Projects — Coming Soon | Drushika Real Estate',
  description:
    'Upcoming plotted residential developments by Drushika Real Estate: Drushika Swarnabhoomi, Drushika Utsavbhoomi, and Prem Vihar By Drushika.',
};

export default function ComingSoonPage() {
  return (
    <>
      <Navbar initialVisible />
      <main className="inner-page coming-soon-page">
        <div className="inner-head">
          <small className="lab">UPCOMING DEVELOPMENTS</small>
          <h1>
            New communities, <em>coming soon.</em>
          </h1>
          <p className="inner-lead">
            The following planned developments are in preparation. Official specifications, layouts,
            and registration details will be shared upon release.
          </p>
        </div>

        <div className="coming-cards">
          {COMING_SOON_PROJECTS.map((project) => (
            <div className="coming-card" key={project.name}>
              <span>COMING SOON</span>
              <h2>{project.name}</h2>
              <p>
                Register your interest with our team to receive updates once official project
                documents are published.
              </p>
              <Link className="ul" href="/?section=visit">
                Enquire for updates ↗
              </Link>
            </div>
          ))}
        </div>

        <div className="btns" style={{ marginTop: '48px' }}>
          <Link className="solid" href="/projects">
            Explore current projects
          </Link>
          <Link className="ul" href="/">
            Return to homepage
          </Link>
        </div>
      </main>
    </>
  );
}
