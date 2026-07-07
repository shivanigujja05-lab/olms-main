const API_BASE = '/api';

function getAuthToken(): string | null {
  const raw = localStorage.getItem('offer_letter_auth');
  if (!raw) return null;
  try {
    const { token } = JSON.parse(raw);
    return token;
  } catch {
    return null;
  }
}

async function request(path: string, options: RequestInit = {}) {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const contentType = res.headers.get('content-type');
  const body = contentType?.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    throw new Error(body?.error || `Request failed with status ${res.status}`);
  }
  return body;
}

export async function login(email, password) {
  return request('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function getProfile(email) {
  const query = email ? `?email=${encodeURIComponent(email)}` : '';
  return request(`/profile${query}`);
}

export async function updateProfile(profile, email) {
  const query = email ? `?email=${encodeURIComponent(email)}` : '';
  return request(`/profile${query}`, {
    method: 'PUT',
    body: JSON.stringify(profile),
  });
}

export async function fetchDocuments(templateId) {
  const query = templateId ? `?templateId=${encodeURIComponent(templateId)}` : '';
  return request(`/documents${query}`);
}

export async function fetchDocumentById(id) {
  return request(`/documents/${id}`);
}

export async function createDocument(document) {
  return request('/documents', {
    method: 'POST',
    body: JSON.stringify(document),
  });
}

export async function updateDocument(id, document) {
  return request(`/documents/${id}`, {
    method: 'PUT',
    body: JSON.stringify(document),
  });
}
