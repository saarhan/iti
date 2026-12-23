import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    function updateProgress() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0;
        document.documentElement.style.setProperty('--scroll-progress', String(ratio));
        ticking = false;
      });
    }
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [location.pathname]);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('js-anim');

    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    const counterEls = Array.from(document.querySelectorAll('[data-count]'));

    function runCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.count || '0');
      const suffix = el.dataset.suffix || '';
      if (prefersReduced || target === 0) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 1100;
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    }

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach((el) => el.classList.add('in-view'));
      counterEls.forEach(runCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('in-view');
          if (el.hasAttribute('data-count')) {
            runCounter(el);
          }
          el.querySelectorAll?.('[data-count]').forEach(runCounter);
          observer.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    );

    revealEls.forEach((el) => observer.observe(el));
    counterEls.forEach((el) => observer.observe(el));

    const mutations =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver((records) => {
            records.forEach((record) => {
              record.addedNodes.forEach((node) => {
                if (node.nodeType !== 1) return;
                if (node.matches?.('.reveal, [data-count]')) {
                  observer.observe(node);
                }
                node.querySelectorAll?.('.reveal, [data-count]').forEach((child) => {
                  observer.observe(child);
                });
              });
            });
          })
        : null;

    mutations?.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations?.disconnect();
      observer.disconnect();
    };
  }, [location.pathname, user]);

  async function onLogout() {
    await logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <div className="site">
      <div className="scroll-progress" aria-hidden="true" />

      <header className="nav-bar">
        <div className="nav-inner">
          <Link to={user ? '/home' : '/'} className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">ITI</span>
            <span className="brand-copy">
              <span className="brand-name">Post Desk</span>
              <span className="brand-sub">Editorial Archive</span>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label="Toggle navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>

          <div id="primary-nav" className={open ? 'nav-panel open' : 'nav-panel'}>
            <nav className="nav-links" aria-label="Primary">
              {user ? (
                <>
                  <NavLink to="/home" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                    Desk
                  </NavLink>
                  <NavLink to="/posts" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                    Posts
                  </NavLink>
                  <NavLink to="/posts/new" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                    Create
                  </NavLink>
                  <NavLink to="/posts/trashed" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                    Trashed
                  </NavLink>
                  <NavLink to="/profile" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                    Profile
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                    Overview
                  </NavLink>
                  <a href="#features" className="nav-link" onClick={() => setOpen(false)}>
                    Features
                  </a>
                  <a href="#workflow" className="nav-link" onClick={() => setOpen(false)}>
                    Workflow
                  </a>
                </>
              )}
            </nav>

            <div className="nav-end">
              {user ? (
                <>
                  <Link to="/profile" className="nav-user link-editorial">
                    {user.name}
                  </Link>
                  <button type="button" className="btn btn-quiet" onClick={onLogout}>
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                    Log in
                  </NavLink>
                  <Link to="/register" className="btn btn-primary" onClick={() => setOpen(false)}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to={user ? '/home' : '/'} className="brand">
                <span className="brand-mark">ITI</span>
                <span className="brand-copy">
                  <span className="brand-name">Post Desk</span>
                  <span className="brand-sub">Editorial Archive</span>
                </span>
              </Link>
              <p className="footer-desc">
                A quiet, structured publishing desk for composing posts, keeping media attached, and
                restoring archived entries with confidence.
              </p>
            </div>

            <div>
              <p className="footer-heading">Workspace</p>
              <ul className="footer-links">
                <li><Link to="/" className="link-editorial">Overview</Link></li>
                {user ? (
                  <>
                    <li><Link to="/home" className="link-editorial">Desk Home</Link></li>
                    <li><Link to="/posts" className="link-editorial">All Posts</Link></li>
                    <li><Link to="/posts/new" className="link-editorial">Create Post</Link></li>
                    <li><Link to="/posts/trashed" className="link-editorial">Trashed Posts</Link></li>
                  </>
                ) : (
                  <>
                    <li><a href="/#features" className="link-editorial">Features</a></li>
                    <li><a href="/#workflow" className="link-editorial">Workflow</a></li>
                  </>
                )}
              </ul>
            </div>

            <div>
              <p className="footer-heading">{user ? 'Session' : 'Account'}</p>
              <ul className="footer-links">
                {user ? (
                  <>
                    <li className="footer-user">{user.name}</li>
                    <li><Link to="/profile" className="link-editorial">Profile</Link></li>
                    <li>
                      <button type="button" className="footer-link-btn link-editorial" onClick={onLogout}>
                        Log out
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li><Link to="/login" className="link-editorial">Log in</Link></li>
                    <li><Link to="/register" className="link-editorial">Create account</Link></li>
                    <li><Link to="/forgot-password" className="link-editorial">Reset password</Link></li>
                  </>
                )}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>ITI Post Desk</span>
            <span>Laravel Sanctum · React SPA</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
