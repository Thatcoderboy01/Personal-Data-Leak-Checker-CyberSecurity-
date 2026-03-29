import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
export declare class AuthController {
    signup: (req: AuthRequest, res: Response) => Promise<void>;
    verifyOtp: (req: AuthRequest, res: Response) => Promise<void>;
    login: (req: AuthRequest, res: Response) => Promise<void>;
    refresh: (req: AuthRequest, res: Response) => Promise<void>;
    logout: (req: AuthRequest, res: Response) => Promise<void>;
    logoutAll: (req: AuthRequest, res: Response) => Promise<void>;
    resendOtp: (req: AuthRequest, res: Response) => Promise<void>;
    me: (req: AuthRequest, res: Response) => Promise<void>;
}
//# sourceMappingURL=authController.d.ts.map