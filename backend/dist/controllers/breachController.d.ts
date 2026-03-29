import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
export declare class BreachController {
    /** Public or optional-auth: rate-limited breach lookup */
    check: (req: AuthRequest, res: Response) => Promise<void>;
    history: (req: AuthRequest, res: Response) => Promise<void>;
}
//# sourceMappingURL=breachController.d.ts.map