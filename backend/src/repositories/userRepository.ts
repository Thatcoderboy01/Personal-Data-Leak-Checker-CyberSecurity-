import type { Types } from 'mongoose';
import { User, type IUser } from '../models/User.js';

export class UserRepository {
  async findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email: email.toLowerCase().trim() });
  }

  async findById(id: string | Types.ObjectId): Promise<IUser | null> {
    return User.findById(id);
  }

  async create(data: { email: string; passwordHash: string }): Promise<IUser> {
    return User.create({
      email: data.email.toLowerCase().trim(),
      passwordHash: data.passwordHash,
      emailVerified: false,
    });
  }

  async setOtp(userId: Types.ObjectId, otpHash: string, expiresAt: Date): Promise<void> {
    await User.updateOne(
      { _id: userId },
      { $set: { otpHash, otpExpiresAt: expiresAt } }
    );
  }

  async clearOtp(userId: Types.ObjectId): Promise<void> {
    await User.updateOne({ _id: userId }, { $unset: { otpHash: 1, otpExpiresAt: 1 } });
  }

  async setEmailVerified(userId: Types.ObjectId, verified: boolean): Promise<void> {
    await User.updateOne({ _id: userId }, { $set: { emailVerified: verified } });
  }

  async incrementRefreshVersion(userId: Types.ObjectId): Promise<void> {
    await User.updateOne({ _id: userId }, { $inc: { refreshTokenVersion: 1 } });
  }
}
