import { UserRepository } from '../repositories/userRepository.js';
export declare class AuthService {
    private readonly users;
    constructor(users?: UserRepository);
    signup(email: string, password: string): Promise<{
        message: string;
    }>;
    verifyOtp(email: string, code: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    login(email: string, password: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    /** Revokes the refresh session in Redis; does not rotate user version (other devices stay signed in). */
    logout(refreshToken?: string): Promise<void>;
    /** Invalidate all refresh tokens for the account (e.g. password change, compromise). */
    logoutAllSessions(userId: string): Promise<void>;
    resendOtp(email: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=authService.d.ts.map