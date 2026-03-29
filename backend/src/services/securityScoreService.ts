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
  factors: { name: string; impact: number; detail: string }[];
  recommendations: string[];
}

/**
 * Composite score 0–100: breaches dominate risk; password quality and practices add resilience.
 */
export function computeSecurityScore(input: SecurityScoreInput): SecurityScoreResult {
  const factors: SecurityScoreResult['factors'] = [];
  const recommendations: string[] = [];

  let score = 100;

  const breachPenalty = Math.min(60, input.breachCount * 12);
  score -= breachPenalty;
  factors.push({
    name: 'breach_exposure',
    impact: -breachPenalty,
    detail: `${input.breachCount} known breach(es) associated with this email.`,
  });
  if (input.breachCount > 0) {
    recommendations.push('Change passwords for affected accounts and avoid password reuse.');
    recommendations.push('Use a password manager to generate unique secrets per site.');
  }

  if (input.passwordStrength) {
    const pw = input.passwordStrength;
    const pwBoost = Math.round((pw.score / pw.maxScore) * 25);
    score = score - 25 + pwBoost;
    factors.push({
      name: 'password_hygiene',
      impact: pwBoost - 25,
      detail: `Password strength rated as ${pw.label} (entropy ~${pw.entropyBits} bits).`,
    });
    pw.suggestions.slice(0, 2).forEach((s) => recommendations.push(s));
  }

  if (input.twoFactorEnabled === false) {
    score -= 10;
    factors.push({
      name: 'mfa',
      impact: -10,
      detail: 'Multi-factor authentication not enabled.',
    });
    recommendations.push('Enable two-factor authentication (2FA) on critical accounts.');
  }

  if (input.uniquePasswordPerSite === false) {
    score -= 5;
    factors.push({
      name: 'reuse',
      impact: -5,
      detail: 'Password reuse across sites increases blast radius.',
    });
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  if (!recommendations.includes('Use a password manager to generate unique secrets per site.')) {
    recommendations.push('Use a password manager to generate unique secrets per site.');
  }

  return {
    score,
    maxScore: 100,
    factors,
    recommendations: [...new Set(recommendations)].slice(0, 8),
  };
}

export { analyzePasswordStrength };
