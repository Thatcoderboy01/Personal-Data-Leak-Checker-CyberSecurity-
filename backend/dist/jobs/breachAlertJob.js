import cron from 'node-cron';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';
import { AlertRepository } from '../repositories/alertRepository.js';
import { BreachService } from '../services/breachService.js';
import { sendBreachAlertEmail } from '../services/emailService.js';
const alerts = new AlertRepository();
const breachService = new BreachService();
export function startBreachAlertJob() {
    cron.schedule(env.BREACH_ALERT_CRON, async () => {
        try {
            const subs = await alerts.findActive();
            for (const sub of subs) {
                const { breaches } = await breachService.checkEmail(sub.email, { persist: false });
                const count = breaches.length;
                if (count > sub.lastKnownBreachCount) {
                    await sendBreachAlertEmail(sub.email, {
                        newCount: count - sub.lastKnownBreachCount,
                        email: sub.email,
                    });
                }
                await alerts.updateLastState(sub.userId, count);
            }
            logger.debug('Breach alert job completed', { subscribers: subs.length });
        }
        catch (e) {
            logger.error('Breach alert job failed', { err: String(e) });
        }
    });
    logger.info('Breach alert cron scheduled', { schedule: env.BREACH_ALERT_CRON });
}
//# sourceMappingURL=breachAlertJob.js.map