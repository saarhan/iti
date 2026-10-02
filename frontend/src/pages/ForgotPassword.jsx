import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { Alert } from './Login';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setNotice('');
    try {
      const data = await api('/forgot-password', { method: 'POST', auth: false, body: { email } });
      setNotice(data.message);
    } catch (err) {
      setError(err);
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="panel">
      <h1>Reset link</h1>
      <p className="lede">We will email a link that opens back in this app.</p>
      <form className="form" onSubmit={onSubmit}>
        <Alert error={error} />
        {notice && <p className="notice">{notice}</p>}
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? 'Sending…' : 'Send link'}
        </button>
      </form>
      <p className="fineprint"><Link to="/login">Back to log in</Link></p>
    </section>
  );
}
