import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';
import { env } from '../config/env.js';
import { getRedis } from '../config/redis.js';
import { durationToSeconds } from '../utils/duration.js';

export interface AccessPayload {
  sub: string;
  email: string;
  type: 'access';
}

export interface RefreshPayload {
  sub: string;
  jti: string;
  tv: number;
  type: 'refresh';
}

const SESS_PREFIX = 'sess:';

export function signAccessToken(userId: string, email: string): string {
  const payload: AccessPayload = { sub: userId, email, type: 'access' };
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  });
}

export function signRefreshToken(userId: string, refreshTokenVersion: number): string {
  const jti = randomUUID();
  const payload: RefreshPayload = { sub: userId, jti, tv: refreshTokenVersion, type: 'refresh' };
  const token = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  });
  const ttl = durationToSeconds(env.JWT_REFRESH_EXPIRES_IN);
  const redis = getRedis();
  void redis.set(`${SESS_PREFIX}${jti}`, userId, 'EX', ttl);
  return token;
}

export function verifyAccessToken(token: string): AccessPayload {
  const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessPayload;
  if (decoded.type !== 'access') throw new Error('Invalid token type');
  return decoded;
}

export function verifyRefreshToken(token: string): RefreshPayload {
  const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as RefreshPayload;
  if (decoded.type !== 'refresh') throw new Error('Invalid token type');
  return decoded;
}

export async function assertRefreshSessionValid(
  payload: RefreshPayload,
  userRefreshVersion: number
): Promise<void> {
  if (payload.tv !== userRefreshVersion) {
    throw new Error('Refresh token revoked');
  }
  const redis = getRedis();
  const key = `${SESS_PREFIX}${payload.jti}`;
  const exists = await redis.exists(key);
  if (!exists) {
    throw new Error('Refresh session invalid');
  }
}

export async function revokeRefreshSession(jti: string): Promise<void> {
  await getRedis().del(`${SESS_PREFIX}${jti}`);
}

export async function rotateRefreshSession(oldJti: string, userId: string, refreshTokenVersion: number): Promise<string> {
  await revokeRefreshSession(oldJti);
  return signRefreshToken(userId, refreshTokenVersion);
}
