const COOKIE_NAME = "ssi_session";
const STORAGE_KEY = "ssi_credential";

export function createSession(credentialData) {
  document.cookie = `${COOKIE_NAME}=active; path=/; max-age=86400; samesite=lax`;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(credentialData));
}

export function getCredential() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function endSession() {
  document.cookie = `${COOKIE_NAME}=; path=/; max-age=0`;
  localStorage.removeItem(STORAGE_KEY);
}