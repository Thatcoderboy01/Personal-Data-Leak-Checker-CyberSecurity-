import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import { getRedis } from '../config/redis.js';

const isJest = typeof process.env.JEST_WORKER_ID !== 'undefined';

type RedisReply = boolean | number | string | (boolean | number | string)[];

function redisStore(prefix: string) {
  const client = getRedis();
  return new RedisStore({
    sendCommand: (...args: string[]): Promise<RedisReply> =>
      client.call(args[0], ...(args.slice(1) as string[])) as Promise<RedisReply>,
    prefix,
  });
}

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isJest ? 10_000 : 300,
  standardHeaders: true,
  legacyHeaders: false,
  ...(isJest
    ? {}
    : {
        store: redisStore('rl:global:'),
      }),
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isJest ? 10_000 : 30,
  standardHeaders: true,
  legacyHeaders: false,
  ...(isJest
    ? {}
    : {
        store: redisStore('rl:auth:'),
      }),
});

export const breachLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: isJest ? 10_000 : 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many breach lookups; try again later.' },
  ...(isJest
    ? {}
    : {
        store: redisStore('rl:breach:'),
      }),
});
