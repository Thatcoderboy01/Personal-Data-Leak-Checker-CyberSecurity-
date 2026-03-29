import type { PasswordStrengthResult } from './passwordStrengthService.js';
import { analyzePasswordStrength } from './passwordStrengthService.js';
export interface SecurityScoreInput {
    breachCount: number;
    passwordStrength?: PasswordStrengthResult | null;
    twoFactorEnabled?: boolean;
    uniquePasswordPerSite?: boolean;
}
export interface SecurityScoreResult {
    score: number;
    maxScore: number;
    factors: {
        name: string;
        impact: number;
        detail: string;
    }[];
    recommendations: string[];
}
/**
 * Composite score 0–100: breaches dominate risk; password quality and practices add resilience.
 */
export declare function computeSecurityScore(input: SecurityScoreInput): SecurityScoreResult;
export { analyzePasswordStrength };
//# sourceMappingURL=securityScoreService.d.ts.map