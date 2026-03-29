import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
import { AlertRepository } from '../repositories/alertRepository.js';
import { BreachService } from '../services/breachService.js';
import type { Types } from 'mongoose';

const alerts = new AlertRepository();
const breachService = new BreachService();

export class AlertController {
  subscribe = async (req: AuthRequest, res: Response): Promise<void> => {
    const email = req.userEmail!;
    const { breaches } = await breachService.checkEmail(email, { persist: false });
    const sub = await alerts.upsertForUser(
      req.userId! as unknown as Types.ObjectId,
      email,
      breaches.length
    );
    res.status(201).json({
      active: sub.active,
      lastKnownBreachCount: sub.lastKnownBreachCount,
      lastCheckedAt: sub.lastCheckedAt,
    });
  };

  unsubscribe = async (req: AuthRequest, res: Response): Promise<void> => {
    await alerts.deactivate(req.userId! as unknown as Types.ObjectId);
    res.status(204).send();
  };
}
