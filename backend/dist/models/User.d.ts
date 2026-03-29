import { type Document, type Model } from 'mongoose';
export interface IUser extends Document {
    email: string;
    passwordHash: string;
    emailVerified: boolean;
    otpHash?: string;
    otpExpiresAt?: Date;
    refreshTokenVersion: number;
    createdAt: Date;
    updatedAt: Date;
}
export declare const User: Model<IUser>;
//# sourceMappingURL=User.d.ts.map