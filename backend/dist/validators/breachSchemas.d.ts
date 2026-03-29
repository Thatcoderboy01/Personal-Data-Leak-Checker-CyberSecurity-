import { z } from 'zod';
export declare const breachCheckQuerySchema: z.ZodObject<{
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
}, {
    email: string;
}>;
export declare const emailParamSchema: z.ZodObject<{
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
}, {
    email: string;
}>;
export declare const passwordStrengthSchema: z.ZodObject<{
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    password: string;
}, {
    password: string;
}>;
export declare const dashboardQuerySchema: z.ZodObject<{
    includePasswordHint: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    includePasswordHint?: boolean | undefined;
}, {
    includePasswordHint?: boolean | undefined;
}>;
//# sourceMappingURL=breachSchemas.d.ts.map