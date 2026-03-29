import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';
import { env } from '../config/env.js';
import { getRedis } from '../config/redis.js';
import { durationToSeconds } from '../utils/duration.js';
const SESS_PREFIX = 'sess:';
export function signAccessToken(userId, email) {
    const payload = { sub: userId, email, type: 'access' };
    return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
        expiresIn: env.JWT_ACCESS_EXPIRES_IN,
    });
}
export function signRefreshToken(userId, refreshTokenVersion) {
    const jti = randomUUID();
    const payload = { sub: userId, jti, tv: refreshTokenVersion, type: 'refresh' };
    const token = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
        expiresIn: env.JWT_REFRESH_EXPIRES_IN,
    });
    const ttl = durationToSeconds(env.JWT_REFRESH_EXPIRES_IN);
    const redis = getRedis();
    void redis.set(`${SESS_PREFIX}${jti}`, userId, 'EX', ttl);
    return token;
}
export function verifyAccessToken(token) {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
    if (decoded.type !== 'access')
        throw new Error('Invalid token type');
    return decoded;
}
export function verifyRefreshToken(token) {
    const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET);
    if (decoded.type !== 'refresh')
        throw new Error('Invalid token type');
    return decoded;
}
export async function assertRefreshSessionValid(payload, userRefreshVersion) {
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
export async function revokeRefreshSession(jti) {
    await getRedis().del(`${SESS_PREFIX}${jti}`);
}
export async function rotateRefreshSession(oldJti, userId, refreshTokenVersion) {
    await revokeRefreshSession(oldJti);
    return signRefreshToken(userId, refreshTokenVersion);
}
//# sourceMappingURL=tokenService.js.map