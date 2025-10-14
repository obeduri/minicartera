import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken, type JWTPayload, type UserRole } from './auth';

export interface AuthenticatedRequest extends NextApiRequest {
  user?: JWTPayload;
}

type Handler = (req: AuthenticatedRequest, res: NextApiResponse) => void | Promise<void>;

/**
 * Middleware to verify JWT token
 */
export function withAuth(handler: Handler) {
  return async (req: AuthenticatedRequest, res: NextApiResponse) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Please include Authorization header with Bearer token.'
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token.'
      });
    }

    // Attach user info to request
    req.user = decoded;
    return handler(req, res);
  };
}

/**
 * Middleware to check user role
 */
export function withRole(allowedRoles: UserRole[]) {
  return (handler: Handler) => {
    return withAuth(async (req: AuthenticatedRequest, res: NextApiResponse) => {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required.'
        });
      }

      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Required role: ${allowedRoles.join(' or ')}`
        });
      }

      return handler(req, res);
    });
  };
}
