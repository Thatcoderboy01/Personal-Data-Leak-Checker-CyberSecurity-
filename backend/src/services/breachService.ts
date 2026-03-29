import type { Types } from 'mongoose';
import { fetchBreachesForEmail } from './hibpClient.js';
import { BreachRepository } from '../repositories/breachRepository.js';
import { getCachedBreaches, setCachedBreaches } from './breachCacheService.js';
import type { IBreachSummary } from '../models/BreachCheck.js';

interface CachedShape {
  breaches: IBreachSummary[];
  source: 'hibp' | 'mock';
  cachedAt: string;
}

export class BreachService {
  constructor(private readonly breaches = new BreachRepository()) {}

  async checkEmail(
    email: string,
    options?: { userId?: Types.ObjectId; persist?: boolean }
  ): Promise<{ breaches: IBreachSummary[]; source: 'hibp' | 'mock'; fromCache: boolean }> {
    const normalized = email.toLowerCase().trim();

    const cached = await getCachedBreaches<CachedShape>(normalized);
    if (cached?.breaches) {
      if (options?.persist && options.userId) {
        await this.breaches.saveCheck({
          userId: options.userId,
          email: normalized,
          breaches: cached.breaches,
          source: cached.source,
        });
      }
      return { breaches: cached.breaches, source: cached.source, fromCache: true };
    }

    const { breaches: raw, source } = await fetchBreachesForEmail(normalized);
    const breaches: IBreachSummary[] = raw.map((b) => ({
      name: b.name,
      title: b.title,
      breachDate: b.breachDate,
      addedDate: b.addedDate,
      description: b.description,
      dataClasses: b.dataClasses,
      isVerified: b.isVerified,
      isFabricated: b.isFabricated,
      isSensitive: b.isSensitive,
      isRetired: b.isRetired,
      isSpamList: b.isSpamList,
      logoPath: b.logoPath,
    }));

    await setCachedBreaches(normalized, {
      breaches,
      source,
      cachedAt: new Date().toISOString(),
    } satisfies CachedShape);

    if (options?.persist && options.userId) {
      await this.breaches.saveCheck({
        userId: options.userId,
        email: normalized,
        breaches,
        source,
      });
    }

    return { breaches, source, fromCache: false };
  }

  async history(userId: Types.ObjectId) {
    return this.breaches.listByUser(userId);
  }
}
