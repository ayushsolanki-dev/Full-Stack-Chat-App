export const SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

export async function api(path, { token, body } = {}) {
  const res = await fetch(`${SERVER}/api${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.message || 'Request failed.'), { status: res.status });
  return data;
}
