import { getRedis } from '../config/redis.js';
import { durationToSeconds } from '../utils/duration.js';
const PREFIX = 'breach:';
const DEFAULT_TTL = durationToSeconds('24h');
export async function getCachedBreaches(email) {
    const raw = await getRedis().get(`${PREFIX}${email.toLowerCase()}`);
    if (!raw)
        return null;
    try {
        return JSON.parse(raw);
    }
    catch {
        return null;
    }
}
export async function setCachedBreaches(email, data, ttlSec = DEFAULT_TTL) {
    await getRedis().set(`${PREFIX}${email.toLowerCase()}`, JSON.stringify(data), 'EX', ttlSec);
}
export async function invalidateBreachesCache(email) {
    await getRedis().del(`${PREFIX}${email.toLowerCase()}`);
}
//# sourceMappingURL=breachCacheService.js.map