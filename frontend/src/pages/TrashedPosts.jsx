import { useEffect, useState } from 'react';
import { api, errorLines } from '../api/client';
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
    <section>
      <header className="page-head">
        <h1>Trashed</h1>
      </header>
      {notice && <p className="notice">{notice}</p>}
      {lines.length > 0 && (
        <div className="alert">{lines.map((line) => <p key={line}>{line}</p>)}</div>
      )}
      {!payload && !error && <p className="status">Loading…</p>}
      {payload && posts.length === 0 && <p className="status">The trash is empty.</p>}
      {posts.length > 0 && (
        <div className="table-wrap">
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
              {posts.map((post) => (
                <tr key={post.id}>
                  <td data-label="Title"><strong>{post.title}</strong></td>
                  <td data-label="Slug"><span className="slug">{post.slug}</span></td>
                  <td data-label="Deleted">{formatDate(post.deleted_at)}</td>
                  <td data-label="Actions" className="actions">
                    <button
                      type="button"
                      className="btn btn-line"
                      onClick={async () => {
                        const data = await api(`/posts/${post.id}/restore`, { method: 'PUT' });
                        setNotice(data.message || 'Post restored successfully.');
                        setRefresh((value) => value + 1);
                      }}
                    >
                      Restore
                    </button>
                    <ConfirmButton
                      label="Delete forever"
                      confirmLabel="Delete forever"
                      className="btn btn-danger"
                      onConfirm={async () => {
                        const data = await api(`/posts/${post.id}/force`, { method: 'DELETE' });
                        setNotice(data.message || 'Post permanently deleted.');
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
          <span>{meta.current_page} / {meta.last_page}</span>
          <button type="button" className="btn btn-quiet" disabled={meta.current_page >= meta.last_page} onClick={() => setPage((value) => value + 1)}>Next</button>
        </div>
      )}
    </section>
  );
}
