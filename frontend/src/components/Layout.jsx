import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  async function onLogout() {
    await logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <div className="shell">
      <header className="nav">
        <Link to={user ? '/home' : '/'} className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">ITI</span>
          <span className="brand-name">Post desk</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <div className={open ? 'nav-panel open' : 'nav-panel'}>
          {user && (
            <nav className="nav-links">
              <Link to="/posts" onClick={() => setOpen(false)}>Posts</Link>
              <Link to="/posts/new" onClick={() => setOpen(false)}>Create</Link>
              <Link to="/posts/trashed" onClick={() => setOpen(false)}>Trashed</Link>
            </nav>
          )}
          <div className="nav-end">
            {user ? (
              <>
                <span className="nav-user">{user.name}</span>
                <button type="button" className="btn btn-quiet" onClick={onLogout}>Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}>Log in</Link>
                <Link to="/register" className="btn btn-primary" onClick={() => setOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
