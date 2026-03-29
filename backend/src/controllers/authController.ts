import type { Response } from 'express';
import type { AuthRequest } from '../middleware/authMiddleware.js';
import { AuthService } from '../services/authService.js';

const authService = new AuthService();

export class AuthController {
  signup = async (req: AuthRequest, res: Response): Promise<void> => {
    const { email, password } = req.body as { email: string; password: string };
    const result = await authService.signup(email, password);
    res.status(201).json(result);
  };

  verifyOtp = async (req: AuthRequest, res: Response): Promise<void> => {
    const { email, code } = req.body as { email: string; code: string };
    const tokens = await authService.verifyOtp(email, code);
    res.json(tokens);
  };

  login = async (req: AuthRequest, res: Response): Promise<void> => {
    const { email, password } = req.body as { email: string; password: string };
    const tokens = await authService.login(email, password);
    res.json(tokens);
  };

  refresh = async (req: AuthRequest, res: Response): Promise<void> => {
    const { refreshToken } = req.body as { refreshToken: string };
    const tokens = await authService.refresh(refreshToken);
    res.json(tokens);
  };

  logout = async (req: AuthRequest, res: Response): Promise<void> => {
    const { refreshToken } = req.body as { refreshToken?: string };
    await authService.logout(refreshToken);
    res.status(204).send();
  };

  logoutAll = async (req: AuthRequest, res: Response): Promise<void> => {
    await authService.logoutAllSessions(req.userId!);
    res.status(204).send();
  };

  resendOtp = async (req: AuthRequest, res: Response): Promise<void> => {
    const { email } = req.body as { email: string };
    const result = await authService.resendOtp(email);
    res.json(result);
  };

  me = async (req: AuthRequest, res: Response): Promise<void> => {
    res.json({ userId: req.userId, email: req.userEmail });
  };
}
