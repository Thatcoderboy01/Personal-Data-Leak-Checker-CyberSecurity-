import type { Types } from 'mongoose';
import { AlertSubscription, type IAlertSubscription } from '../models/AlertSubscription.js';

export class AlertRepository {
  async upsertForUser(
    userId: Types.ObjectId,
    email: string,
    lastKnownBreachCount: number
  ): Promise<IAlertSubscription> {
    return AlertSubscription.findOneAndUpdate(
      { userId },
      {
        $set: {
          email: email.toLowerCase().trim(),
          lastKnownBreachCount,
          lastCheckedAt: new Date(),
          active: true,
        },
      },
      { upsert: true, new: true }
    ).exec() as Promise<IAlertSubscription>;
  }

  async findActive() {
    return AlertSubscription.find({ active: true }).lean().exec();
  }

  async updateLastState(
    userId: Types.ObjectId,
    breachCount: number
  ): Promise<void> {
    await AlertSubscription.updateOne(
      { userId },
      { $set: { lastKnownBreachCount: breachCount, lastCheckedAt: new Date() } }
    );
  }

  async deactivate(userId: Types.ObjectId): Promise<void> {
    await AlertSubscription.updateOne({ userId }, { $set: { active: false } });
  }
}
