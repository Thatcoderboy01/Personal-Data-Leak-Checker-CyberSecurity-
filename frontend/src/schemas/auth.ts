import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(12, 'At least 12 characters'),
});

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, '6-digit code'),
});

export const breachCheckSchema = z.object({
  email: z.string().email(),
});

export const passwordSampleSchema = z.object({
  password: z.string().min(1),
});
