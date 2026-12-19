import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || 'development-secret-change-me-please-32');
export async function createSession() { return new SignJWT({ role: 'admin' }).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('8h').sign(secret); }
export async function isAdmin() {
  const token = (await cookies()).get('mbc_admin')?.value;
  if (!token) return false;
  try { const { payload } = await jwtVerify(token, secret); return payload.role === 'admin'; } catch { return false; }
}
