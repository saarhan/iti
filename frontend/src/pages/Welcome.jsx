import { useRef } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const MARQUEE_ITEMS = [
  'Compose With Clarity',
  'Media Attached',
  'Clean Slugs',
  'Soft-Delete Recovery',
  'Sanctum Protected',
  'Editorial Archive',
];

const FEATURES = [
  {
    index: '01',
    title: 'Structured Post Records',
    body: 'Every post holds its title, full description, generated slug, and attached image inside a single focused record.',
    meta: 'Title · Copy · Image',
  },
  {
    index: '02',
    title: 'Automatic Clean Slugs',
    body: 'Readable URL identifiers are generated automatically so entries stay organized, legible, and easy to reference.',
    meta: 'Slug Management',
  },
  {
    index: '03',
    title: 'Reversible Trash Shelf',
    body: 'Removing a post moves it to the trash instead of erasing it outright. Restore it anytime or delete it permanently.',
    meta: 'Restore · Force Delete',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Write & Attach',
    body: 'Open a fresh draft from the desk, enter your title and description, and pair it with a cover image.',
    route: 'POST /api/posts',
  },
  {
    num: '02',
    title: 'Publish & Refine',
    body: 'Browse every live post in one ledger, inspect individual entries, and update copy or media whenever needed.',
    route: 'GET /api/posts',
  },
  {
    num: '03',
    title: 'Restore or Purge',
    body: 'Send outdated posts to the trash for safekeeping, bring them back in one step, or clear them for good.',
    route: 'PUT /api/posts/{slug}/restore',
  },
];

const STATS = [
  { count: 5, suffix: '', label: 'Core Endpoints', note: 'Create, read, update, trash, and restore.' },
  { count: 2, suffix: '', label: 'Safety Tiers', note: 'Soft-delete review before permanent removal.' },
  { count: 100, suffix: '%', label: 'Session Guarded', note: 'Protected by Laravel Sanctum authentication.' },
  { count: 1, suffix: '', label: 'Unified Desk', note: 'Every draft, cover image, and slug together.' },
];

const PREVIEW_ROWS = [
  { num: '01', title: 'Quarterly Design Review', slug: 'quarterly-design-review', status: 'Live' },
  { num: '02', title: 'Editorial Guidelines & Tone', slug: 'editorial-guidelines-tone', status: 'Live' },
  { num: '03', title: 'Archived Launch Notes', slug: 'archived-launch-notes', status: 'Trashed' },
];

