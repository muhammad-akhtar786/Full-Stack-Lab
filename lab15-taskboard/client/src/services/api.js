const BASE = import.meta.env.VITE_API_URL ?? '/api';

export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

// One place that knows how to talk to the server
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
    // fetch only rejects for network problems (server down, offline)
    throw new ApiError('Cannot reach the server. Is it running?', 0);
  }
  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // fetch does NOT reject on 4xx/5xx: we must check res.ok ourselves
    throw new ApiError(data?.message ?? `Request failed (${res.status})`, res.status, data?.errors);
  }
  return data;
}

export const tasksApi = {
  list: (params = {}, signal) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString();
    return request(`/tasks${qs ? `?${qs}` : ''}`, { signal });
  },
  get: (id, signal) => request(`/tasks/${id}`, { signal }),
  create: (task) => request('/tasks', { method: 'POST', body: task }),
  update: (id, task) => request(`/tasks/${id}`, { method: 'PUT', body: task }),
  patch: (id, changes) => request(`/tasks/${id}`, { method: 'PATCH', body: changes }),
  remove: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),
};
