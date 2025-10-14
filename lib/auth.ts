import jwt from 'jsonwebtoken';

// Secret key for JWT (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export type UserRole = 'admin' | 'analyst';

export interface User {
  username: string;
  password: string;
  name: string;
  role: UserRole;
}

export interface JWTPayload {
  username: string;
  name: string;
  role: UserRole;
}

// Hardcoded users database
export const users: User[] = [
  {
    username: 'admin',
    password: '1234',
    name: 'Administrator',
    role: 'admin'
  },
  {
    username: 'analyst',
    password: '1234',
    name: 'Financial Analyst',
    role: 'analyst'
  }
];

/**
 * Authenticate user with username and password
 */
export function authenticateUser(username: string, password: string): User | null {
  const user = users.find(u => u.username === username && u.password === password);
  return user || null;
}

/**
 * Generate JWT token for authenticated user
 */
export function generateToken(user: User): string {
  const payload: JWTPayload = {
    username: user.username,
    name: user.name,
    role: user.role
  };

  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}

/**
 * Verify and decode JWT token
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    return decoded;
  } catch {
    return null;
  }
}
