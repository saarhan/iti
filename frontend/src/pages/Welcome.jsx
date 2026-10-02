import { Link, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Welcome() {
  const { user, ready } = useAuth();

  return (
    <section className="hero">
      <p className="eyebrow">ITI</p>
      <h1>The post desk for everything you publish.</h1>
      <p className="lede">
        Write a post, keep the image with it, and pull it back from the trash when you need it.
      </p>
      <div className="hero-actions">
        {!ready ? null : user ? (
          <Link to="/home" className="btn btn-primary">Open the desk</Link>
        ) : (
          <>
            <Link to="/login" className="btn btn-primary">Log in</Link>
            <Link to="/register" className="btn btn-line">Create an account</Link>
          </>
        )}
      </div>
    </section>
  );
}

export function RequireAuth() {
  const { user, ready } = useAuth();
  if (!ready) return <p className="status">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export function GuestOnly() {
  const { user, ready } = useAuth();
  if (!ready) return <p className="status">Loading…</p>;
  if (user) return <Navigate to="/home" replace />;
  return <Outlet />;
}
