import Link from 'next/link';
import { SubscribeForm, VisitEnquiryForm } from '@/components/ContactForms';
import { MotionAndVideoRuntime } from '@/components/MotionAndVideoRuntime';
import { Navbar } from '@/components/Navbar';
import { ScrollMediaFrame } from '@/components/ScrollMediaFrame';
import {
  AMENITIES,
  BLOG_CATEGORIES,
  COMING_SOON_PROJECTS,
  POSTERS,
  PROJECTS,
  RERA_RECORDS,
  TESTIMONIALS,
  USPS,
  VIDEOS,
} from '@/data/site';
import { formatPostDate, getAllPosts } from '@/lib/blog';

export default function HomePage() {
  const posts = getAllPosts();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 3);

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to main content
      </a>

      <div className="loader">
        <i className="lp l" />
        <i className="lp r" />
        <div className="ld">
          <img src="/assets/images/drushika-logo.webp" alt="Drushika" width={84} height={84} />
          <span className="wm">Drushika</span>
          <small>REAL ESTATE</small>
          <b id="cnt">000</b>
        </div>
      </div>

      <Navbar />
      <MotionAndVideoRuntime />

      <main id="top">
        <section className="hero" data-name="Home">
          <div className="hero-t">
            <small className="lab">INDORE · SUPER CORRIDOR</small>
            <h1 data-split>
              Excellence in <em>Real Estate</em> Development
            </h1>
            <p className="lead">
              At Drushika Real Estate, we envision homes that seamlessly combine modern living with
              prime, well-connected locations. Based in Indore’s Super Corridor, we specialize in
              developing premium residential plots thoughtfully designed to suit today’s lifestyle
              while offering strong potential for tomorrow’s investment.
            </p>
            <p className="btns">
              <a className="solid" href="#projects">
                Explore projects
              </a>
              <a className="ul" href="#visit">
                Book a site visit
              </a>
            </p>
          </div>
          <div className="arch ph">
            <div className="pi" id="heroPi">
              <video
                muted
                loop
                playsInline
                preload="metadata"
                poster={POSTERS.heroPremium}
                data-src={VIDEOS.premium}
                data-hero
                aria-label="Drushika Premium residential plotted community 4K walkthrough"
              />
            </div>
          </div>
        </section>

        <section className="ab" id="about" data-name="About">
          <div className="ab-top">
            <div>
              <small className="lab">01 — ABOUT DRUSHIKA</small>
              <h2 data-split>
                Where vision <em>meets value.</em>
              </h2>
            </div>
            <div className="ab-intro">
              <p className="rv">
                Drushika Real Estate is a thoughtfully envisioned real estate brand dedicated to
                creating spaces that seamlessly blend modern living with lasting value. Built on
                strong planning, transparent practices, and quality execution, every Drushika
                project is designed to deliver comfort, connectivity, and long-term growth.
              </p>
              <p className="rv">
                From strategically selected locations and intelligently planned layouts to
                lifestyle-focused amenities, each development reflects our commitment to trust,
                elegance, and sustainable investment potential. At Drushika, we don’t just build
                properties—we shape enduring communities designed for generations to come.
              </p>
            </div>
          </div>

          <div className="ab-media">
            <figure className="af af1">
              <ScrollMediaFrame
                mediaType="video"
                src={VIDEOS.heera}
                posterSrc={POSTERS.heera}
                alt="Dahira Residency Super Corridor plotted development walkthrough"
              />
              <figcaption>Dahira Residency · Super Corridor walkthrough</figcaption>
            </figure>
            <figure className="af af2">
              <ScrollMediaFrame
                mediaType="video"
                src={VIDEOS.ayodhyapuram}
                posterSrc={POSTERS.ayodhyapuram}
                alt="Drushika Ayodhyapuram Sanwer Road plotted development walkthrough"
              />
              <figcaption>Drushika Ayodhyapuram · Sanwer Road walkthrough</figcaption>
            </figure>
          </div>

          <div className="ab-vm">
            <div className="rv">
              <small className="lab">OUR VISION</small>
              <h3>
                A trusted brand, <em>built to last.</em>
              </h3>
              <p>
                To be a trusted real estate brand known for creating thoughtfully designed spaces
                that enhance lifestyles, deliver lasting value, and contribute to sustainable
                community growth. We envision developments that stand the test of time—where
                quality, elegance, and trust come together.
              </p>
            </div>
            <div className="rv">
              <small className="lab">OUR MISSION</small>
              <h3>
                Homes and <em>enduring communities.</em>
              </h3>
              <p>
                Our mission is to develop high-quality residential spaces through transparent
                practices, strategic planning, and uncompromising execution. We are committed to
                delivering projects that prioritize comfort, connectivity, and long-term investment
                potential—building not just homes, but enduring communities.
              </p>
            </div>
          </div>

          <div className="ab-usp">
            <div className="ab-uh">
              <small className="lab">HOW WE DEVELOP</small>
              <h3 data-split>
                What defines Drushika: <em>quality, trust and excellence.</em>
              </h3>
            </div>
            <div className="usp">
              {USPS.map((item) => (
                <div className="rv" key={item.roman}>
                  <b>{item.roman}</b>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ab-leg">
            <div className="rv">
              <small className="lab">A LEGACY OF EXCELLENCE</small>
              <h3>
                Building trust. <em>Delivering value.</em>
              </h3>
              <p>
                At Drushika Real Estate, our legacy is built on a foundation of trust, quality, and
                thoughtful development. Every project reflects our unwavering commitment to
                excellence—where meticulous planning, transparent practices, and refined execution
                come together to create lasting value.
              </p>
              <p className="btns">
                <a className="solid inv" href="#visit">
                  Book a site visit
                </a>
                <Link className="ul" href="/projects">
                  See our projects
                </Link>
              </p>
            </div>
            <ul className="rv">
              <li>Prime Super Corridor Location</li>
              <li>RERA Approved Development</li>
              <li>Lifestyle-Driven Planning</li>
              <li>Multiple Plot Sizes (800–2000 sq ft)</li>
            </ul>
          </div>
        </section>

        <section className="pr" id="projects" data-name="Projects">
          <div className="pr-head">
            <div>
              <small className="lab">02 — DRUSHIKA RESIDENCES</small>
              <h2 data-split>
                Residences <em>inspired by you.</em>
              </h2>
            </div>
            <p className="rv">
              Drushika Real Estate develops gated plotted townships in and around Indore’s Super
              Corridor. Explore our five active plotted developments and three upcoming communities.
            </p>
          </div>

          <div className="pj-row a">
            <ProjectArticle project={PROJECTS[0]} />
          </div>

          <div className="pj-row b">
            <ProjectArticle project={PROJECTS[1]} />
            <ProjectArticle project={PROJECTS[2]} />
          </div>

          <div className="pj-row d">
            <ProjectArticle project={PROJECTS[3]} />
            <ProjectArticle project={PROJECTS[4]} />
          </div>

          <div className="soon-wrap rv">
            <small className="lab">UPCOMING PROJECTS · COMING SOON</small>
            <div className="soon-grid">
              {COMING_SOON_PROJECTS.map((item) => (
                <Link className="soon-item" href={item.href} key={item.name}>
                  <span className="soon-badge">COMING SOON</span>
                  <strong>{item.name}</strong>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="tr" id="trust" data-name="Trust">
          <div className="tr-grid">
            <div className="tr-l">
              <small className="lab">03 — TRUST &amp; TRANSPARENCY</small>
              <h2 data-split>
                High trust &amp; <em>transparency.</em>
              </h2>
              <p className="lead rv">
                RERA-registered projects. Clear titles &amp; legally compliant layouts.
              </p>
              <ul className="tr-pts">
                <li className="rv">
                  <b>i.</b>
                  <div>
                    <h4>RERA-registered projects</h4>
                    <p>
                      Registration numbers are listed below for direct verification on the Madhya
                      Pradesh RERA portal.
                    </p>
                  </div>
                </li>
                <li className="rv">
                  <b>ii.</b>
                  <div>
                    <h4>Clear titles &amp; compliant layouts</h4>
                    <p>
                      Well-planned gated townships with legally compliant layouts and multiple plot
                      size options (800–2000 sq ft).
                    </p>
                  </div>
                </li>
                <li className="rv">
                  <b>iii.</b>
                  <div>
                    <h4>See it before you decide</h4>
                    <p>Ask our team for project documents and schedule a guided site visit.</p>
                  </div>
                </li>
              </ul>
              <div className="rv">
                <small className="lab">OFFICIAL MP RERA REGISTRATION NUMBERS</small>
                <table className="rera">
                  <tbody>
                    {RERA_RECORDS.map((row) => (
                      <tr key={row.number}>
                        <td>{row.project}</td>
                        <td>{row.number}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="tr-note">
                  Search any number on the official Madhya Pradesh RERA portal and confirm the
                  project and promoter names match.{' '}
                  <Link className="ul" href="/blog/how-to-verify-mp-rera-number">
                    How to verify ↗
                  </Link>
                </p>
                <p className="btns">
                  <a className="solid inv" href="#visit">
                    Book a site visit
                  </a>
                </p>
              </div>
            </div>
            <div className="tr-r">
              <figure className="tr-v">
                <ScrollMediaFrame
                  mediaType="video"
                  src={VIDEOS.heera}
                  posterSrc={POSTERS.heera}
                  alt="Dahira Residency Full HD walkthrough"
                />
              </figure>
              <figure className="tr-s">
                <ScrollMediaFrame
                  mediaType="video"
                  src={VIDEOS.premium}
                  posterSrc={POSTERS.heroPremium}
                  alt="Drushika Premium internal roads and planning 4K walkthrough"
                />
              </figure>
              <p className="tr-note cap">
                Walkthrough visuals showcase planned township developments. Confirm on-site details
                during a visit.
              </p>
            </div>
          </div>
        </section>

        <section className="am" id="amenities" data-name="Amenities">
          <small className="lab">04 — LIFESTYLE-FOCUSED AMENITIES</small>
          <h2 data-split>
            Amenities that make a plot <em>a place to live.</em>
          </h2>
          {AMENITIES.map((amenity) => (
            <div className={amenity.rowClass} key={amenity.roman}>
              {amenity.imageFirst ? (
                <>
                  <figure>
                    <ScrollMediaFrame
                      mediaType="image"
                      src={amenity.imageSrc}
                      alt={amenity.alt}
                    />
                  </figure>
                  <div className="rv">
                    <b>{amenity.roman}</b>
                    <h3>{amenity.title}</h3>
                  </div>
                </>
              ) : (
                <>
                  <div className="rv">
                    <b>{amenity.roman}</b>
                    <h3>{amenity.title}</h3>
                  </div>
                  <figure>
                    <ScrollMediaFrame
                      mediaType="image"
                      src={amenity.imageSrc}
                      alt={amenity.alt}
                    />
                  </figure>
                </>
              )}
            </div>
          ))}
          <p className="am-note">
            Illustrative concept visuals of planned community amenities. Actual on-site
            specifications may vary by project.
          </p>
        </section>

        <section className="tm" id="voices" data-name="Homeowners">
          <small className="lab">05 — WHAT OUR HAPPY HOMEOWNERS SAY</small>
          {TESTIMONIALS.map((item) => (
            <blockquote className="rv" key={item.name}>
              <p>{item.quote}</p>
              <cite>
                <b>{item.name}</b> {item.role}
              </cite>
            </blockquote>
          ))}
        </section>

        <section className="bl" id="blog" data-name="Blog">
          <div className="bl-top">
            <div>
              <small className="lab">06 — RECENT NEWS</small>
              <h2 data-split>
                From the <em>Drushika blog.</em>
              </h2>
            </div>
            <div className="rv">
              <p>
                Guides for buying plots in Indore’s Super Corridor: RERA checks, registration, stamp
                duty, metro, plot rates and Drushika project details.
              </p>
              <p className="chips">
                {BLOG_CATEGORIES.map((category) => (
                  <Link
                    key={category}
                    href={`/blog?category=${encodeURIComponent(category)}`}
                  >
                    {category}
                  </Link>
                ))}
              </p>
            </div>
          </div>

          <div className="bl-grid">
            {featuredPost && (
              <article className="bl-f">
                <Link
                  className="bl-img"
                  href={`/blog/${featuredPost.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <ScrollMediaFrame
                    mediaType="image"
                    src={
                      featuredPost.featuredImage ||
                      '/images/blog/best-plots-in-super-corridor-indore.webp'
                    }
                    alt=""
                  />
                </Link>
                <div className="bl-t rv">
                  <small>
                    {featuredPost.categories[0] || 'INSIGHTS'} · {formatPostDate(featuredPost.date)}
                  </small>
                  <h3>
                    <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                  </h3>
                  <p>{featuredPost.excerpt}</p>
                  <p className="by">By {featuredPost.author}</p>
                  <Link className="ul" href={`/blog/${featuredPost.slug}`}>
                    Read article ↗
                  </Link>
                </div>
              </article>
            )}

            <div className="bl-l">
              {recentPosts.map((article) => (
                <article className="rv" key={article.slug}>
                  <Link
                    className="th"
                    href={`/blog/${article.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={
                        article.featuredImage ||
                        '/images/blog/best-plots-in-super-corridor-indore.webp'
                      }
                      alt=""
                    />
                  </Link>
                  <div>
                    <small>
                      {article.categories[0] || 'INSIGHTS'} · {formatPostDate(article.date)}
                    </small>
                    <h4>
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h4>
                    <p>{article.excerpt}</p>
                    <Link className="ul" href={`/blog/${article.slug}`}>
                      Read article ↗
                    </Link>
                  </div>
                </article>
              ))}
              <Link className="all ul" href="/blog">
                All {posts.length} articles ↗
              </Link>
            </div>
          </div>
        </section>

        <footer className="ft" id="visit" data-name="Contact">
          <small className="lab">07 — CONTACT</small>
          <div className="ft-top">
            <div>
              <h2 data-split>
                Walk the land <em>with us.</em>
              </h2>
              <p className="fl">
                Tell us what you are looking for and we will get back to you about your requirement
                and a site visit.
              </p>
            </div>
            <VisitEnquiryForm />
          </div>
          <div className="ft-cols">
            <div>
              <b>ABOUT US</b>
              <p className="ft-about">
                At Drushika Real Estate, we envision homes that blend modern living with strategic
                location.
              </p>
              <p className="ft-phones">
                <a href="tel:+919111928668">+91-9111928668</a>
                <span>, </span>
                <a href="tel:+919111928669">+91-9111928669</a>
              </p>
              <a href="mailto:info@drushikarealestate.com">info@drushikarealestate.com</a>
              <p className="ft-addr">
                17, Tigaria Badshah, Super Corridor, Indore, Madhya Pradesh, 453112
                <br />
                GSTIN- 23GVVPS9568F2ZH
              </p>
            </div>
            <div>
              <b>PROJECT LOCATIONS</b>
              <p className="ft-locs">
                Drushika Imperial — Super Corridor, Puwarda Junarda
                <br />
                Dahira Residency — Super Corridor, Puwarda Junarda
                <br />
                Drushika Premium — Super Corridor, Puwarda Junarda
                <br />
                Drushika Vrindavan — Super Corridor, near TCS Square
                <br />
                Drushika Ayodhyapuram — Sanwer Road, Mundla Husain
              </p>
            </div>
            <div>
              <b>DEPARTMENTS</b>
              <div className="ft-links">
                <a href="#about">About</a>
                <Link href="/projects">Projects</Link>
                <Link href="/blog">Blog</Link>
                <a href="#visit">Contact</a>
              </div>
              <b className="ft-subhead">FOLLOW</b>
              <div className="ft-links">
                <a
                  href="https://www.facebook.com/drushika.realestate/"
                  target="_blank"
                  rel="noopener"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/drushika.realestate/"
                  target="_blank"
                  rel="noopener"
                >
                  Instagram
                </a>
              </div>
              <SubscribeForm />
            </div>
          </div>
          <div className="big-wrap rv" aria-hidden="true">
            <div className="big">Drushika</div>
          </div>
          <p className="copy">© Drushika Real Estate. All rights reserved.</p>
        </footer>
      </main>

      <a
        className="wa"
        href="https://wa.me/919111928668"
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>
    </>
  );
}

function ProjectArticle({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <article className={project.rowClass}>
      <ScrollMediaFrame
        className="pj-m"
        mediaType="video"
        src={project.videoSrc}
        posterSrc={project.posterSrc}
        alt={project.videoLabel}
      />
      <div className="pj-c rv">
        <b className="no">{project.number}</b>
        <small>{project.tag}</small>
        <h3>{project.name}</h3>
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
  );
}
