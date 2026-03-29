import { describe, it, expect } from '@jest/globals';
import { analyzePasswordStrength } from '../src/services/passwordStrengthService.js';

describe('passwordStrengthService', () => {
  it('rates weak passwords low', () => {
    const r = analyzePasswordStrength('password');
    expect(r.score).toBeLessThan(40);
    expect(r.label).toBe('weak');
  });

  it('rates long mixed passwords higher', () => {
    const r = analyzePasswordStrength('Tr0ub4dor&extra-length');
    expect(r.score).toBeGreaterThan(50);
    expect(r.entropyBits).toBeGreaterThan(20);
  });
});