export default function Welcome() {
  const { user, ready } = useAuth();
  const heroRef = useRef(null);

  function handleMouseMove(event) {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const mx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const my = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--mx', mx.toFixed(3));
    el.style.setProperty('--my', my.toFixed(3));
  }

  function handleMouseLeave() {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  }

  return (
    <>
      <section
        className="hero-band"
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-particles" aria-hidden="true">
          <span className="particle particle-1" />
          <span className="particle particle-2" />
          <span className="particle particle-3" />
          <span className="particle particle-4" />
          <span className="particle particle-5" />
          <span className="particle particle-6" />
          <span className="particle particle-7" />
          <span className="particle particle-8" />
        </div>

        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">ITI · Post Desk</p>
            <h1 className="hero-title">
              <span className="hero-line">
                <span className="hero-line-inner">The post desk</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner">for everything</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner">you publish.</span>
              </span>
            </h1>
            <p className="hero-lede">
              Write a post, keep the image with it, and pull it back from the trash when you need
              it — inside a calm, private publishing workspace.
            </p>
            <div className="hero-actions">
              {!ready ? null : user ? (
                <Link to="/home" className="btn btn-primary">
                  Open the desk
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn btn-primary">
                    Log in
                  </Link>
                  <Link to="/register" className="btn btn-line">
                    Create an account
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="hero-visual">
            <span className="hero-frame-tag">Live Folio</span>
            <div className="hero-frame">
              <article className="hero-folio">
                <div className="hero-folio-inner">
                  <div className="folio-meta">
                    <span>Entry · 042</span>
                    <span className="folio-status">
                      <span className="folio-dot" aria-hidden="true" />
                      Published
                    </span>
                  </div>

                  <div className="folio-art">
                    <span className="folio-art-label">Cover Media Attached</span>
                  </div>

                  <div>
                    <h2 className="folio-title">Editorial Notes for the Autumn Release</h2>
                    <p className="folio-slug">/posts/editorial-notes-autumn-release</p>
                  </div>

                  <div className="folio-foot">
                    <span>Soft-Delete Ready</span>
                    <span>Sanctum Auth</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '2.2rem' }}>
                  <span>{item}</span>
                  <span className="marquee-sep" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="features" className="band band-beige">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-num">01</span>
            <div className="section-title-group">
              <p className="eyebrow">Capabilities</p>
              <h2>Crafted for disciplined publishing.</h2>
              <p className="section-lead">
                Every workflow is pared back to what matters: composing clearly, keeping images
                alongside their copy, and protecting entries from accidental loss.
              </p>
            </div>
          </div>

          <div className="editorial-grid">
            {FEATURES.map((item, idx) => (
              <article
                key={item.index}
                className="feature-card reveal"
                style={{ '--reveal-delay': `${idx * 0.12}s` }}
              >
                <span className="card-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="card-foot">{item.meta}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="band band-dark">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-num">02</span>
            <div className="section-title-group">
              <p className="eyebrow">How It Works</p>
              <h2>Three quiet steps from draft to archive.</h2>
              <p className="section-lead">
                Backed directly by the authenticated ITI API so every action stays synchronized and
                recoverable.
              </p>
            </div>
          </div>

          <div className="steps-grid">
            {STEPS.map((step, idx) => (
              <article
                key={step.num}
                className="step-item reveal"
                style={{ '--reveal-delay': `${idx * 0.12}s` }}
              >
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className="step-route">{step.route}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-beige">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-num">03</span>
            <div className="section-title-group">
              <p className="eyebrow">Architecture</p>
              <h2>Built with restraint and safety nets.</h2>
              <p className="section-lead">
                A transparent look at the desk’s built-in publishing safeguards.
              </p>
            </div>
          </div>

          <div className="stats-grid">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="stat-card reveal"
                style={{ '--reveal-delay': `${idx * 0.1}s` }}
              >
                <div className="stat-value" data-count={stat.count} data-suffix={stat.suffix}>
                  {stat.count}{stat.suffix}
                </div>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-note">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-dark">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-num">04</span>
            <div className="section-title-group">
              <p className="eyebrow">Desk Preview</p>
              <h2>An orderly ledger for live and trashed entries.</h2>
              <p className="section-lead">
                Illustrative sample of how posts, slugs, and status transitions appear once you step
                inside the authenticated workspace.
              </p>
            </div>
          </div>

          <div className="preview-frame reveal">
            <div className="preview-bar">
              <span>Sample Post Ledger</span>
              <span className="preview-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>
            <div className="preview-rows">
              <div className="preview-row preview-row-head">
                <span>No.</span>
                <span>Title</span>
                <span>Slug</span>
                <span>Status</span>
              </div>
              {PREVIEW_ROWS.map((row) => (
                <div className="preview-row" key={row.num}>
                  <span className="preview-row-slug">{row.num}</span>
                  <span className="preview-row-title">{row.title}</span>
                  <span className="preview-row-slug">/{row.slug}</span>
                  <span className="preview-pill">{row.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band band-beige cta-band">
        <div className="container">
          <div className="cta-inner reveal">
            <span className="eyebrow">05 · Begin</span>
            <span className="gold-rule" aria-hidden="true" />
            <h2>Step into the post desk.</h2>
            <p>
              Sign in to manage your live posts, draft new entries with cover media, or restore
              archived work from the trash.
            </p>
            <div className="cta-actions">
              {!ready ? null : user ? (
                <Link to="/home" className="btn btn-primary-dark">
                  Open the desk
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary-dark">
                    Create an account
                  </Link>
                  <Link to="/login" className="btn btn-line-dark">
                    Log in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function RequireAuth() {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <p className="status">Loading…</p>;
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          notice: 'Please log in to continue.',
          from: `${location.pathname}${location.search}`,
        }}
      />
    );
  }
  return <Outlet />;
}

export function GuestOnly() {
  const { user, ready } = useAuth();
  if (!ready) return <p className="status">Loading…</p>;
  if (user) return <Navigate to="/home" replace />;
  return <Outlet />;
}
