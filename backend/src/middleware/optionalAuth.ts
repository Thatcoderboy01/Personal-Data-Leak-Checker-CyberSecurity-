import type { Response, NextFunction } from 'express';
import type { AuthRequest } from './authMiddleware.js';
import { verifyAccessToken } from '../services/tokenService.js';

export function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    next();
    return;
  }
  const token = header.slice('Bearer '.length);
  try {
    const payload = verifyAccessToken(token);
    req.userId = payload.sub;
    req.userEmail = payload.email;
  } catch {
    /* invalid token on public route: proceed anonymously */
  }
  next();
}
