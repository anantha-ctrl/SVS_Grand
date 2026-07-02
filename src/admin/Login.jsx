import { useState } from 'react';
import { FiLock, FiUser } from 'react-icons/fi';
import { api } from '../lib/api';
import { brand } from '../data/site';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const r = await api.login(username, password);
      onLogin(r.user);
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-theme="dark" className="flex min-h-screen items-center justify-center bg-ink px-6">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <form
        onSubmit={submit}
        className="glass-strong relative w-full max-w-sm rounded-2xl p-8 shadow-luxe"
      >
        <div className="flex flex-col items-center text-center">
          <img src={brand.logo} alt="" className="h-16 w-16" />
          <h1 className="mt-4 font-serif text-2xl text-white">
            SVS <span className="text-gold">GRAND</span>
          </h1>
          <p className="mt-1 text-[11px] uppercase tracking-luxe text-mist/60">Admin Panel</p>
        </div>

        <div className="mt-8 space-y-4">
          <label className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 focus-within:border-gold/60">
            <FiUser className="text-mist/60" />
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              autoComplete="username"
              className="w-full bg-transparent text-white outline-none placeholder:text-mist/40"
            />
          </label>
          <label className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 focus-within:border-gold/60">
            <FiLock className="text-mist/60" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              autoComplete="current-password"
              className="w-full bg-transparent text-white outline-none placeholder:text-mist/40"
            />
          </label>
        </div>

        {error && <p className="mt-4 text-sm text-red-300">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="mt-6 w-full rounded-full bg-gold py-3 text-xs uppercase tracking-wide2 text-ink transition-opacity disabled:opacity-60"
        >
          {busy ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
