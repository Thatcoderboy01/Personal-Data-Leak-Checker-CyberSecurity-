import { AlertRepository } from '../repositories/alertRepository.js';
import { BreachService } from '../services/breachService.js';
const alerts = new AlertRepository();
const breachService = new BreachService();
export class AlertController {
    subscribe = async (req, res) => {
        const email = req.userEmail;
        const { breaches } = await breachService.checkEmail(email, { persist: false });
        const sub = await alerts.upsertForUser(req.userId, email, breaches.length);
        res.status(201).json({
            active: sub.active,
            lastKnownBreachCount: sub.lastKnownBreachCount,
            lastCheckedAt: sub.lastCheckedAt,
        });
    };
    unsubscribe = async (req, res) => {
        await alerts.deactivate(req.userId);
        res.status(204).send();
    };
}
//# sourceMappingURL=alertController.js.map