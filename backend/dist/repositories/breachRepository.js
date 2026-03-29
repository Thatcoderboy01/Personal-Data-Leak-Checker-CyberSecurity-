import { BreachCheck } from '../models/BreachCheck.js';
export class BreachRepository {
    async saveCheck(data) {
        return BreachCheck.create({
            userId: data.userId,
            email: data.email.toLowerCase().trim(),
            breaches: data.breaches,
            breachCount: data.breaches.length,
            source: data.source,
            checkedAt: new Date(),
        });
    }
    async listByUser(userId, limit = 50) {
        return BreachCheck.find({ userId }).sort({ checkedAt: -1 }).limit(limit).lean().exec();
    }
    async latestForUserEmail(userId, email) {
        return BreachCheck.findOne({
            userId,
            email: email.toLowerCase().trim(),
        })
            .sort({ checkedAt: -1 })
            .exec();
    }
}
//# sourceMappingURL=breachRepository.js.map