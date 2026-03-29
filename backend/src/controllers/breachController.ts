import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
import { BreachService } from '../services/breachService.js';
import type { Types } from 'mongoose';

const breachService = new BreachService();

export class BreachController {
  /** Public or optional-auth: rate-limited breach lookup */
  check = async (req: AuthRequest, res: Response): Promise<void> => {
    const email = String(req.query.email ?? '');
    const userId = req.userId as string | undefined;
    const result = await breachService.checkEmail(email, {
      userId: userId as unknown as Types.ObjectId | undefined,
      persist: Boolean(userId),
    });
    res.json({
      email,
      breachCount: result.breaches.length,
      breaches: result.breaches,
      source: result.source,
      fromCache: result.fromCache,
    });
  };

  history = async (req: AuthRequest, res: Response): Promise<void> => {
    const rows = await breachService.history(req.userId! as unknown as Types.ObjectId);
    res.json({ checks: rows });
  };
}
