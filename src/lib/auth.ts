/**
 * DEMO ONLY. This remembers a signed-in name in the browser and protects nothing.
 * Replace with backend sessions (httpOnly cookie) plus server-side checks before real use.
 */
const KEY = "citewise-session";
export const getSession = (): { email: string } | null => { try { return JSON.parse(localStorage.getItem(KEY) ?? "null"); } catch { return null; } };
export const signIn = (email: string) => { try { localStorage.setItem(KEY, JSON.stringify({ email })); } catch {} };
export const signOut = () => { try { localStorage.removeItem(KEY); } catch {} };
