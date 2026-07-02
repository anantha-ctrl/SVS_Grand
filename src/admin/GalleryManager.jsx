import { useEffect, useState } from 'react';
import { FiTrash2, FiChevronUp, FiChevronDown, FiUploadCloud } from 'react-icons/fi';
import { api } from '../lib/api';
import { galleryFilters } from '../data/site';
import { FileButton } from './ImageManager';

const categories = galleryFilters.filter((f) => f !== 'All');

export default function GalleryManager() {
  const [rows, setRows] = useState([]);
  const [category, setCategory] = useState(categories[0]);
  const [alt, setAlt] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = () =>
    api
      .listImages('gallery')
      .then((r) => setRows(r.images || []))
      .catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const upload = async (file) => {
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('section', 'gallery');
      fd.append('category', category);
      fd.append('alt', alt || 'SVS Grand');
      fd.append('file', file);
      await api.uploadImage(fd);
      setAlt('');
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    setError('');
    try {
      await api.deleteImage(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const move = async (index, dir) => {
    const next = [...rows];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setRows(next); // optimistic
    try {
      await api.reorderImages(next.map((r) => r.id));
    } catch (e) {
      setError(e.message);
      load();
    }
  };

  return (
    <div>
      {error && <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}

      {/* Add new */}
      <div className="glass mb-8 flex flex-wrap items-end gap-4 rounded-xl p-5">
        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-wide2 text-mist/50">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-white/15 bg-navy px-3 py-2.5 text-sm text-white outline-none focus:border-gold/60"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-[200px] flex-1">
          <label className="mb-1 block text-[11px] uppercase tracking-wide2 text-mist/50">Caption (alt text)</label>
          <input
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder="e.g. Deluxe suite at dusk"
            className="w-full rounded-lg border border-white/15 bg-white/[0.03] px-3 py-2.5 text-sm text-white outline-none focus:border-gold/60"
          />
        </div>
        <FileButton onFile={upload}>
          <FiUploadCloud /> {busy ? 'Uploading…' : 'Add Image'}
        </FileButton>
      </div>

      {rows.length === 0 ? (
        <p className="text-sm text-mist/50">No gallery images yet. Add some above — they’ll appear on the public Gallery page.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r, i) => (
            <div key={r.id} className="glass overflow-hidden rounded-xl">
              <div className="relative aspect-[4/3]">
                <img src={r.url} alt={r.alt} className="h-full w-full object-cover" />
                <span className="absolute left-2 top-2 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] uppercase tracking-wide2 text-gold">
                  {r.category}
                </span>
                <span className="absolute right-2 top-2 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] text-mist/70">
                  #{i + 1}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <p className="truncate text-xs text-mist/70">{r.alt}</p>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    title="Move up"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-mist disabled:opacity-30 hover:text-gold"
                  >
                    <FiChevronUp />
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === rows.length - 1}
                    title="Move down"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-mist disabled:opacity-30 hover:text-gold"
                  >
                    <FiChevronDown />
                  </button>
                  <button
                    onClick={() => remove(r.id)}
                    title="Delete"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-mist hover:border-red-400/50 hover:text-red-300"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
