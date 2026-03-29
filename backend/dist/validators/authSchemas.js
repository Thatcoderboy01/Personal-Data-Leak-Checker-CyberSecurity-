import { z } from 'zod';
export const signupSchema = z.object({
    email: z.string().email().max(320),
    password: z.string().min(12).max(128),
});
export const verifyOtpSchema = z.object({
    email: z.string().email(),
    code: z.string().regex(/^\d{6}$/, 'OTP must be 6 digits'),
});
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});
export const refreshSchema = z.object({
    refreshToken: z.string().min(10),
});
export const resendOtpSchema = z.object({
    email: z.string().email(),
});
export const logoutSchema = z.object({
    refreshToken: z.string().min(10).optional(),
});
//# sourceMappingURL=authSchemas.js.map