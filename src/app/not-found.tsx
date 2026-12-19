import Link from 'next/link';
import { Navbar } from '@/components/Navbar';

export default function NotFound() {
  return (
    <>
      <Navbar initialVisible />
      <main className="not-found-page">
        <div className="not-found-box">
          <small className="lab">DRUSHIKA REAL ESTATE</small>
          <h1>404 — Page Not Found</h1>
          <p>
            The page you are looking for may have been moved or does not exist. Return to the
            homepage to explore Drushika’s residential plotted developments.
          </p>
          <p className="btns">
            <Link className="solid" href="/">
              Return to homepage
            </Link>
            <Link className="ul" href="/projects">
              Explore projects
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
