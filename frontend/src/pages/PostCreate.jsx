import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import PostForm from '../components/PostForm';

export default function PostCreate() {
  const navigate = useNavigate();

  return (
    <>
      <section className="desk-hero">
        <div className="container desk-hero-inner">
          <div>
            <p className="hero-kicker">02 · Compose</p>
            <h1>New post</h1>
            <p className="lede">Draft a title, write the description, and attach a cover image.</p>
          </div>
          <Link to="/posts" className="btn btn-line">Back to posts</Link>
        </div>
      </section>

      <section className="band band-beige band-page">
        <div className="container">
          <div className="panel post-detail reveal">
            <p className="eyebrow panel-eyebrow">Draft Details</p>
            <PostForm
              requireImage
              submitLabel="Create"
              onSubmit={async (body) => {
                await api('/posts', { method: 'POST', body });
                navigate('/posts', { state: { notice: 'Post created successfully!' } });
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
