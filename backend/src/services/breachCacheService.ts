import { getRedis } from '../config/redis.js';
import { durationToSeconds } from '../utils/duration.js';

const PREFIX = 'breach:';
const DEFAULT_TTL = durationToSeconds('24h');

export async function getCachedBreaches<T>(email: string): Promise<T | null> {
  const raw = await getRedis().get(`${PREFIX}${email.toLowerCase()}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setCachedBreaches<T>(email: string, data: T, ttlSec = DEFAULT_TTL): Promise<void> {
  await getRedis().set(`${PREFIX}${email.toLowerCase()}`, JSON.stringify(data), 'EX', ttlSec);
}

export async function invalidateBreachesCache(email: string): Promise<void> {
  await getRedis().del(`${PREFIX}${email.toLowerCase()}`);
}
