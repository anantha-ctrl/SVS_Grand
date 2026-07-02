import { useCallback, useEffect, useRef, useState } from 'react';
import { FiUploadCloud, FiTrash2, FiRotateCcw } from 'react-icons/fi';
import { api } from '../lib/api';
import { images as defaultImages } from '../data/site';

// Fixed-slot manager for Home & Facilities (one image per named slot).
export default function ImageManager({ section, slots, note }) {
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(() => {
    api
      .listImages(section)
      .then((r) => setRows(r.images || []))
      .catch((e) => setError(e.message));
  }, [section]);

  useEffect(() => {
    load();
  }, [load]);

  const bySlot = Object.fromEntries(rows.map((r) => [r.slot, r]));

  const upload = async (slot, label, file) => {
    if (!file) return;
    setError('');
    setBusy(slot);
    try {
      const fd = new FormData();
      fd.append('section', section);
      fd.append('slot', slot);
      fd.append('alt', label);
      fd.append('file', file);
      await api.uploadImage(fd);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy('');
    }
  };

  const remove = async (id, slot) => {
    setBusy(slot);
    try {
      await api.deleteImage(id);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy('');
    }
  };

  return (
    <div>
      {note && <p className="mb-6 text-sm text-mist/60">{note}</p>}
      {error && <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {slots.map(({ slot, label }) => {
          const row = bySlot[slot];
          const preview = row?.url || defaultImages[slot];
          return (
            <div key={slot} className="glass rounded-xl p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy/50">
                {preview ? (
                  <img src={preview} alt={label} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-mist/40">No image</div>
                )}
                {busy === slot && (
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/60">
                    <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-gold" />
                  </div>
                )}
                {!row && (
                  <span className="absolute left-2 top-2 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] uppercase tracking-wide2 text-mist/70">
                    Default
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm font-medium text-white">{label}</p>

              <div className="mt-3 flex gap-2">
                <FileButton
                  onFile={(f) => upload(slot, label, f)}
                  className="flex-1 justify-center"
                >
                  <FiUploadCloud /> {row ? 'Replace' : 'Upload'}
                </FileButton>
                {row && (
                  <button
                    type="button"
                    onClick={() => remove(row.id, slot)}
                    title="Reset to default"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-mist transition-colors hover:border-red-400/50 hover:text-red-300"
                  >
                    <FiRotateCcw />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FileButton({ onFile, children, className = '' }) {
  const ref = useRef(null);
  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className={`inline-flex items-center gap-2 rounded-full bg-blue px-4 py-2.5 text-xs uppercase tracking-wide2 text-white transition-opacity hover:opacity-90 ${className}`}
      >
        {children}
      </button>
      <input
        ref={ref}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) onFile(f);
        }}
      />
    </>
  );
}

// re-export for GalleryManager usage
export { FiTrash2 };
