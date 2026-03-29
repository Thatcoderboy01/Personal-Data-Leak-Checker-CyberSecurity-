const COMMON = new Set([
    'password',
    '123456',
    '12345678',
    'qwerty',
    'letmein',
    'admin',
    'welcome',
    'monkey',
]);
function charsetVariety(pw) {
    let bits = 0;
    if (/[a-z]/.test(pw))
        bits += 26;
    if (/[A-Z]/.test(pw))
        bits += 26;
    if (/[0-9]/.test(pw))
        bits += 10;
    if (/[^a-zA-Z0-9]/.test(pw))
        bits += 32;
    return bits;
}
/** Shannon entropy estimate on character classes (simplified). */
function estimateEntropyBits(password) {
    const pool = charsetVariety(password);
    if (pool === 0)
        return 0;
    return Math.log2(Math.pow(pool, password.length));
}
export function analyzePasswordStrength(password) {
    const suggestions = [];
    let score = 0;
    const maxScore = 100;
    if (password.length < 8)
        suggestions.push('Use at least 12 characters for better protection.');
    if (password.length >= 12)
        score += 20;
    else if (password.length >= 8)
        score += 10;
    if (/[a-z]/.test(password))
        score += 10;
    if (/[A-Z]/.test(password))
        score += 15;
    if (/[0-9]/.test(password))
        score += 15;
    if (/[^a-zA-Z0-9]/.test(password))
        score += 20;
    const lower = password.toLowerCase();
    if (COMMON.has(lower)) {
        score = Math.min(score, 15);
        suggestions.push('Avoid common passwords and dictionary words.');
    }
    if (/(.)\1{2,}/.test(password)) {
        score -= 10;
        suggestions.push('Reduce repeated characters.');
    }
    if (/^(012|123|abc|qwe)/i.test(password)) {
        score -= 5;
        suggestions.push('Avoid predictable sequences.');
    }
    const entropyBits = Math.min(estimateEntropyBits(password), 128);
    if (entropyBits < 40)
        suggestions.push('Increase length and mix character types to raise entropy.');
    if (entropyBits >= 60)
        score += 10;
    score = Math.max(0, Math.min(maxScore, score));
    let label = 'weak';
    if (score >= 75)
        label = 'strong';
    else if (score >= 55)
        label = 'good';
    else if (score >= 35)
        label = 'fair';
    if (!suggestions.length && score < maxScore) {
        suggestions.push('Consider a unique passphrase or password manager-generated secret.');
    }
    return { score, maxScore, label, entropyBits: Math.round(entropyBits * 10) / 10, suggestions };
}
//# sourceMappingURL=passwordStrengthService.js.map