const BASE = import.meta.env.VITE_API_URL ?? '/api';

export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError('Cannot reach the BugTracker API. Is the server running?', 0);
  }

  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(
      data?.message ?? `Request failed (${res.status})`,
      res.status,
      data?.errors ?? {},
    );
  }
  return data;
}

export const bugsApi = {
  list: (params = {}, signal) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== '' && v != null),
    ).toString();
    return request(`/bugs${qs ? `?${qs}` : ''}`, { signal });
  },
  get: (id, signal) => request(`/bugs/${id}`, { signal }),
  create: (bug) => request('/bugs', { method: 'POST', body: bug }),
  update: (id, bug) => request(`/bugs/${id}`, { method: 'PUT', body: bug }),
  patch: (id, changes) => request(`/bugs/${id}`, { method: 'PATCH', body: changes }),
  remove: (id) => request(`/bugs/${id}`, { method: 'DELETE' }),
};
