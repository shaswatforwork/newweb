export function authHeader(token) {
  const t = token || (typeof window !== 'undefined' ? localStorage.getItem('token') || '' : '');
  return t ? { Authorization: `Bearer ${t}` } : {};
}
