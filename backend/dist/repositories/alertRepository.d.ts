import type { Types } from 'mongoose';
import { type IAlertSubscription } from '../models/AlertSubscription.js';
export declare class AlertRepository {
    upsertForUser(userId: Types.ObjectId, email: string, lastKnownBreachCount: number): Promise<IAlertSubscription>;
    findActive(): Promise<(import("mongoose").FlattenMaps<IAlertSubscription> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    updateLastState(userId: Types.ObjectId, breachCount: number): Promise<void>;
    deactivate(userId: Types.ObjectId): Promise<void>;
}
//# sourceMappingURL=alertRepository.d.ts.map