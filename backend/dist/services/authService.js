import bcrypt from 'bcrypt';
import { UserRepository } from '../repositories/userRepository.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken, assertRefreshSessionValid, revokeRefreshSession, rotateRefreshSession, } from './tokenService.js';
import { sendOtpEmail } from './emailService.js';
import { logger } from '../utils/logger.js';
const SALT_ROUNDS = 12;
const OTP_EXPIRY_MS = 10 * 60 * 1000;
function generateOtp() {
    return String(Math.floor(100000 + Math.random() * 900000));
}
export class AuthService {
    users;
    constructor(users = new UserRepository()) {
        this.users = users;
    }
    async signup(email, password) {
        const existing = await this.users.findByEmail(email);
        if (existing && existing.emailVerified) {
            const err = new Error('Email already registered');
            err.statusCode = 409;
            throw err;
        }
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
        const code = generateOtp();
        const otpHash = await bcrypt.hash(code, SALT_ROUNDS);
        let user;
        if (!existing) {
            user = await this.users.create({ email, passwordHash });
        }
        else {
            existing.passwordHash = passwordHash;
            await existing.save();
            user = existing;
        }
        await this.users.setOtp(user._id, otpHash, new Date(Date.now() + OTP_EXPIRY_MS));
        await sendOtpEmail(email, code);
        logger.info('Signup OTP issued', { email });
        return { message: 'Verification code sent to your email.' };
    }
    async verifyOtp(email, code) {
        const user = await this.users.findByEmail(email);
        if (!user || !user.otpHash || !user.otpExpiresAt) {
            const err = new Error('Invalid verification request');
            err.statusCode = 400;
            throw err;
        }
        if (user.otpExpiresAt.getTime() < Date.now()) {
            const err = new Error('Code expired');
            err.statusCode = 400;
            throw err;
        }
        const ok = await bcrypt.compare(code, user.otpHash);
        if (!ok) {
            const err = new Error('Invalid code');
            err.statusCode = 400;
            throw err;
        }
        await this.users.clearOtp(user._id);
        await this.users.setEmailVerified(user._id, true);
        const accessToken = signAccessToken(String(user._id), user.email);
        const refreshToken = signRefreshToken(String(user._id), user.refreshTokenVersion);
        return { accessToken, refreshToken };
    }
    async login(email, password) {
        const user = await this.users.findByEmail(email);
        if (!user || !user.emailVerified) {
            const err = new Error('Invalid credentials');
            err.statusCode = 401;
            throw err;
        }
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            const err = new Error('Invalid credentials');
            err.statusCode = 401;
            throw err;
        }
        const accessToken = signAccessToken(String(user._id), user.email);
        const refreshToken = signRefreshToken(String(user._id), user.refreshTokenVersion);
        return { accessToken, refreshToken };
    }
    async refresh(refreshToken) {
        const payload = verifyRefreshToken(refreshToken);
        const user = await this.users.findById(payload.sub);
        if (!user) {
            const err = new Error('User not found');
            err.statusCode = 401;
            throw err;
        }
        await assertRefreshSessionValid(payload, user.refreshTokenVersion);
        const accessToken = signAccessToken(String(user._id), user.email);
        const newRefresh = await rotateRefreshSession(payload.jti, String(user._id), user.refreshTokenVersion);
        return { accessToken, refreshToken: newRefresh };
    }
    /** Revokes the refresh session in Redis; does not rotate user version (other devices stay signed in). */
    async logout(refreshToken) {
        if (!refreshToken)
            return;
        try {
            const p = verifyRefreshToken(refreshToken);
            await revokeRefreshSession(p.jti);
        }
        catch {
            /* ignore invalid token */
        }
    }
    /** Invalidate all refresh tokens for the account (e.g. password change, compromise). */
    async logoutAllSessions(userId) {
        await this.users.incrementRefreshVersion(userId);
    }
    async resendOtp(email) {
        const user = await this.users.findByEmail(email);
        if (!user || user.emailVerified) {
            const err = new Error('Invalid request');
            err.statusCode = 400;
            throw err;
        }
        const code = generateOtp();
        const otpHash = await bcrypt.hash(code, SALT_ROUNDS);
        await this.users.setOtp(user._id, otpHash, new Date(Date.now() + OTP_EXPIRY_MS));
        await sendOtpEmail(email, code);
        return { message: 'Verification code resent.' };
    }
}
//# sourceMappingURL=authService.js.map