import { useEffect, useState } from 'react';
import { FiSave, FiCheck } from 'react-icons/fi';
import { api } from '../lib/api';

const FIELDS = [
  { key: 'notify_email', label: 'Enquiry notification email', hint: 'Contact-form submissions are emailed here.', type: 'email', placeholder: 'owner@svsgrand.com' },
  { key: 'contact_address', label: 'Public address', type: 'text', placeholder: 'Racecourse Road, Dindigul…' },
  { key: 'contact_phone', label: 'Public phone', type: 'text', placeholder: '+91 9626625599' },
  { key: 'contact_email', label: 'Public email', type: 'email', placeholder: 'reservations@svsgrand.com' },
  { key: 'contact_whatsapp', label: 'WhatsApp number (with country code)', type: 'text', placeholder: '919626625599' },
];

export default function Settings() {
  const [form, setForm] = useState({});
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getSettings()
      .then((r) => setForm(r))
      .catch((e) => setError(e.message));
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('saving');
    try {
      await api.saveSettings(form);
      setStatus('saved');
      setTimeout(() => setStatus('idle'), 2500);
    } catch (err) {
      setError(err.message);
      setStatus('idle');
    }
  };

  return (
    <form onSubmit={save} className="max-w-lg space-y-5">
      <p className="text-sm text-mist/60">
        These appear live on the public site (address, phone, email, WhatsApp) and control where
        enquiries are emailed.
      </p>

      {FIELDS.map((f) => (
        <div key={f.key} className="glass rounded-xl p-5">
          <label className="mb-1 block text-[11px] uppercase tracking-wide2 text-mist/50">{f.label}</label>
          {f.hint && <p className="mb-2 text-xs text-mist/50">{f.hint}</p>}
          <input
            type={f.type}
            value={form[f.key] ?? ''}
            onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
            placeholder={f.placeholder}
            className="w-full rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-white outline-none focus:border-gold/60"
          />
        </div>
      ))}

      {error && <p className="text-sm text-red-300">{error}</p>}

      <button
        type="submit"
        disabled={status === 'saving'}
        className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs uppercase tracking-wide2 text-ink disabled:opacity-60"
      >
        {status === 'saved' ? <><FiCheck /> Saved</> : <><FiSave /> {status === 'saving' ? 'Saving…' : 'Save Changes'}</>}
      </button>
    </form>
  );
}
