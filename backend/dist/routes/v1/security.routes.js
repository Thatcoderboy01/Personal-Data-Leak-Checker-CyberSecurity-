import { Router } from 'express';
import { SecurityController } from '../../controllers/securityController.js';
import { validateBody } from '../../middleware/validateRequest.js';
import { requireAuth } from '../../middleware/authMiddleware.js';
import { breachLimiter } from '../../middleware/rateLimit.js';
import { passwordStrengthSchema } from '../../validators/breachSchemas.js';
import { z } from 'zod';
const r = Router();
const c = new SecurityController();
const scoreSchema = z.object({
    password: z.string().max(256).optional(),
});
r.post('/password-strength', breachLimiter, validateBody(passwordStrengthSchema), c.passwordStrength);
r.post('/score', requireAuth, validateBody(scoreSchema), c.score);
export const securityRoutes = r;
//# sourceMappingURL=security.routes.js.map