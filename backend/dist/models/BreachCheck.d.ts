import { type Document, type Model, type Types } from 'mongoose';
export interface IBreachSummary {
    name: string;
    title: string;
    breachDate: string;
    addedDate: string;
    description: string;
    dataClasses: string[];
    isVerified: boolean;
    isFabricated: boolean;
    isSensitive: boolean;
    isRetired: boolean;
    isSpamList: boolean;
    logoPath?: string;
}
export interface IBreachCheck extends Document {
    userId: Types.ObjectId;
    email: string;
    breaches: IBreachSummary[];
    breachCount: number;
    checkedAt: Date;
    source: 'hibp' | 'mock';
}
export declare const BreachCheck: Model<IBreachCheck>;
//# sourceMappingURL=BreachCheck.d.ts.map