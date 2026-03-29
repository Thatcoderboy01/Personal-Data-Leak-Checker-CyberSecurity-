import { User } from '../models/User.js';
export class UserRepository {
    async findByEmail(email) {
        return User.findOne({ email: email.toLowerCase().trim() });
    }
    async findById(id) {
        return User.findById(id);
    }
    async create(data) {
        return User.create({
            email: data.email.toLowerCase().trim(),
            passwordHash: data.passwordHash,
            emailVerified: false,
        });
    }
    async setOtp(userId, otpHash, expiresAt) {
        await User.updateOne({ _id: userId }, { $set: { otpHash, otpExpiresAt: expiresAt } });
    }
    async clearOtp(userId) {
        await User.updateOne({ _id: userId }, { $unset: { otpHash: 1, otpExpiresAt: 1 } });
    }
    async setEmailVerified(userId, verified) {
        await User.updateOne({ _id: userId }, { $set: { emailVerified: verified } });
    }
    async incrementRefreshVersion(userId) {
        await User.updateOne({ _id: userId }, { $inc: { refreshTokenVersion: 1 } });
    }
}
//# sourceMappingURL=userRepository.js.map