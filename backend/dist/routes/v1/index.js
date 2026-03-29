import { Router } from 'express';
import { authRoutes } from './auth.routes.js';
import { breachRoutes } from './breach.routes.js';
import { securityRoutes } from './security.routes.js';
import { dashboardRoutes } from './dashboard.routes.js';
import { alertsRoutes } from './alerts.routes.js';
const v1 = Router();
v1.use('/auth', authRoutes);
v1.use('/breach', breachRoutes);
v1.use('/security', securityRoutes);
v1.use('/dashboard', dashboardRoutes);
v1.use('/alerts', alertsRoutes);
export { v1 as v1Routes };
//# sourceMappingURL=index.js.map