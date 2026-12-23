import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorLines } from '../api/client';
import { useAuth } from '../auth/AuthContext';
import ConfirmButton from '../components/ConfirmButton';

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function TrashedPosts() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [payload, setPayload] = useState(null);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let gone = false;
    api(`/posts/trashed?page=${page}`)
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
            <p className="hero-kicker">03 · Archive</p>
            <h1>Trashed</h1>
            <p className="lede">Restore soft-deleted entries to the live ledger or remove them permanently.</p>
          </div>
          <Link to="/posts" className="btn btn-line">All posts</Link>
        </div>
      </section>

      <section className="band band-beige band-page">
        <div className="container">
          {notice && <p className="notice">{notice}</p>}
          {lines.length > 0 && (
            <div className="alert">{lines.map((line) => <p key={line}>{line}</p>)}</div>
          )}
          {!payload && !error && <p className="status">Loading…</p>}
          {payload && posts.length === 0 && (
            <div className="empty-state reveal">
              <p>The trash is empty.</p>
              <Link to="/posts" className="btn btn-line-dark">Return to posts</Link>
            </div>
          )}
          {posts.length > 0 && (
            <div className="table-wrap reveal">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Slug</th>
                    <th>Deleted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => {
                    const isOwner = Boolean(user && post.user && Number(user.id) === Number(post.user.id));
                    return (
                    <tr key={post.id}>
                      <td data-label="Title">
                        <strong className="table-row-title">{post.title}</strong>
                      </td>
                      <td data-label="Slug"><span className="slug">{post.slug}</span></td>
                      <td data-label="Deleted">{formatDate(post.deleted_at)}</td>
                      <td data-label="Actions" className="actions">
                        {isOwner ? (
                          <>
                            <button
                              type="button"
                              className="btn btn-line-dark"
                              onClick={async () => {
                                const data = await api(`/posts/${post.slug}/restore`, { method: 'PUT' });
                                setNotice(data.message || 'Post restored successfully.');
                                setRefresh((value) => value + 1);
                              }}
                            >
                              Restore
                            </button>
                            <ConfirmButton
                              label="Delete forever"
                              confirmLabel="Delete forever"
                              title="Permanently delete post?"
                              description={`"${post.title}" and its attached image will be permanently deleted. This action cannot be undone.`}
                              className="btn btn-danger"
                              onConfirm={async () => {
                                const data = await api(`/posts/${post.slug}/force`, { method: 'DELETE' });
                                setNotice(data.message || 'Post permanently deleted.');
                                setRefresh((value) => value + 1);
                              }}
                            />
                          </>
                        ) : (
                          <span className="fineprint">Read-only</span>
                        )}
                      </td>
                    </tr>
                    );
                  })}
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
