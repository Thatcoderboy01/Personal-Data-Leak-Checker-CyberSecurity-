import { BreachService } from '../services/breachService.js';
const breachService = new BreachService();
export class BreachController {
    /** Public or optional-auth: rate-limited breach lookup */
    check = async (req, res) => {
        const email = String(req.query.email ?? '');
        const userId = req.userId;
        const result = await breachService.checkEmail(email, {
            userId: userId,
            persist: Boolean(userId),
        });
        res.json({
            email,
            breachCount: result.breaches.length,
            breaches: result.breaches,
            source: result.source,
            fromCache: result.fromCache,
        });
    };
    history = async (req, res) => {
        const rows = await breachService.history(req.userId);
        res.json({ checks: rows });
    };
}
//# sourceMappingURL=breachController.js.map