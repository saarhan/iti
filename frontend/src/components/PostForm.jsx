import { useState } from 'react';
import { errorLines, mediaUrl } from '../api/client';

export default function PostForm({
  initial,
  requireImage = false,
  submitLabel,
  onSubmit,
}) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(initial?.image_url ? mediaUrl(initial.image_url) : '');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);

  function onFile(event) {
    const next = event.target.files?.[0] || null;
    setFile(next);
    if (next) {
      setPreview(URL.createObjectURL(next));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const body = new FormData();
    body.append('title', title);
    body.append('description', description);
    if (file) body.append('image', file);

    try {
      await onSubmit(body);
    } catch (err) {
      setError(err);
      setPending(false);
    }
  }

  const lines = errorLines(error);

  return (
    <form className="form" onSubmit={handleSubmit}>
      {lines.length > 0 && (
        <div className="alert" role="alert">
          {lines.map((line) => <p key={line}>{line}</p>)}
        </div>
      )}
      <label>
        Title
        <input value={title} onChange={(event) => setTitle(event.target.value)} required minLength={3} />
      </label>
      <label>
        Description
        <textarea value={description} onChange={(event) => setDescription(event.target.value)} required minLength={10} rows={6} />
      </label>
      <label>
        Image
        <input className="file-input" type="file" accept="image/png,image/jpeg" onChange={onFile} required={requireImage && !preview} />
      </label>
      {preview && (
        <div className="preview-wrap">
          <img className="preview" src={preview} alt="Selected post" />
        </div>
      )}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
