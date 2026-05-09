import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { UserRole } from './types';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(payload: { userId: number; email: string; role: UserRole }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): { userId: number; email: string; role: UserRole } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: number; email: string; role: UserRole };
  } catch {
    return null;
  }
}
