import { Redis } from 'ioredis';
import { env } from './env.js';
import { logger } from '../utils/logger.js';
let redis = null;
export function getRedis() {
    if (!redis) {
        redis = new Redis(env.REDIS_URL, {
            maxRetriesPerRequest: 3,
            retryStrategy(times) {
                const delay = Math.min(times * 100, 3000);
                return delay;
            },
        });
        redis.on('error', (err) => logger.error('Redis error', { err: String(err) }));
        redis.on('connect', () => logger.debug('Redis connected'));
    }
    return redis;
}
export async function closeRedis() {
    if (redis) {
        await redis.quit();
        redis = null;
    }
}
//# sourceMappingURL=redis.js.map