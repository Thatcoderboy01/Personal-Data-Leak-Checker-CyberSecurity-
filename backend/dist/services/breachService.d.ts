import type { Types } from 'mongoose';
import { BreachRepository } from '../repositories/breachRepository.js';
import type { IBreachSummary } from '../models/BreachCheck.js';
export declare class BreachService {
    private readonly breaches;
    constructor(breaches?: BreachRepository);
    checkEmail(email: string, options?: {
        userId?: Types.ObjectId;
        persist?: boolean;
    }): Promise<{
        breaches: IBreachSummary[];
        source: 'hibp' | 'mock';
        fromCache: boolean;
    }>;
    history(userId: Types.ObjectId): Promise<(import("mongoose").FlattenMaps<import("../models/BreachCheck.js").IBreachCheck> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
}
//# sourceMappingURL=breachService.d.ts.map