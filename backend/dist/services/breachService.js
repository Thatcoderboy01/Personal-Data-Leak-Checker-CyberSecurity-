import { fetchBreachesForEmail } from './hibpClient.js';
import { BreachRepository } from '../repositories/breachRepository.js';
import { getCachedBreaches, setCachedBreaches } from './breachCacheService.js';
export class BreachService {
    breaches;
    constructor(breaches = new BreachRepository()) {
        this.breaches = breaches;
    }
    async checkEmail(email, options) {
        const normalized = email.toLowerCase().trim();
        const cached = await getCachedBreaches(normalized);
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
        const breaches = raw.map((b) => ({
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
        });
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
    async history(userId) {
        return this.breaches.listByUser(userId);
    }
}
//# sourceMappingURL=breachService.js.map