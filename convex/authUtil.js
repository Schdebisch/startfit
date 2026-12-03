/* Passwort-Hashing und Token-Hilfen (Web Crypto, läuft in Convex-Actions und in Node). */
export const ITERATIONS = 600000; // OWASP-Empfehlung für PBKDF2-HMAC-SHA256
export const TOKEN_DAYS = 30;
export const MAX_FAILS = 5;
export const LOCK_MS = 5 * 60 * 1000;

const enc = new TextEncoder();
const toHex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (h) => Uint8Array.from(h.match(/../g) || [], (x) => parseInt(x, 16));

export const randomHex = (bytes) => toHex(crypto.getRandomValues(new Uint8Array(bytes)));

export async function hashPassword(password, saltHex, iterations = ITERATIONS) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password.normalize("NFKC")), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: fromHex(saltHex), iterations }, key, 256);
  return toHex(bits);
}

export async function sha256Hex(text) {
  return toHex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

export function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export const usernameKey = (u) => u.trim().toLowerCase();

export function checkCredentials(username, password) {
  const name = String(username ?? "").trim();
  if (!/^[A-Za-z0-9_.-]{3,24}$/.test(name)) return "Der Profilname braucht 3 bis 24 Zeichen: Buchstaben, Zahlen, Punkt, Bindestrich oder Unterstrich.";
  const pw = String(password ?? "");
  if (pw.length < 8) return "Das Passwort braucht mindestens 8 Zeichen.";
  if (pw.length > 128) return "Das Passwort darf höchstens 128 Zeichen lang sein.";
  return null;
}
