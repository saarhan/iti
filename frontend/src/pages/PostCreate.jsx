import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import PostForm from '../components/PostForm';

export default function PostCreate() {
  const navigate = useNavigate();

  return (
    <section className="panel">
      <h1>New post</h1>
      <PostForm
        requireImage
        submitLabel="Create"
        onSubmit={async (body) => {
          await api('/posts', { method: 'POST', body });
          navigate('/posts', { state: { notice: 'Post created successfully!' } });
        }}
      />
    </section>
  );
}
