import { Router } from 'express';
import { BreachController } from '../../controllers/breachController.js';
import { validateQuery } from '../../middleware/validateRequest.js';
import { requireAuth } from '../../middleware/authMiddleware.js';
import { optionalAuth } from '../../middleware/optionalAuth.js';
import { breachLimiter } from '../../middleware/rateLimit.js';
import { breachCheckQuerySchema } from '../../validators/breachSchemas.js';
const r = Router();
const c = new BreachController();
r.get('/check', breachLimiter, optionalAuth, validateQuery(breachCheckQuerySchema), c.check);
r.get('/history', requireAuth, c.history);
export const breachRoutes = r;
//# sourceMappingURL=breach.routes.js.map