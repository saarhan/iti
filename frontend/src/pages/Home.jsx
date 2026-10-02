import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <section className="panel home">
      <p className="eyebrow">Desk</p>
      <h1>Hello, {user?.name}.</h1>
      <p className="lede">Pick up the list, start a post, or look through the trash.</p>
      <div className="shortcut-row">
        <Link to="/posts" className="shortcut">
          <strong>All posts</strong>
          <span>Browse what is live.</span>
        </Link>
        <Link to="/posts/new" className="shortcut">
          <strong>Create</strong>
          <span>Title, description, and an image.</span>
        </Link>
        <Link to="/posts/trashed" className="shortcut">
          <strong>Trashed</strong>
          <span>Restore or delete for good.</span>
        </Link>
      </div>
    </section>
  );
}
