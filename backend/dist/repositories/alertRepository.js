import { AlertSubscription } from '../models/AlertSubscription.js';
export class AlertRepository {
    async upsertForUser(userId, email, lastKnownBreachCount) {
        return AlertSubscription.findOneAndUpdate({ userId }, {
            $set: {
                email: email.toLowerCase().trim(),
                lastKnownBreachCount,
                lastCheckedAt: new Date(),
                active: true,
            },
        }, { upsert: true, new: true }).exec();
    }
    async findActive() {
        return AlertSubscription.find({ active: true }).lean().exec();
    }
    async updateLastState(userId, breachCount) {
        await AlertSubscription.updateOne({ userId }, { $set: { lastKnownBreachCount: breachCount, lastCheckedAt: new Date() } });
    }
    async deactivate(userId) {
        await AlertSubscription.updateOne({ userId }, { $set: { active: false } });
    }
}
//# sourceMappingURL=alertRepository.js.map