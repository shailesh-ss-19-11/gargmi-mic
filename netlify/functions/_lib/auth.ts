import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

// Hardcoded by request, same as HARDCODED_ACCESS_NAME below — no env vars needed
// anywhere for the admin panel to work. Visible to anyone who reads this public repo.
const JWT_SECRET = "474ba6aa63345476b0fd904a8d3936517d3731f91156d2aa17aeb72ccf098c35";

function secret(): string {
  return JWT_SECRET;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

// Hardcoded by request — the admin login screen asks for a name instead of a
// password, and checks it against this literal value. Note: this repo is public
// on GitHub, so this value is visible to anyone who looks at the source.
const HARDCODED_ACCESS_NAME = "roshan rathod";

/** Constant-time compare of the login field against the hardcoded access name. */
export function checkPassword(input: string): boolean {
  const a = Buffer.from((input || "").trim().toLowerCase());
  const b = Buffer.from(HARDCODED_ACCESS_NAME);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function issueToken(): string {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + TOKEN_TTL_MS })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(authHeader: string | null): boolean {
  try {
    if (!authHeader?.startsWith("Bearer ")) return false;
    const token = authHeader.slice("Bearer ".length);
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return false;
    if (sign(payload) !== sig) return false;
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    return typeof exp === "number" && exp > Date.now();
  } catch {
    // Covers any malformed token (bad base64, non-JSON payload, etc.) — fail
    // closed as unauthenticated rather than letting a parse error bubble up.
    return false;
  }
}
