import { Router } from 'express';
import { DashboardController } from '../../controllers/dashboardController.js';
import { requireAuth } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validateRequest.js';
import { z } from 'zod';
const r = Router();
const c = new DashboardController();
const bodyOptionalPw = z.object({
    password: z.string().max(256).optional(),
});
r.get('/summary', requireAuth, c.summary);
r.post('/summary', requireAuth, validateBody(bodyOptionalPw), c.summaryWithPassword);
export const dashboardRoutes = r;
//# sourceMappingURL=dashboard.routes.js.map