import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
export declare class SecurityController {
    passwordStrength: (req: AuthRequest, res: Response) => Promise<void>;
    /** Full score for logged-in user using their email + optional password sample (not stored). */
    score: (req: AuthRequest, res: Response) => Promise<void>;
}
//# sourceMappingURL=securityController.d.ts.map