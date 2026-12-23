import { useEffect, useId, useRef, useState } from 'react';
import { errorLines, mediaUrl } from '../api/client';

function formatBytes(bytes) {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function PostForm({
  initial,
  requireImage = false,
  submitLabel,
  onSubmit,
}) {
  const inputId = useId();
  const fileInputRef = useRef(null);
  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(initial?.image_url ? mediaUrl(initial.image_url) : '');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);

  const objectUrlRef = useRef('');

  useEffect(() => () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
  }, []);

  function onFile(event) {
    const next = event.target.files?.[0] || null;
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = '';
    }
    setFile(next);
    if (next) {
      const nextUrl = URL.createObjectURL(next);
      objectUrlRef.current = nextUrl;
      setPreview(nextUrl);
    }
  }

  function removeSelectedFile() {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = '';
    }
    setFile(null);
    setPreview(initial?.image_url ? mediaUrl(initial.image_url) : '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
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

  const fieldErrors = error?.errors || {};
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  const lines = errorLines(error);

  return (
    <form className="form" onSubmit={handleSubmit}>
      {lines.length > 0 && !hasFieldErrors && (
        <div className="alert" role="alert">
          {lines.map((line) => <p key={line}>{line}</p>)}
        </div>
      )}
      <label>
        Title
        <input
          className={fieldErrors.title?.length ? 'input-error' : undefined}
          aria-invalid={Boolean(fieldErrors.title?.length)}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          minLength={3}
        />
        {fieldErrors.title?.length > 0 && (
          <span className="field-error" role="alert">{fieldErrors.title[0]}</span>
        )}
      </label>
      <label>
        Description
        <textarea
          className={fieldErrors.description?.length ? 'input-error' : undefined}
          aria-invalid={Boolean(fieldErrors.description?.length)}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
          minLength={10}
          rows={6}
        />
        {fieldErrors.description?.length > 0 && (
          <span className="field-error" role="alert">{fieldErrors.description[0]}</span>
        )}
      </label>
      <div className="upload-field">
        <label htmlFor={inputId}>
          Cover image {requireImage ? '' : '(optional)'}
        </label>
        <div className={fieldErrors.image?.length ? 'upload-dropzone input-error' : 'upload-dropzone'}>
          <input
            ref={fileInputRef}
            id={inputId}
            className="upload-input"
            type="file"
            accept="image/png,image/jpeg"
            onChange={onFile}
            required={requireImage && !preview}
          />
          <label htmlFor={inputId} className="upload-cta">
            {file ? 'Replace selected image' : preview ? 'Choose a new cover image' : 'Choose cover image'}
          </label>
          <span className="upload-hint">Accepted formats: JPG, PNG · Max size: 2 MB</span>
        </div>
        {file && (
          <div className="upload-meta">
            <span className="upload-meta-name">
              {file.name} ({formatBytes(file.size)})
            </span>
            <button type="button" className="upload-remove" onClick={removeSelectedFile}>
              Remove
            </button>
          </div>
        )}
        {fieldErrors.image?.length > 0 && (
          <span className="field-error" role="alert">{fieldErrors.image[0]}</span>
        )}
      </div>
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
