import type { Types } from 'mongoose';
import { BreachCheck, type IBreachCheck, type IBreachSummary } from '../models/BreachCheck.js';

export class BreachRepository {
  async saveCheck(data: {
    userId: Types.ObjectId;
    email: string;
    breaches: IBreachSummary[];
    source: 'hibp' | 'mock';
  }): Promise<IBreachCheck> {
    return BreachCheck.create({
      userId: data.userId,
      email: data.email.toLowerCase().trim(),
      breaches: data.breaches,
      breachCount: data.breaches.length,
      source: data.source,
      checkedAt: new Date(),
    });
  }

  async listByUser(userId: Types.ObjectId, limit = 50) {
    return BreachCheck.find({ userId }).sort({ checkedAt: -1 }).limit(limit).lean().exec();
  }

  async latestForUserEmail(userId: Types.ObjectId, email: string): Promise<IBreachCheck | null> {
    return BreachCheck.findOne({
      userId,
      email: email.toLowerCase().trim(),
    })
      .sort({ checkedAt: -1 })
      .exec();
  }
}
