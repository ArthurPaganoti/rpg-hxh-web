const TOKEN_KEY = 'rpg-hxh:token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function getUserEmail(): string | null {
  const token = getToken();
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1] ?? ''));
    return typeof payload.sub === 'string' ? payload.sub : null;
  } catch {
    return null;
  }
}
