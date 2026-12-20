import Link from 'next/link';
import { SubscribeForm, VisitEnquiryForm } from '@/components/ContactForms';
import HomeEffects from '@/components/HomeEffects';
import Split from '@/components/Split';
import {
  AMENITIES,
  COMING_SOON_PROJECTS,
  CONTACT,
  HERO_CLIPS,
  POSTERS,
  PROC_PAIRS,
  PROJECTS,
  STATEMENT,
  TESTIMONIALS,
  TRUST_SCENES,
  VIDEOS,
} from '@/data/site';
import { formatPostDate, getAllPosts } from '@/lib/blog';

const Edge = ({ c }: { c: string }) => (
  <div className="edge" style={{ '--c': c } as React.CSSProperties} aria-hidden="true" />
);

export default function HomePage() {
  const posts = getAllPosts();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 3);

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to main content
      </a>

      <div className="loader" id="loader" aria-hidden="true">
        <i className="lp l" />
        <i className="lp r" />
        <div className="ld">
          <img src="/assets/images/drushika-logo.webp" alt="" width={84} height={84} />
          <span className="wm">Drushika</span>
          <small>REAL ESTATE</small>
          <i className="lb">
            <b id="lbf" />
          </i>
          <b id="cnt">000</b>
        </div>
      </div>

      <header className="nav hide" id="nav">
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
          <a href="#top">Home</a>
          <a href="#about">About</a>
          <div className="dd">
            <button type="button" id="ddb" aria-expanded="false">
              Projects <i>▾</i>
            </button>
            <div className="ddm">
              {PROJECTS.map((p, i) => (
                <button type="button" key={p.slug} data-pj={i}>
                  {p.name}
                </button>
              ))}
              {COMING_SOON_PROJECTS.map((item) => (
                <Link className="soon" href={item.href} key={item.name}>
                  {item.name} — coming soon
                </Link>
              ))}
            </div>
          </div>
          <Link href="/blog">Blog</Link>
          <a href="#visit">Contact</a>
        </nav>
        <a className="ul book" href="#visit">
          Book a site visit
        </a>
        <button
          className="burger"
          id="burger"
          type="button"
          aria-label="Open menu"
          aria-expanded="false"
        >
          <b />
          <b />
        </button>
      </header>

      <div className="sheet" id="sheet" aria-hidden="true">
        <b>00</b>
        <span>Home</span>
      </div>

      <main id="top">
        {/* HERO */}
        <section className="hero" data-name="Home">
          <div className="hero-bg" id="heroBg" />
          <h1 className="h1">
            <span className="ln">
              <span>
                Excellence in <em>Real Estate</em>
              </span>
            </span>
            <span className="ln l2">
              <span>Development</span>
            </span>
          </h1>
          <div className="hero-side">
            <small className="lab">PREMIUM RESIDENTIAL PLOTTED DEVELOPMENTS</small>
            <p className="lead">
              Based in Indore’s Super Corridor, we specialize in developing premium residential plots
              thoughtfully designed to suit today’s lifestyle while offering strong potential for
              tomorrow’s investment.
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
          <div className="hero-frame">
            <div className="frame marks">
              <div className="frame-in" id="hv">
                {HERO_CLIPS.map((c, i) => (
                  <video
                    key={c.videoSrc}
                    className={`hv${i === 0 ? ' on' : ''}`}
                    muted
                    loop
                    playsInline
                    preload={i === 0 ? 'auto' : 'none'}
                    disablePictureInPicture
                    disableRemotePlayback
                    poster={c.posterSrc}
                    data-src={c.videoSrc}
                    data-t={c.title}
                    aria-label={`${c.title} walkthrough`}
                  />
                ))}
              </div>
            </div>
            <p className="plate">
              <b id="plN">I</b>
              <span>/ III</span>
              <em id="plT">{HERO_CLIPS[0].title}</em>
              <i className="pbar">
                <b id="plB" />
              </i>
            </p>
          </div>
        </section>

        {/* STATEMENT: word-by-word reveal */}
        <section className="x-stm" id="statement" data-name="Excellence" style={{ height: '300vh' }}>
          <div className="stick">
            <small className="lab">THE LEGACY</small>
            <p className="x-words" id="xw">
              {STATEMENT.split(' ').map((w, i) => (
                <span className="wd" key={i}>
                  {w}{' '}
                </span>
              ))}
            </p>
            <span className="x-tag t1" id="xt1">
              Plotted developments
            </span>
            <span className="x-tag t2" id="xt2">
              Super Corridor, Indore
            </span>
          </div>
        </section>

        <Edge c="var(--sage-tint)" />

        {/* ABOUT */}
        <section className="about" id="about" data-name="About">
          <small className="lab">01 — ABOUT DRUSHIKA</small>
          <h2 className="ab-h" data-split>
            <Split
              parts={[
                'Homes that combine ',
                { em: 'modern living' },
                ' with prime, well-connected locations.',
              ]}
            />
          </h2>
          <div className="ab-grid">
            <div className="ab-text">
              <p className="lead2 rv">
                At Drushika Real Estate, we envision homes that seamlessly combine modern living with
                prime, well-connected locations. Based in Indore’s Super Corridor, we specialize in
                developing premium residential plots thoughtfully designed to suit today’s lifestyle
                while offering strong potential for tomorrow’s investment.
              </p>
              <p className="rv">
                From quality development and carefully curated amenities to a steadfast commitment
                to trust and transparency, we are dedicated to helping you turn the dream of owning
                your ideal space into reality.
              </p>
              <p className="rv">
                Our flagship project, Drushika Imperial, features well-planned plots complemented by
                lifestyle-focused amenities in one of the city’s fastest-growing neighbourhoods.
              </p>
              <p className="btns rv">
                <a className="solid" href="#visit">
                  Book a site visit
                </a>
                <Link className="ul" href="/projects">
                  Explore our projects
                </Link>
              </p>
            </div>
            <figure className="ab-media">
              <div className="frame marks clip">
                <div className="frame-in">
                  <video
                    muted
                    loop
                    playsInline
                    preload="none"
                    disablePictureInPicture
                    disableRemotePlayback
                    poster={POSTERS.ayodhyapuram}
                    data-src={VIDEOS.ayodhyapuram}
                    data-auto
                    aria-label="Drushika Ayodhyapuram walkthrough"
                  />
                </div>
              </div>
              <div className="frame marks sm rv">
                <div className="frame-in">
                  <img
                    loading="lazy"
                    width={1920}
                    height={1080}
                    src="/images/story1.jpg"
                    alt="Water tower, 3D render of Drushika Ayodhyapuram"
                  />
                </div>
              </div>
              <figcaption>Plate II — Drushika Ayodhyapuram, project walkthrough</figcaption>
            </figure>
          </div>
          <div className="ab-phil">
            <small className="lab">OUR DEVELOPMENT APPROACH</small>
            <p className="ab-q rv">
              From strategically chosen locations to meticulous planning and flawless execution,
              Drushika reflects a deep commitment to trust, elegance, and long-term value.
            </p>
            <div className="ab-cols">
              <div className="rv">
                <b>i.</b>
                <div>
                  <h3>Prime Location Advantage</h3>
                  <p>
                    Strategically located in Indore Super Corridor, with excellent connectivity to IT
                    hubs, TCS, SEZ &amp; key city zones.
                  </p>
                </div>
              </div>
              <div className="rv">
                <b>ii.</b>
                <div>
                  <h3>Quality Execution</h3>
                  <p>Strong project planning, with a long-term focus on durability &amp; infrastructure.</p>
                </div>
              </div>
              <div className="rv">
                <b>iii.</b>
                <div>
                  <h3>Future-Ready Development</h3>
                  <p>
                    A rapidly growing neighbourhood with high appreciation potential — perfect for both
                    end-users &amp; investors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS: pinned horizontal row */}
        <Edge c="var(--bg)" />
        <section className="x-wk" id="projects" data-name="Projects" style={{ height: '700vh' }}>
          <div className="stick">
            <div className="x-head">
              <h2>
                Our <em>projects</em>
              </h2>
              <p>
                Residential plotted developments by Drushika Real Estate. Coming soon:{' '}
                {COMING_SOON_PROJECTS.map((c) => c.name).join(' · ')}.
              </p>
            </div>
            <div className="x-track" id="track">
              {PROJECTS.map((p, i) => (
                <div className="x-card" key={p.slug} data-i={i}>
                  <video
                    muted
                    loop
                    playsInline
                    preload="none"
                    disablePictureInPicture
                    disableRemotePlayback
                    poster={p.posterSrc}
                    data-src={p.videoSrc}
                    aria-label={p.videoLabel}
                  />
                  <i className="k">0{i + 1}</i>
                </div>
              ))}
            </div>
            <div className="x-info">
              <div className="x-info-l">
                <b className="num" id="num">
                  01 / 0{PROJECTS.length}
                </b>
                <h3 id="pn">{PROJECTS[0].name}</h3>
                <p className="pl" id="pl">
                  {PROJECTS[0].location}
                </p>
              </div>
              <div className="x-info-r">
                <p className="pd" id="pd">
                  {PROJECTS[0].overview}
                </p>
                <div className="pj-cta">
                  <Link className="solid" id="pa" href={PROJECTS[0].href}>
                    View project &amp; YouTube walkthrough
                  </Link>
                  <a className="ul" id="pe" href="#visit">
                    Enquire about this project
                  </a>
                  <button type="button" className="wtb" id="wtb">
                    Watch full walkthrough
                  </button>
                </div>
                <i className="bar">
                  <b id="wkB" />
                </i>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST: Deep Teal tabbed scene with layered images */}
        <Edge c="var(--teal)" />
        <section className="x-proc" id="trust" data-name="Trust" style={{ height: '500vh' }}>
          <div className="stick">
            <div className="x-stage">
              {PROC_PAIRS.map(([a, b], i) => (
                <span key={i}>
                  <div className="x-pc a" data-s={i}>
                    <img loading="eager" decoding="async" width={1920} height={1080} src={a} alt="" />
                  </div>
                  <div className="x-pc b" data-s={i}>
                    <img loading="eager" decoding="async" width={1920} height={1080} src={b} alt="" />
                  </div>
                </span>
              ))}
            </div>
            <div className="x-ptext">
              <small className="lab">03 — TRUST &amp; TRANSPARENCY</small>
              <div className="x-tabs" id="tabs">
                {TRUST_SCENES.map((t) => (
                  <span key={t.tab}>{t.tab}</span>
                ))}
              </div>
              {TRUST_SCENES.map((t) => (
                <div className="x-copy" key={t.title}>
                  <h2>{t.title}</h2>
                  <p>{t.description}</p>
                </div>
              ))}
              <i className="bar">
                <b id="procB" />
              </i>
              <p className="tr-co">
                <b>REGISTERED OFFICE</b>
                {CONTACT.address}
                <br />
                GSTIN {CONTACT.gstin}
              </p>
            </div>
          </div>
        </section>

        {/* AMENITIES: 4 expanding accordion panels */}
        <Edge c="var(--sage-tint)" />
        <section className="x-svc" id="amenities" data-name="Amenities" style={{ height: '400vh' }}>
          <div className="stick">
            <div className="x-head">
              <h2>
                Lifestyle-focused <em>amenities</em>
              </h2>
              <p>What makes a plot a place to live. Details are confirmed per project.</p>
            </div>
            <div className="x-acc" id="acc">
              {AMENITIES.map((amenity, i) => (
                <div className="x-it" key={amenity.roman}>
                  <img
                    loading="eager"
                    decoding="async"
                    width={1920}
                    height={1080}
                    src={amenity.imageSrc}
                    alt={amenity.alt}
                  />
                  <span className="n">
                    0{i + 1} &nbsp;{amenity.title}
                  </span>
                  <div className="body">
                    <h3>{amenity.title}</h3>
                    <a className="solid" href="#visit">
                      Plan a site visit
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <Edge c="var(--muted-teal)" />
        <section className="tm" id="voices" data-name="Homeowners">
          <small className="lab">05 — WHAT OUR HAPPY HOMEOWNERS SAY</small>
          {TESTIMONIALS.map((t) => (
            <blockquote className="rv" key={t.name}>
              <p>{t.quote}</p>
              <cite>
                <b>{t.name}</b> {t.role}
              </cite>
            </blockquote>
          ))}
        </section>

        {/* INSIGHTS / BLOG */}
        <Edge c="var(--bg)" />
        <section className="ins" id="insights" data-name="Blog">
          <div className="ins-top">
            <div>
              <small className="lab">06 — RECENT NEWS</small>
              <h2 data-split>
                <Split parts={['From the ', { em: 'Drushika blog.' }]} />
              </h2>
            </div>
            <p className="ins-in">
              Guides for plot buyers from Drushika Real Estate. Topics include plot buying, the
              Super Corridor, investment &amp; NRI, Vastu and design, and events.
            </p>
          </div>
          <div className="ins-grid">
            {featuredPost && (
              <article className="feat">
                <Link href={`/blog/${featuredPost.slug}`}>
                  <figure className="ph clip">
                    <div className="pi">
                      <img
                        loading="lazy"
                        width={1920}
                        height={1080}
                        src={
                          featuredPost.featuredImage ||
                          '/images/blog/best-plots-in-super-corridor-indore.webp'
                        }
                        alt={featuredPost.title}
                      />
                    </div>
                  </figure>
                </Link>
                <small>
                  FEATURED · {featuredPost.categories[0] || 'INSIGHTS'} ·{' '}
                  {formatPostDate(featuredPost.date)}
                </small>
                <h3>
                  <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h3>
                <p>{featuredPost.excerpt}</p>
                <Link className="ul" href={`/blog/${featuredPost.slug}`}>
                  Read article →
                </Link>
              </article>
            )}
            <div className="ins-list">
              {recentPosts.map((a) => (
                <Link className="ar rv" href={`/blog/${a.slug}`} key={a.slug}>
                  <span className="th ph">
                    <img
                      loading="lazy"
                      width={640}
                      height={360}
                      src={
                        a.featuredImage || '/images/blog/best-plots-in-super-corridor-indore.webp'
                      }
                      alt={a.title}
                    />
                  </span>
                  <span>
                    <small>
                      {a.categories[0] || 'INSIGHTS'} · {formatPostDate(a.date)}
                    </small>
                    <h4>{a.title}</h4>
                    <em>Read article →</em>
                  </span>
                </Link>
              ))}
              <Link className="all ul" href="/blog">
                All {posts.length} articles →
              </Link>
            </div>
          </div>
        </section>

        {/* CONTACT + FOOTER */}
        <footer className="ft" id="visit" data-name="Contact">
          <small className="lab">07 — CONTACT</small>
          <div className="ft-top">
            <div>
              <h2 data-split>
                <Split parts={['Walk the land ', { em: 'with us.' }]} />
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
              At Drushika Real Estate, we envision homes that blend modern living with strategic
              location.
              <br />
              <br />
              <span className="ft-inline">
                <a href={`tel:${CONTACT.phones[0].replace(/-/g, '')}`}>{CONTACT.phones[0]}</a>,{' '}
                <a href={`tel:${CONTACT.phones[1].replace(/-/g, '')}`}>{CONTACT.phones[1]}</a>
              </span>
              <br />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <br />
              {CONTACT.address}
              <br />
              GSTIN- {CONTACT.gstin}
            </div>
            <div>
              <b>PROJECT LOCATIONS</b>
              {PROJECTS.map((p) => (
                <span key={p.slug}>
                  {p.name} — {p.location.replace(/, (Madhya Pradesh|Indore).*$/, '')}
                  <br />
                </span>
              ))}
            </div>
            <div>
              <b>EXPLORE</b>
              <a href="#about">About</a>
              <Link href="/projects">Projects</Link>
              <Link href="/blog">Blog</Link>
              <a href="#visit">Contact</a>
              <br />
              <b>FOLLOW</b>
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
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
        href={`https://wa.me/${CONTACT.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>
      <dialog className="wt" id="wt" aria-label="Full project walkthrough">
        <button type="button" id="wtc">
          Close ✕
        </button>
        <video id="wtv" controls playsInline preload="none" />
      </dialog>
      <HomeEffects />
    </>
  );
}
