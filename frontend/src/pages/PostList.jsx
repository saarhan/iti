import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api, errorLines, mediaUrl } from '../api/client';
import ConfirmButton from '../components/ConfirmButton';

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function PostList() {
  const location = useLocation();
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [payload, setPayload] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let gone = false;
    api(`/posts?page=${page}`)
      .then((data) => {
        if (!gone) setPayload(data);
      })
      .catch((err) => {
        if (!gone) setError(err);
      });
    return () => {
      gone = true;
    };
  }, [page, refresh]);

  const posts = payload?.data || [];
  const meta = payload?.meta;
  const lines = errorLines(error);

  return (
    <>
      <section className="desk-hero">
        <div className="container desk-hero-inner">
          <div>
            <p className="hero-kicker">01 · Ledger</p>
            <h1>Posts</h1>
            <p className="lede">Every live entry, its cover image, author, and publishing date.</p>
          </div>
          <Link to="/posts/new" className="btn btn-primary">New post</Link>
        </div>
      </section>

      <section className="band band-beige band-page">
        <div className="container">
          {location.state?.notice && <p className="notice">{location.state.notice}</p>}
          {lines.length > 0 && (
            <div className="alert">{lines.map((line) => <p key={line}>{line}</p>)}</div>
          )}
          {!payload && !error && <p className="status">Loading…</p>}
          {payload && posts.length === 0 && (
            <div className="empty-state reveal">
              <p>No posts yet.</p>
              <Link to="/posts/new" className="btn btn-primary-dark">Create your first post</Link>
            </div>
          )}
          {posts.length > 0 && (
            <div className="table-wrap reveal">
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id}>
                      <td data-label="Image">
                        {post.image_url ? (
                          <span className="thumb-wrap">
                            <img className="thumb" src={mediaUrl(post.image_url)} alt="" />
                          </span>
                        ) : '—'}
                      </td>
                      <td data-label="Title">
                        <strong className="table-row-title">{post.title}</strong>
                        <span className="slug">{post.slug}</span>
                      </td>
                      <td data-label="Author">{post.user?.name || 'Unknown'}</td>
                      <td data-label="Created">{formatDate(post.created_at)}</td>
                      <td data-label="Actions" className="actions">
                        <Link to={`/posts/${post.id}`} className="link-editorial">View</Link>
                        <Link to={`/posts/${post.id}/edit`} className="link-editorial">Edit</Link>
                        <ConfirmButton
                          label="Delete"
                          confirmLabel="Delete this post"
                          className="btn btn-danger"
                          onConfirm={async () => {
                            await api(`/posts/${post.id}`, { method: 'DELETE' });
                            setRefresh((value) => value + 1);
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {meta && meta.last_page > 1 && (
            <div className="pager">
              <button type="button" className="btn btn-quiet" disabled={meta.current_page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
              <span className="pager-count">{meta.current_page} / {meta.last_page}</span>
              <button type="button" className="btn btn-quiet" disabled={meta.current_page >= meta.last_page} onClick={() => setPage((value) => value + 1)}>Next</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
