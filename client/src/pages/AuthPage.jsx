import { useState } from 'react';
import { api } from '../api/index.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage() {
  const { login } = useAuth();
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      const body = Object.fromEntries(new FormData(e.target));
      login(await api(isNew ? '/auth/register' : '/auth/login', { body }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <form onSubmit={submit}>
        <h1>{isNew ? 'Create your account' : 'Log in to chat'}</h1>
        {isNew && <input name="name" placeholder="Name" maxLength={30} required />}
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" minLength={6} required />
        {error && <p className="error">{error}</p>}
        <button disabled={busy}>{isNew ? 'Create account' : 'Log in'}</button>
        <button type="button" className="link" onClick={() => { setIsNew(!isNew); setError(''); }}>
          {isNew ? 'I already have an account' : 'Create a new account'}
        </button>
      </form>
    </main>
  );
}
