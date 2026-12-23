import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { errorLines } from '../api/client';

export default function ConfirmButton({
  label,
  confirmLabel,
  title,
  description = 'Please confirm this action before continuing.',
  className,
  onConfirm,
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus();

    function onKeyDown(event) {
      if (event.key === 'Escape' && !pending) {
        setOpen(false);
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, pending]);

  async function confirm() {
    setPending(true);
    setError(null);
    try {
      await onConfirm();
      setOpen(false);
    } catch (err) {
      setError(err);
    } finally {
      setPending(false);
    }
  }

  const lines = errorLines(error);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
      >
        {label}
      </button>

      {open &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget && !pending) {
                setOpen(false);
              }
            }}
          >
            <div
              className="modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="confirm-modal-title"
              aria-describedby="confirm-modal-desc"
            >
              <p className="eyebrow">Confirmation</p>
              <h2 id="confirm-modal-title">{title || confirmLabel || label}</h2>
              <p id="confirm-modal-desc">{description}</p>
              {lines.length > 0 && (
                <div className="alert" role="alert">
                  {lines.map((line) => <p key={line}>{line}</p>)}
                </div>
              )}
              <div className="modal-actions">
                <button
                  ref={cancelRef}
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => setOpen(false)}
                  disabled={pending}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className={className}
                  onClick={confirm}
                  disabled={pending}
                >
                  {pending ? 'Working…' : confirmLabel}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
