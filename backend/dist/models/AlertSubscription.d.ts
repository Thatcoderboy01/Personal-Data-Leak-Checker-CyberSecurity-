import { type Document, type Model, type Types } from 'mongoose';
export interface IAlertSubscription extends Document {
    userId: Types.ObjectId;
    email: string;
    lastKnownBreachCount: number;
    lastCheckedAt: Date;
    active: boolean;
}
export declare const AlertSubscription: Model<IAlertSubscription>;
//# sourceMappingURL=AlertSubscription.d.ts.map