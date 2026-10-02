import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, errorLines } from '../api/client';
import PostForm from '../components/PostForm';

export default function PostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let gone = false;
    api(`/posts/${id}`)
      .then((data) => {
        if (!gone) setPost(data.data);
      })
      .catch((err) => {
        if (!gone) setError(err);
      });
    return () => {
      gone = true;
    };
  }, [id]);

  const lines = errorLines(error);

  if (lines.length) {
    return (
      <section className="panel">
        <div className="alert">{lines.map((line) => <p key={line}>{line}</p>)}</div>
        <Link to="/posts">Back to posts</Link>
      </section>
    );
  }

  if (!post) return <p className="status">Loading…</p>;

  return (
    <section className="panel">
      <h1>Edit post</h1>
      <PostForm
        key={post.id}
        initial={post}
        submitLabel="Update"
        onSubmit={async (body) => {
          await api(`/posts/${post.id}`, { method: 'POST', body });
          navigate('/posts', { state: { notice: 'Post updated successfully!' } });
        }}
      />
      <p className="fineprint"><Link to="/posts">Cancel</Link></p>
    </section>
  );
}
