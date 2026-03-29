import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
export declare class DashboardController {
    summary: (req: AuthRequest, res: Response) => Promise<void>;
    /** Optional: include client-only password strength preview (never persisted). */
    summaryWithPassword: (req: AuthRequest, res: Response) => Promise<void>;
}
//# sourceMappingURL=dashboardController.d.ts.map