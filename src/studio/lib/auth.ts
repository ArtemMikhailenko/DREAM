import crypto from "crypto";
import { cookies } from "next/headers";
import { query } from "./db";

/**
 * Studio auth — no Payload. Passwords are verified against the same `users` table
 * Payload uses (PBKDF2, sha256, 25000 iterations, 512 keylen — Payload's scheme),
 * so existing admin accounts log in unchanged. The session is a compact
 * HMAC-signed cookie (no DB session table needed).
 */

// Never fall back to a known secret on the live site: anyone could then sign a
// studio_session cookie for any account.
function secret(): string {
  const s = process.env.PAYLOAD_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production") throw new Error("PAYLOAD_SECRET is not set");
  return "dev-insecure-secret-change-me";
}
const COOKIE = "studio_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export type Session = { uid: number; email: string; name: string | null; role: string; pw?: string };

type UserRow = {
  id: number; email: string; name: string | null; role: string; hash: string; salt: string;
  login_attempts: string | number | null; lock_until: Date | null;
};

// Payload 3.97+ stores new hashes with a prefix naming the iteration count; older
// ones have no prefix (25 000 iterations, 512-byte key). Mirror Payload exactly so a
// password set or re-hashed by /admin keeps working here.
const HASH_PREFIXES: Record<string, number> = { "pbkdf2-sha256-100k-v1:": 100000, "pbkdf2-sha256-v1:": 600000 };

/** Constant-time PBKDF2 check against the stored salt+hash (async: 600k rounds). */
async function verifyPassword(password: string, salt: string, stored: string): Promise<boolean> {
  let hash = stored, iterations = 25000, keylen = 512;
  for (const [prefix, n] of Object.entries(HASH_PREFIXES)) {
    if (stored.startsWith(prefix)) { hash = stored.slice(prefix.length); iterations = n; keylen = 32; break; }
  }
  const derived = await new Promise<Buffer>((res, rej) =>
    crypto.pbkdf2(password, salt, iterations, keylen, "sha256", (e, k) => (e ? rej(e) : res(k))),
  );
  const b = Buffer.from(hash, "hex");
  return derived.length === b.length && crypto.timingSafeEqual(derived, b);
}

// Same lockout as Payload's own login (5 wrong passwords → 10 minutes), on the same
// columns, so the two login screens cannot be used to get around each other.
const MAX_ATTEMPTS = 5;
const LOCK_MS = 10 * 60 * 1000;

// Per-IP brake on top of the per-account lock: stops one address guessing across
// many emails. In memory — resets on restart, which is fine for a brake.
const ipHits = new Map<string, number[]>();
export function ipAllowed(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < 15 * 60 * 1000);
  recent.push(now);
  ipHits.set(ip, recent);
  if (ipHits.size > 5000) ipHits.clear();
  return recent.length <= 20;
}

export type AuthResult = Session | "locked" | null;

/** Returns the session payload for valid credentials, "locked", or null. */
export async function authenticate(email: string, password: string): Promise<AuthResult> {
  const rows = await query<UserRow>(
    `SELECT id, email, name, role, hash, salt, login_attempts, lock_until FROM users WHERE lower(email) = lower($1) LIMIT 1`,
    [email.trim()],
  );
  const user = rows[0];
  if (!user?.hash || !user?.salt) {
    // spend the same time as a real check so response time does not reveal valid emails
    await verifyPassword(password, "0".repeat(64), "0".repeat(64));
    return null;
  }
  if (user.lock_until && new Date(user.lock_until).getTime() > Date.now()) return "locked";
  if (!(await verifyPassword(password, user.salt, user.hash))) {
    const attempts = Number(user.login_attempts ?? 0) + 1;
    await query(
      `UPDATE users SET login_attempts = $2, lock_until = $3 WHERE id = $1`,
      [user.id, attempts >= MAX_ATTEMPTS ? 0 : attempts, attempts >= MAX_ATTEMPTS ? new Date(Date.now() + LOCK_MS) : null],
    );
    return attempts >= MAX_ATTEMPTS ? "locked" : null;
  }
  if (Number(user.login_attempts ?? 0) > 0 || user.lock_until) {
    await query(`UPDATE users SET login_attempts = 0, lock_until = NULL WHERE id = $1`, [user.id]);
  }
  return { uid: user.id, email: user.email, name: user.name, role: user.role, pw: fingerprint(user.hash) };
}

/** Short tag of the password hash: changing the password ends every old session. */
function fingerprint(hash: string): string {
  return crypto.createHmac("sha256", secret()).update(hash).digest("hex").slice(0, 16);
}

const b64url = (buf: Buffer | string) =>
  Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64url = (s: string) => Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");

function sign(payloadB64: string): string {
  return b64url(crypto.createHmac("sha256", secret()).update(payloadB64).digest());
}

function serialize(session: Session): string {
  const body = { ...session, exp: Math.floor(Date.now() / 1000) + MAX_AGE };
  const payloadB64 = b64url(JSON.stringify(body));
  return `${payloadB64}.${sign(payloadB64)}`;
}

function parse(token: string): Session | null {
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return null;
  const expected = sign(payloadB64);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const body = JSON.parse(fromB64url(payloadB64).toString("utf8"));
    if (typeof body.exp !== "number" || body.exp < Math.floor(Date.now() / 1000)) return null;
    return { uid: body.uid, email: body.email, name: body.name, role: body.role, pw: body.pw };
  } catch {
    return null;
  }
}

export async function createSession(session: Session): Promise<void> {
  const store = await cookies();
  store.set(COOKIE, serialize(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/studio",
    maxAge: MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

/**
 * Current session or null — used by the studio layout and every studio action.
 * The cookie alone is not enough: the account must still exist, its password must
 * not have changed since login, and the role is read fresh from the database.
 */
export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  const s = token ? parse(token) : null;
  if (!s?.pw) return null;
  const rows = await query<{ email: string; name: string | null; role: string; hash: string }>(
    `SELECT email, name, role, hash FROM users WHERE id = $1 LIMIT 1`,
    [s.uid],
  );
  const u = rows[0];
  if (!u?.hash || fingerprint(u.hash) !== s.pw) return null;
  return { uid: s.uid, email: u.email, name: u.name, role: u.role, pw: s.pw };
}
