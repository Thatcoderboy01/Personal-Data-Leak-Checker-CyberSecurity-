import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
import { analyzePasswordStrength, computeSecurityScore } from '../services/securityScoreService.js';
import { BreachService } from '../services/breachService.js';
import type { Types } from 'mongoose';

const breachService = new BreachService();

export class SecurityController {
  passwordStrength = async (req: AuthRequest, res: Response): Promise<void> => {
    const { password } = req.body as { password: string };
    const analysis = analyzePasswordStrength(password);
    res.json(analysis);
  };

  /** Full score for logged-in user using their email + optional password sample (not stored). */
  score = async (req: AuthRequest, res: Response): Promise<void> => {
    const email = req.userEmail!;
    const passwordSample = (req.body as { password?: string })?.password;

    const { breaches } = await breachService.checkEmail(email, {
      userId: req.userId as unknown as Types.ObjectId,
      persist: false,
    });

    const pw = passwordSample ? analyzePasswordStrength(passwordSample) : null;
    const score = computeSecurityScore({
      breachCount: breaches.length,
      passwordStrength: pw,
      twoFactorEnabled: false,
      uniquePasswordPerSite: undefined,
    });

    res.json({
      email,
      breachCount: breaches.length,
      securityScore: score,
      passwordAnalysis: pw,
    });
  };
}
