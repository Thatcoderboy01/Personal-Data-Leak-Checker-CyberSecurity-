import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
export declare class AlertController {
    subscribe: (req: AuthRequest, res: Response) => Promise<void>;
    unsubscribe: (req: AuthRequest, res: Response) => Promise<void>;
}
//# sourceMappingURL=alertController.d.ts.map