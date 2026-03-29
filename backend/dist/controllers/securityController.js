import { analyzePasswordStrength, computeSecurityScore } from '../services/securityScoreService.js';
import { BreachService } from '../services/breachService.js';
const breachService = new BreachService();
export class SecurityController {
    passwordStrength = async (req, res) => {
        const { password } = req.body;
        const analysis = analyzePasswordStrength(password);
        res.json(analysis);
    };
    /** Full score for logged-in user using their email + optional password sample (not stored). */
    score = async (req, res) => {
        const email = req.userEmail;
        const passwordSample = req.body?.password;
        const { breaches } = await breachService.checkEmail(email, {
            userId: req.userId,
            persist: false,
        });
        const pw = passwordSample ? analyzePasswordStrength(passwordSample) : null;
        const score = computeSecurityScore({
            breachCount: breaches.length,
            passwordStrength: pw,
            twoFactorEnabled: false,
            uniquePasswordPerSite: undefined,
        });
        res.json({
            email,
            breachCount: breaches.length,
            securityScore: score,
            passwordAnalysis: pw,
        });
    };
}
//# sourceMappingURL=securityController.js.map