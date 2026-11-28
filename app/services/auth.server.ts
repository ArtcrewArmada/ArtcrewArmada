import {
  canAccessAdmin,
  canManageRoles,
  type SessionUser,
  type UserRole,
} from "./rbac";

export { canAccessAdmin, canManageRoles, type SessionUser, type UserRole };

export interface CustomUserRecord {
  email: string;
  name: string;
  role: "operator" | "member";
  passwordHash: string;
}

const SESSION_COOKIE_NAME = "armada_session";
const FALLBACK_SIGNING_SECRET = "armada-atelier-hmac-v1-2026-static-fallback";

// Precomputed SHA-256 hashes (no plaintext passwords stored in source)
const BUILTIN_ACCOUNTS: {
  email: string;
  name: string;
  role: UserRole;
  passwordHash: string;
}[] = [
  {
    email: "timelessvalues01@gmail.com",
    name: "System Dev (Super Admin)",
    role: "super_admin",
    passwordHash:
      "f26680aeacfe5d6372020ebea8b1945d64d3124ce62fb3db0a5fb62d23577636",
  },
  {
    email: "armada.th2025@gmail.com",
    name: "Wipawadee Lopez",
    role: "admin",
    passwordHash:
      "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
  },
];

export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getSigningSecret(): string {
  if (typeof process !== "undefined" && process.env?.SESSION_SECRET) {
    return process.env.SESSION_SECRET;
  }
  return FALLBACK_SIGNING_SECRET;
}

async function hmacSign(data: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(getSigningSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function authenticateUser(
  email: string,
  password: string,
  customUsers: CustomUserRecord[] = []
): Promise<SessionUser | null> {
  const normalizedEmail = email.trim().toLowerCase();
  const inputHash = await sha256Hex(password);

  const builtIn = BUILTIN_ACCOUNTS.find(
    (acc) =>
      acc.email.toLowerCase() === normalizedEmail &&
      acc.passwordHash === inputHash
  );
  if (builtIn) {
    return {
      email: builtIn.email,
      name: builtIn.name,
      role: builtIn.role,
    };
  }

  const custom = customUsers.find(
    (u) =>
      u.email.toLowerCase() === normalizedEmail &&
      u.passwordHash === inputHash
  );
  if (custom) {
    return {
      email: custom.email,
      name: custom.name,
      role: custom.role,
    };
  }

  return null;
}

export async function getSessionUser(
  request: Request
): Promise<SessionUser | null> {
  const cookieHeader = request.headers.get("Cookie");
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split(";").map((c) => c.trim());
  const match = cookies.find((c) => c.startsWith(`${SESSION_COOKIE_NAME}=`));
  if (!match) return null;

  const rawValue = match.slice(SESSION_COOKIE_NAME.length + 1);
  try {
    const decoded = decodeURIComponent(rawValue);
    const dotIndex = decoded.lastIndexOf(".");
    if (dotIndex <= 0) return null;

    const payloadB64 = decoded.slice(0, dotIndex);
    const sigHex = decoded.slice(dotIndex + 1);
    const expectedSig = await hmacSign(payloadB64);

    if (sigHex !== expectedSig) return null;

    const parsed = JSON.parse(atob(payloadB64)) as SessionUser;
    if (parsed && parsed.email && parsed.role) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export async function createSessionCookie(user: SessionUser): Promise<string> {
  const payloadB64 = btoa(JSON.stringify(user));
  const sigHex = await hmacSign(payloadB64);
  const token = encodeURIComponent(`${payloadB64}.${sigHex}`);
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`;
}

export function clearSessionCookie(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
