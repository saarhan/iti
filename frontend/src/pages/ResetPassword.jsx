import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { Alert } from './Login';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState(params.get('email') || '');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);
  const token = params.get('token') || '';

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await api('/reset-password', {
        method: 'POST',
        auth: false,
        body: {
          token,
          email,
          password,
          password_confirmation: passwordConfirmation,
        },
      });
      navigate('/login', { state: { notice: 'Password updated. Log in with the new one.' } });
    } catch (err) {
      setError(err);
      setPending(false);
    }
  }

  return (
    <section className="panel">
      <h1>Choose a new password</h1>
      {!token && <p className="alert">This reset link is missing its token.</p>}
      <form className="form" onSubmit={onSubmit}>
        <Alert error={error} />
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          New password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} />
        </label>
        <label>
          Confirm password
          <input type="password" value={passwordConfirmation} onChange={(event) => setPasswordConfirmation(event.target.value)} required minLength={8} />
        </label>
        <button type="submit" className="btn btn-primary" disabled={pending || !token}>
          {pending ? 'Saving…' : 'Update password'}
        </button>
      </form>
      <p className="fineprint"><Link to="/login">Back to log in</Link></p>
    </section>
  );
}
