'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { COMING_SOON_PROJECTS, NAV_PROJECTS } from '@/data/site';

export function Navbar({ initialVisible = false }: { initialVisible?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (menuOpen && navRef.current) {
      navRef.current.classList.remove('hide');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleDocClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleDocClick);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      document.removeEventListener('click', handleDocClick);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header
      className={`nav${initialVisible ? '' : ' hide'}${menuOpen ? ' open' : ''}`}
      id="nav"
      ref={navRef}
    >
      <Link className="brand" href="/">
        <img
          src="/assets/images/drushika-logo.webp"
          alt="Drushika Real Estate"
          width={40}
          height={40}
        />
        <span className="wm">Drushika</span>
      </Link>
      <nav className="menu" id="menu" aria-label="Main">
        <Link href="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link href="/#about" onClick={() => setMenuOpen(false)}>
          About
        </Link>
        <div className={`dd${dropdownOpen ? ' open' : ''}`} ref={dropdownRef}>
          <button
            type="button"
            id="ddb"
            aria-expanded={dropdownOpen}
            aria-controls="ddm"
            onClick={(e) => {
              e.stopPropagation();
              setDropdownOpen((prev) => !prev);
            }}
          >
            Projects <i aria-hidden="true">▾</i>
          </button>
          <div className="ddm" id="ddm">
            <Link href="/projects" onClick={() => setMenuOpen(false)}>
              All Projects
            </Link>
            {NAV_PROJECTS.map((project) => (
              <Link key={project.name} href={project.href} onClick={() => setMenuOpen(false)}>
                {project.name}
              </Link>
            ))}
            {COMING_SOON_PROJECTS.map((project) => (
              <Link
                key={project.name}
                className="soon"
                href={project.href}
                onClick={() => setMenuOpen(false)}
              >
                {project.name} (Coming Soon)
              </Link>
            ))}
          </div>
        </div>
        <Link href="/blog" onClick={() => setMenuOpen(false)}>
          Blog
        </Link>
        <Link href="/#visit" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>
      </nav>
      <Link className="ul book" href="/#visit">
        Book a site visit
      </Link>
      <button
        className="burger"
        id="burger"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="menu"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <b />
        <b />
      </button>
    </header>
  );
}
