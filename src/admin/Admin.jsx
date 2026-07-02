import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import Login from './Login';
import Dashboard from './Dashboard';

// Self-contained admin area (no public chrome). Session-gated.
export default function Admin() {
  const [auth, setAuth] = useState(null); // null = checking, false = out, true = in
  const [user, setUser] = useState(null);

  useEffect(() => {
    api
      .me()
      .then((r) => {
        setAuth(!!r.authenticated);
        setUser(r.user || null);
      })
      .catch(() => setAuth(false));
  }, []);

  if (auth === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink">
        <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/10 border-t-gold" />
      </div>
    );
  }

  if (!auth) {
    return (
      <Login
        onLogin={(u) => {
          setUser(u);
          setAuth(true);
        }}
      />
    );
  }

  return <Dashboard user={user} onLogout={() => setAuth(false)} />;
}
