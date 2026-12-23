import { useState } from 'react';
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
            <Alert error={error} />
            <label>
              Name
              <input value={form.name} onChange={setField('name')} required />
            </label>
            <label>
              Email
              <input type="email" value={form.email} onChange={setField('email')} required />
            </label>
            <label>
              Password
              <input type="password" value={form.password} onChange={setField('password')} required minLength={8} />
            </label>
            <label>
              Confirm password
              <input type="password" value={form.password_confirmation} onChange={setField('password_confirmation')} required minLength={8} />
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
