import { Router } from 'express';
import { AlertController } from '../../controllers/alertController.js';
import { requireAuth } from '../../middleware/authMiddleware.js';
const r = Router();
const c = new AlertController();
r.post('/subscribe', requireAuth, c.subscribe);
r.post('/unsubscribe', requireAuth, c.unsubscribe);
export const alertsRoutes = r;
//# sourceMappingURL=alerts.routes.js.map