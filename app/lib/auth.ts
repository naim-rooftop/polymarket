const SESSION_KEY = "rb:session";
const DOMAIN_RE = /^[^@\s]+@rooftop\.my$/i;

export type Session = { email: string };

export function isValidEmail(email: string): boolean {
  return DOMAIN_RE.test(email.trim());
}

export function getUser(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

/** Returns the session on success, or an error string on failure. */
export function login(email: string): Session | { error: string } {
  const clean = email.trim().toLowerCase();
  if (!isValidEmail(clean)) {
    return { error: "Only @rooftop.my email addresses can sign in." };
  }
  const session: Session = { email: clean };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function logout(): void {
  localStorage.removeItem(SESSION_KEY);
}
