import { z } from 'zod';
export const breachCheckQuerySchema = z.object({
    email: z.string().email().max(320),
});
export const emailParamSchema = z.object({
    email: z.string().email().max(320),
});
export const passwordStrengthSchema = z.object({
    password: z.string().min(1).max(256),
});
export const dashboardQuerySchema = z.object({
    includePasswordHint: z.coerce.boolean().optional(),
});
//# sourceMappingURL=breachSchemas.js.map