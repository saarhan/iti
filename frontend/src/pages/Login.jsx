import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { api, errorLines } from '../api/client';
import { useAuth } from '../auth/AuthContext';

function safeNextPath(value) {
  if (!value || typeof value !== 'string') return '/home';
  return value.startsWith('/') && !value.startsWith('//') ? value : '/home';
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);
  const fieldRefs = useRef({});
  const alertRef = useRef(null);

  const requestedFrom = location.state?.from || params.get('from');
  const notice = location.state?.notice || (requestedFrom ? 'Please log in to continue.' : '');

  const fieldErrors = error?.errors || {};
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  useEffect(() => {
    if (!error) return;
    const order = ['email', 'password'];
    const firstKey = order.find((key) => fieldErrors[key]?.length);
    const target = firstKey ? fieldRefs.current[firstKey] : alertRef.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.focus?.({ preventScroll: true });
    }
  }, [error]);

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const data = await api('/login', {
        method: 'POST',
        auth: false,
        body: { email, password },
      });
      login(data.token, data.user);
      navigate(safeNextPath(requestedFrom), { replace: true });
    } catch (err) {
      setError(err);
      setPending(false);
    }
  }

  return (
    <section className="auth-band">
      <div className="container">
        <div className="panel reveal">
          <p className="eyebrow panel-eyebrow">01 · Access</p>
          <h1>Log in</h1>
          <p className="lede">Enter your credentials to open the post desk.</p>
          {notice && <p className="notice">{notice}</p>}
          <form className="form" onSubmit={onSubmit}>
            {error && !hasFieldErrors && (
              <div ref={alertRef} tabIndex={-1}>
                <Alert error={error} />
              </div>
            )}
            <label>
              Email
              <input
                ref={(el) => { fieldRefs.current.email = el; }}
                type="email"
                className={fieldErrors.email?.length ? 'input-error' : undefined}
                aria-invalid={Boolean(fieldErrors.email?.length)}
                aria-describedby={fieldErrors.email?.length ? 'login-email-error' : undefined}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              {fieldErrors.email?.length > 0 && (
                <span id="login-email-error" className="field-error" role="alert">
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
                aria-describedby={fieldErrors.password?.length ? 'login-password-error' : undefined}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              {fieldErrors.password?.length > 0 && (
                <span id="login-password-error" className="field-error" role="alert">
                  {fieldErrors.password[0]}
                </span>
              )}
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={pending}>
                {pending ? 'Checking…' : 'Log in'}
              </button>
            </div>
          </form>
          <p className="fineprint">
            <Link to="/forgot-password" className="link-editorial">Forgot password?</Link>
            <span> · </span>
            <Link to="/register" className="link-editorial">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Alert({ error }) {
  const lines = errorLines(error);
  if (!lines.length) return null;
  return (
    <div className="alert" role="alert">
      {lines.map((line) => <p key={line}>{line}</p>)}
    </div>
  );
}
