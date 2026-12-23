import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <section className="desk-hero">
        <div className="container desk-hero-inner">
          <div>
            <p className="hero-kicker">Desk</p>
            <h1>Hello, {user?.name}.</h1>
            <p className="lede">
              Pick up the list, start a post, or look through the trash.
            </p>
          </div>
          <Link to="/posts/new" className="btn btn-primary">
            New post
          </Link>
        </div>
      </section>

      <section className="band band-beige">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-num">01</span>
            <div className="section-title-group">
              <p className="eyebrow">Workspace</p>
              <h2>Where would you like to work?</h2>
              <p className="section-lead">
                Move between published entries, fresh drafts, and the soft-delete shelf.
              </p>
            </div>
          </div>

          <div className="shortcut-grid">
            <Link to="/posts" className="shortcut-card reveal" style={{ '--reveal-delay': '0s' }}>
              <span className="card-index">01</span>
              <strong>All posts</strong>
              <span>Browse what is live.</span>
              <span className="shortcut-arrow">Open ledger →</span>
            </Link>

            <Link to="/posts/new" className="shortcut-card reveal" style={{ '--reveal-delay': '0.1s' }}>
              <span className="card-index">02</span>
              <strong>Create</strong>
              <span>Title, description, and an image.</span>
              <span className="shortcut-arrow">Start draft →</span>
            </Link>

            <Link to="/posts/trashed" className="shortcut-card reveal" style={{ '--reveal-delay': '0.2s' }}>
              <span className="card-index">03</span>
              <strong>Trashed</strong>
              <span>Restore or delete for good.</span>
              <span className="shortcut-arrow">Open trash →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
