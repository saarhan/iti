import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../auth/AuthContext';
import { Alert } from './Login';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);
  const fieldRefs = useRef({});
  const alertRef = useRef(null);

  const fieldErrors = error?.errors || {};
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  useEffect(() => {
    if (!error) return;
    const order = ['name', 'email', 'password', 'password_confirmation'];
    const firstKey = order.find((key) => fieldErrors[key]?.length);
    const target = firstKey ? fieldRefs.current[firstKey] : alertRef.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.focus?.({ preventScroll: true });
    }
  }, [error]);

  function setField(key) {
    return (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const data = await api('/register', { method: 'POST', auth: false, body: form });
      login(data.token, data.user);
      navigate('/home');
    } catch (err) {
      setError(err);
      setPending(false);
    }
  }

  return (
    <section className="auth-band">
      <div className="container">
        <div className="panel reveal">
          <p className="eyebrow panel-eyebrow">02 · Membership</p>
          <h1>Create an account</h1>
          <p className="lede">Set up your private workspace for drafting and archiving posts.</p>
          <form className="form" onSubmit={onSubmit}>
            {error && !hasFieldErrors && (
              <div ref={alertRef} tabIndex={-1}>
                <Alert error={error} />
              </div>
            )}
            <label>
              Name
              <input
                ref={(el) => { fieldRefs.current.name = el; }}
                className={fieldErrors.name?.length ? 'input-error' : undefined}
                aria-invalid={Boolean(fieldErrors.name?.length)}
                aria-describedby={fieldErrors.name?.length ? 'register-name-error' : undefined}
                value={form.name}
                onChange={setField('name')}
                required
              />
              {fieldErrors.name?.length > 0 && (
                <span id="register-name-error" className="field-error" role="alert">
                  {fieldErrors.name[0]}
                </span>
              )}
            </label>
            <label>
              Email
              <input
                ref={(el) => { fieldRefs.current.email = el; }}
                type="email"
                className={fieldErrors.email?.length ? 'input-error' : undefined}
                aria-invalid={Boolean(fieldErrors.email?.length)}
                aria-describedby={fieldErrors.email?.length ? 'register-email-error' : undefined}
                value={form.email}
                onChange={setField('email')}
                required
              />
              {fieldErrors.email?.length > 0 && (
                <span id="register-email-error" className="field-error" role="alert">
                  {fieldErrors.email[0]}
                </span>
              )}
            </label>
            <label>
              Password
              <input
                ref={(el) => { fieldRefs.current.password = el; }}
                type="password"
                className={fieldErrors.password?.length ? 'input-error' : undefined}
                aria-invalid={Boolean(fieldErrors.password?.length)}
                aria-describedby={fieldErrors.password?.length ? 'register-password-error' : undefined}
                value={form.password}
                onChange={setField('password')}
                required
                minLength={8}
              />
              {fieldErrors.password?.length > 0 && (
                <span id="register-password-error" className="field-error" role="alert">
                  {fieldErrors.password[0]}
                </span>
              )}
            </label>
            <label>
              Confirm password
              <input
                ref={(el) => { fieldRefs.current.password_confirmation = el; }}
                type="password"
                className={fieldErrors.password_confirmation?.length ? 'input-error' : undefined}
                aria-invalid={Boolean(fieldErrors.password_confirmation?.length)}
                aria-describedby={fieldErrors.password_confirmation?.length ? 'register-password-confirmation-error' : undefined}
                value={form.password_confirmation}
                onChange={setField('password_confirmation')}
                required
                minLength={8}
              />
              {fieldErrors.password_confirmation?.length > 0 && (
                <span id="register-password-confirmation-error" className="field-error" role="alert">
                  {fieldErrors.password_confirmation[0]}
                </span>
              )}
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={pending}>
                {pending ? 'Creating…' : 'Register'}
              </button>
            </div>
          </form>
          <p className="fineprint">
            <Link to="/login" className="link-editorial">Already registered? Log in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
