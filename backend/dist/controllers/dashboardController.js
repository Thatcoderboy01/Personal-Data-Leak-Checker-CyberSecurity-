import { BreachService } from '../services/breachService.js';
import { computeSecurityScore, analyzePasswordStrength } from '../services/securityScoreService.js';
const breachService = new BreachService();
export class DashboardController {
    summary = async (req, res) => {
        const email = req.userEmail;
        const { breaches } = await breachService.checkEmail(email, {
            userId: req.userId,
            persist: false,
        });
        const score = computeSecurityScore({
            breachCount: breaches.length,
            passwordStrength: null,
            twoFactorEnabled: false,
        });
        const timeline = [...breaches]
            .sort((a, b) => b.breachDate.localeCompare(a.breachDate))
            .slice(0, 20)
            .map((b) => ({
            name: b.name,
            title: b.title,
            breachDate: b.breachDate,
            dataClasses: b.dataClasses,
        }));
        res.json({
            email,
            riskScore: score.score,
            maxScore: score.maxScore,
            factors: score.factors,
            recommendations: score.recommendations,
            breachCount: breaches.length,
            timeline,
        });
    };
    /** Optional: include client-only password strength preview (never persisted). */
    summaryWithPassword = async (req, res) => {
        const email = req.userEmail;
        const password = req.body?.password;
        const { breaches } = await breachService.checkEmail(email, { persist: false });
        const pw = password ? analyzePasswordStrength(password) : null;
        const score = computeSecurityScore({
            breachCount: breaches.length,
            passwordStrength: pw,
            twoFactorEnabled: false,
        });
        res.json({
            email,
            riskScore: score.score,
            recommendations: score.recommendations,
            breachCount: breaches.length,
            passwordAnalysis: pw,
        });
    };
}
//# sourceMappingURL=dashboardController.js.map