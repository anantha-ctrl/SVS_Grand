import { useEffect, useState } from 'react';
import { FiRefreshCw, FiPhone, FiMail } from 'react-icons/fi';
import { api } from '../lib/api';

export default function Enquiries() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    api
      .listEnquiries()
      .then((r) => setRows(r.enquiries || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-mist/60">Contact-form submissions (newest first).</p>
        <button
          onClick={load}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-wide2 text-mist hover:border-gold/50 hover:text-gold"
        >
          <FiRefreshCw className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}

      {!loading && rows.length === 0 ? (
        <p className="text-sm text-mist/50">No enquiries yet.</p>
      ) : (
        <div className="space-y-4">
          {rows.map((r) => (
            <div key={r.id} className="glass rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-serif text-lg text-white">{r.name}</p>
                <span className="text-xs text-mist/50">{new Date(r.created_at.replace(' ', 'T')).toLocaleString()}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-mist/70">
                <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1.5 hover:text-gold">
                  <FiPhone /> {r.phone}
                </a>
                <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1.5 hover:text-gold">
                  <FiMail /> {r.email}
                </a>
              </div>
              <p className="mt-3 whitespace-pre-line border-t border-white/10 pt-3 text-sm text-mist/80">{r.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
