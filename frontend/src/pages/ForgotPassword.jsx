import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

const GENERIC_SUCCESS = 'If an account exists for that email, a reset link has been sent.';
const GENERIC_ERROR = 'We could not process that request right now. Please try again later.';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);
  const emailRef = useRef(null);
  const alertRef = useRef(null);

  const fieldErrors = error?.errors || {};
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  useEffect(() => {
    if (!error) return;
    const target = fieldErrors.email?.length ? emailRef.current : alertRef.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.focus?.({ preventScroll: true });
    }
  }, [error]);

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setNotice('');
    try {
      const data = await api('/forgot-password', { method: 'POST', auth: false, body: { email } });
      setNotice(data.message || GENERIC_SUCCESS);
    } catch (err) {
      if (err?.status === 422 && err.errors?.email?.length) {
        setError(err);
      } else {
        setError({ message: GENERIC_ERROR, errors: {} });
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="auth-band">
      <div className="container">
        <div className="panel reveal">
          <p className="eyebrow panel-eyebrow">03 · Recovery</p>
          <h1>Reset link</h1>
          <p className="lede">We will email a link that opens back in this app.</p>
          <form className="form" onSubmit={onSubmit}>
            {error && !hasFieldErrors && (
              <div ref={alertRef} tabIndex={-1} className="alert" role="alert">
                <p>{error.message || GENERIC_ERROR}</p>
              </div>
            )}
            {notice && <p className="notice">{notice}</p>}
            <label>
              Email
              <input
                ref={emailRef}
                type="email"
                className={fieldErrors.email?.length ? 'input-error' : undefined}
                aria-invalid={Boolean(fieldErrors.email?.length)}
                aria-describedby={fieldErrors.email?.length ? 'forgot-email-error' : undefined}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              {fieldErrors.email?.length > 0 && (
                <span id="forgot-email-error" className="field-error" role="alert">
                  {fieldErrors.email[0]}
                </span>
              )}
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={pending}>
                {pending ? 'Sending…' : 'Send link'}
              </button>
            </div>
          </form>
          <p className="fineprint">
            <Link to="/login" className="link-editorial">Back to log in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
