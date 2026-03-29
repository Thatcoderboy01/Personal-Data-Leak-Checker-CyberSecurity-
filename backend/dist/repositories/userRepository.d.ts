import type { Types } from 'mongoose';
import { type IUser } from '../models/User.js';
export declare class UserRepository {
    findByEmail(email: string): Promise<IUser | null>;
    findById(id: string | Types.ObjectId): Promise<IUser | null>;
    create(data: {
        email: string;
        passwordHash: string;
    }): Promise<IUser>;
    setOtp(userId: Types.ObjectId, otpHash: string, expiresAt: Date): Promise<void>;
    clearOtp(userId: Types.ObjectId): Promise<void>;
    setEmailVerified(userId: Types.ObjectId, verified: boolean): Promise<void>;
    incrementRefreshVersion(userId: Types.ObjectId): Promise<void>;
}
//# sourceMappingURL=userRepository.d.ts.map