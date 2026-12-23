const API = import.meta.env.VITE_API_URL || window.location.origin;

export function mediaUrl(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url, API);
    const target = new URL(API);
    parsed.protocol = target.protocol;
    parsed.host = target.host;
    return parsed.toString();
  } catch {
    return url;
  }
}

export function errorLines(error) {
  if (!error) return [];
  const lines = Object.values(error.errors || {}).flat();
  return lines.length ? lines : [error.message || 'Something went wrong.'];
}

export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { Accept: 'application/json' };
  const token = localStorage.getItem('iti_token');

  if (auth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let payload;
  if (body instanceof FormData) {
    payload = body;
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${API}/api${path}`, { method, headers, body: payload });
  } catch {
    const error = new Error('Cannot reach the API. Start it with php artisan serve.');
    error.errors = {};
    throw error;
  }

  const data = await response.json().catch(() => ({}));

  if (response.status === 401 && auth) {
    localStorage.removeItem('iti_token');
    const pathName = window.location.pathname;
    const stay = ['/', '/login', '/register', '/forgot-password', '/reset-password'].includes(pathName);
    if (!stay) {
      const target = encodeURIComponent(pathName + window.location.search);
      window.location.assign(`/login?from=${target}`);
    }
  }

  if (!response.ok) {
    const error = new Error(data.message || 'Request failed');
    error.errors = data.errors || {};
    error.status = response.status;
    throw error;
  }

  return data;
}
