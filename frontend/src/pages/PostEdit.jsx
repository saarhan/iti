import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, errorLines } from '../api/client';
import { useAuth } from '../auth/AuthContext';
import PostForm from '../components/PostForm';

export default function PostEdit() {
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

  if (user && post.user && Number(user.id) !== Number(post.user.id)) {
    return (
      <section className="band band-beige band-page">
        <div className="container">
          <div className="panel reveal">
            <div className="alert" role="alert"><p>You are not authorized to edit this post.</p></div>
            <p className="fineprint">
              <Link to="/posts" className="link-editorial">Back to posts</Link>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="desk-hero">
        <div className="container desk-hero-inner">
          <div>
            <p className="hero-kicker">Revise</p>
            <h1>Edit post</h1>
            <p className="lede">Update copy or replace the cover image for this entry.</p>
          </div>
          <Link to="/posts" className="btn btn-line">Cancel</Link>
        </div>
      </section>

      <section className="band band-beige band-page">
        <div className="container">
          <div className="panel post-detail reveal">
            <p className="eyebrow panel-eyebrow">Revision</p>
            <PostForm
              key={post.id}
              initial={post}
              submitLabel="Update"
              onSubmit={async (body) => {
                await api(`/posts/${post.slug}`, { method: 'POST', body });
                navigate('/posts', { state: { notice: 'Post updated successfully!' } });
              }}
            />
            <p className="fineprint">
              <Link to="/posts" className="link-editorial">Cancel</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
