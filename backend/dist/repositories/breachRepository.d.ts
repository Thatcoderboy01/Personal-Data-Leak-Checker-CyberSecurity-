import type { Types } from 'mongoose';
import { type IBreachCheck, type IBreachSummary } from '../models/BreachCheck.js';
export declare class BreachRepository {
    saveCheck(data: {
        userId: Types.ObjectId;
        email: string;
        breaches: IBreachSummary[];
        source: 'hibp' | 'mock';
    }): Promise<IBreachCheck>;
    listByUser(userId: Types.ObjectId, limit?: number): Promise<(import("mongoose").FlattenMaps<IBreachCheck> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    latestForUserEmail(userId: Types.ObjectId, email: string): Promise<IBreachCheck | null>;
}
//# sourceMappingURL=breachRepository.d.ts.map