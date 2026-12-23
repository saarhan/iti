import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, errorLines, mediaUrl } from '../api/client';
import { useAuth } from '../auth/AuthContext';
import ConfirmButton from '../components/ConfirmButton';

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function PostShow() {
  const { user } = useAuth();
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let gone = false;
    api(`/posts/${slug}`)
      .then((data) => {
        if (!gone) setPost(data.data);
      })
      .catch((err) => {
        if (!gone) setError(err);
      });
    return () => {
      gone = true;
    };
  }, [slug]);

  const lines = errorLines(error);

  if (lines.length) {
    return (
      <section className="band band-beige band-page">
        <div className="container">
          <div className="panel reveal">
            <div className="alert">{lines.map((line) => <p key={line}>{line}</p>)}</div>
            <p className="fineprint">
              <Link to="/posts" className="link-editorial">Back to posts</Link>
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (!post) return <p className="status">Loading…</p>;

  const isOwner = Boolean(user && post.user && Number(user.id) === Number(post.user.id));

  return (
    <>
      <section className="desk-hero">
        <div className="container desk-hero-inner">
          <div>
            <p className="hero-kicker">Entry · {post.user?.name || 'Unknown'}</p>
            <h1>{post.title}</h1>
            <p className="lede">{formatDate(post.created_at)}</p>
          </div>
          {isOwner && <Link to={`/posts/${post.slug}/edit`} className="btn btn-primary">Edit</Link>}
        </div>
      </section>

      <section className="band band-beige band-page">
        <div className="container">
          <article className="panel post-detail reveal">
            {post.image_url ? (
              <div className="cover-wrap">
                <img className="cover" src={mediaUrl(post.image_url)} alt="" />
              </div>
            ) : (
              <div className="cover-wrap">
                <div className="cover-placeholder">
                  <span>ITI Post Desk</span>
                  <strong>No cover image attached</strong>
                </div>
              </div>
            )}
            <div className="post-meta-row">
              <p className="eyebrow">{post.user?.name || 'Unknown'}</p>
              <p className="fineprint">{formatDate(post.created_at)}</p>
            </div>
            <h1>{post.title}</h1>
            <p className="slug">/{post.slug}</p>
            <p className="description">{post.description}</p>
            <div className="form-actions">
              {isOwner && (
                <>
                  <Link to={`/posts/${post.slug}/edit`} className="btn btn-primary">Edit</Link>
                  <ConfirmButton
                    label="Delete"
                    confirmLabel="Move to trash"
                    title="Move post to trash?"
                    description={`"${post.title}" will be removed from the live ledger. You can restore it later from Trashed.`}
                    className="btn btn-danger"
                    onConfirm={async () => {
                      await api(`/posts/${post.slug}`, { method: 'DELETE' });
                      navigate('/posts', { state: { notice: 'Post deleted successfully.' } });
                    }}
                  />
                </>
              )}
              <Link to="/posts" className="btn btn-quiet">Back</Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
