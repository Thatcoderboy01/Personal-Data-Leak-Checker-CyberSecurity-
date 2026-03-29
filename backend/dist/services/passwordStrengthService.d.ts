export interface PasswordStrengthResult {
    score: number;
    maxScore: number;
    label: 'weak' | 'fair' | 'good' | 'strong';
    entropyBits: number;
    suggestions: string[];
}
export declare function analyzePasswordStrength(password: string): PasswordStrengthResult;
//# sourceMappingURL=passwordStrengthService.d.ts.map