// Thin API client. Base is '' (same-origin); in dev, Vite proxies /api.
const BASE = import.meta.env.VITE_API_BASE || '';

async function request(path, { method = 'GET', body, form } = {}) {
  const opts = { method, credentials: 'include', headers: {} };
  if (form) {
    opts.body = form; // FormData — let the browser set the boundary
  } else if (body !== undefined) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(`${BASE}/api/${path}`, opts);
  let data = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  // auth
  me: () => request('auth/me.php'),
  login: (username, password) => request('auth/login.php', { method: 'POST', body: { username, password } }),
  logout: () => request('auth/logout.php', { method: 'POST' }),

  // images
  listImages: (section) => request(`images/list.php?section=${encodeURIComponent(section)}`),
  uploadImage: (form) => request('images/upload.php', { method: 'POST', form }),
  deleteImage: (id) => request('images/delete.php', { method: 'POST', body: { id } }),
  reorderImages: (order) => request('images/reorder.php', { method: 'POST', body: { order } }),

  // settings
  getSettings: () => request('settings/get.php'),
  saveSettings: (payload) => request('settings/save.php', { method: 'POST', body: payload }),

  // enquiries
  listEnquiries: () => request('enquiries/list.php'),

  // public
  content: () => request('content.php'),
  contact: (payload) => request('contact.php', { method: 'POST', body: payload }),
};
