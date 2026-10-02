import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api, errorLines } from '../api/client';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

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
      navigate('/home');
    } catch (err) {
      setError(err);
      setPending(false);
    }
  }

  return (
    <section className="panel">
      <h1>Log in</h1>
      {location.state?.notice && <p className="notice">{location.state.notice}</p>}
      <form className="form" onSubmit={onSubmit}>
        <Alert error={error} />
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? 'Checking…' : 'Log in'}
        </button>
      </form>
      <p className="fineprint">
        <Link to="/forgot-password">Forgot password?</Link>
        <span> · </span>
        <Link to="/register">Create an account</Link>
      </p>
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
