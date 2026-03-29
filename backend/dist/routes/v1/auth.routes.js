import { Router } from 'express';
import { AuthController } from '../../controllers/authController.js';
import { validateBody } from '../../middleware/validateRequest.js';
import { requireAuth } from '../../middleware/authMiddleware.js';
import { authLimiter } from '../../middleware/rateLimit.js';
import { loginSchema, refreshSchema, signupSchema, verifyOtpSchema, resendOtpSchema, logoutSchema, } from '../../validators/authSchemas.js';
const r = Router();
const c = new AuthController();
r.post('/signup', authLimiter, validateBody(signupSchema), c.signup);
r.post('/verify-otp', authLimiter, validateBody(verifyOtpSchema), c.verifyOtp);
r.post('/resend-otp', authLimiter, validateBody(resendOtpSchema), c.resendOtp);
r.post('/login', authLimiter, validateBody(loginSchema), c.login);
r.post('/refresh', validateBody(refreshSchema), c.refresh);
r.post('/logout', validateBody(logoutSchema), c.logout);
r.post('/logout-all', requireAuth, c.logoutAll);
r.get('/me', requireAuth, c.me);
export const authRoutes = r;
//# sourceMappingURL=auth.routes.js.map