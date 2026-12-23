import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorLines } from '../api/client';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

async function fetchOwnPostCount(userId) {
  const first = await api('/posts?page=1');
  const firstData = first?.data || [];
  let count = firstData.filter((post) => Number(post.user?.id) === Number(userId)).length;
  const lastPage = first?.meta?.last_page || 1;

  if (lastPage <= 1) {
    return { count, exact: true };
  }

  const maxPages = Math.min(lastPage, 10);
  const pages = Array.from({ length: maxPages - 1 }, (_, index) => index + 2);
  const rest = await Promise.all(pages.map((page) => api(`/posts?page=${page}`)));
  rest.forEach((payload) => {
    const items = payload?.data || [];
    count += items.filter((post) => Number(post.user?.id) === Number(userId)).length;
  });

  return { count, exact: lastPage <= maxPages };
}

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [postCount, setPostCount] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let gone = false;

    api('/user')
      .then((userData) => {
        if (gone) return;
        setProfile(userData);
        fetchOwnPostCount(userData.id)
          .then((result) => {
            if (!gone) setPostCount(result);
          })
          .catch(() => {
            if (!gone) setPostCount({ unavailable: true });
          });
      })
      .catch((err) => {
        if (!gone) setError(err);
      });

    return () => {
      gone = true;
    };
  }, []);

  const lines = errorLines(error);

  if (lines.length) {
    return (
      <section className="band band-beige band-page">
        <div className="container">
          <div className="panel reveal">
            <div className="alert" role="alert">
              {lines.map((line) => <p key={line}>{line}</p>)}
            </div>
            <p className="fineprint">
              <Link to="/home" className="link-editorial">Back to desk</Link>
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (!profile) return <p className="status">Loading…</p>;

  const memberSince = formatDate(profile.created_at);
  const postCountDisplay = postCount === null
    ? '…'
    : postCount.unavailable
      ? '—'
      : `${postCount.count}${postCount.exact ? '' : '+'}`;

  return (
    <>
      <section className="desk-hero">
        <div className="container desk-hero-inner">
          <div>
            <p className="hero-kicker">Account</p>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.email}</p>
          </div>
          <div className="form-actions">
            <Link to="/posts" className="btn btn-line">All posts</Link>
            <Link to="/posts/new" className="btn btn-primary">New post</Link>
          </div>
        </div>
      </section>

      <section className="band band-beige band-page">
        <div className="container">
          <div className="panel post-detail reveal">
            <p className="eyebrow panel-eyebrow">01 · Profile Details</p>
            <h2>Your account</h2>
            <p className="lede">
              Details loaded directly from the authenticated ITI session. Profile editing is not
              currently available because the API exposes a read-only account endpoint.
            </p>

            <dl className="profile-meta-list">
              <div className="profile-meta-item">
                <dt>Name</dt>
                <dd>{profile.name}</dd>
              </div>
              <div className="profile-meta-item">
                <dt>Email</dt>
                <dd>{profile.email}</dd>
              </div>
              {memberSince && (
                <div className="profile-meta-item">
                  <dt>Member since</dt>
                  <dd>{memberSince}</dd>
                </div>
              )}
              <div className="profile-meta-item">
                <dt>Published posts</dt>
                <dd className="profile-stat-num">{postCountDisplay}</dd>
              </div>
            </dl>

            <div className="form-actions">
              <Link to="/posts" className="btn btn-primary">Browse posts</Link>
              <Link to="/home" className="btn btn-quiet">Back to desk</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
