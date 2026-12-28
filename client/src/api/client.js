let onExpired = () => {};

// Lets another part of the app decide what happens when a session expires
export function setOnExpired(callback) {
  onExpired = callback;
}

// Reads the login token from the saved session, if there is one
function getToken() {
  const session = JSON.parse(localStorage.getItem('session'));
  return session?.token;
}

function buildHeaders(token) {
  const headers = { 'Content-Type': 'application/json' };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

// Picks the most helpful error message from the server's response
function getErrorMessage(data) {
  const details = data?.error?.details
    ?.map((detail) => `${detail.field}: ${detail.message}`)
    .join(', ');

  return (
    details ||
    data?.error?.message ||
    'Cannot reach the server. Check that it is running.'
  );
}

export async function api(path, { body, ...options } = {}) {
  const token = getToken();

  const response = await fetch(`/api${path}`, {
    ...options,
    headers: buildHeaders(token),
    body: body && JSON.stringify(body),
  });

  
  if (response.status === 204) return null;

  
  const data = await response.json().catch(() => null);

  if (response.ok) return data;

  
  if (response.status === 401 && token) {
    onExpired();
  }

  throw new Error(getErrorMessage(data));
}