import { useState } from 'react';

export default function ConfirmButton({ label, confirmLabel, className, onConfirm }) {
  const [armed, setArmed] = useState(false);
  const [pending, setPending] = useState(false);

  async function confirm() {
    setPending(true);
    try {
      await onConfirm();
      setArmed(false);
    } finally {
      setPending(false);
    }
  }

  if (!armed) {
    return (
      <button type="button" className={className} onClick={() => setArmed(true)}>
        {label}
      </button>
    );
  }

  return (
    <span className="confirm">
      <button type="button" className={className} onClick={confirm} disabled={pending}>
        {pending ? 'Working…' : confirmLabel}
      </button>
      <button type="button" className="btn btn-quiet" onClick={() => setArmed(false)} disabled={pending}>
        Cancel
      </button>
    </span>
  );
}
