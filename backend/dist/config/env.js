import { config as loadEnv } from 'dotenv';
import { z } from 'zod';
loadEnv();
const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().positive().default(4000),
    MONGODB_URI: z.string().min(1),
    REDIS_URL: z.string().min(1),
    JWT_ACCESS_SECRET: z.string().min(32),
    JWT_REFRESH_SECRET: z.string().min(32),
    JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
    JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
    HIBP_API_KEY: z.string().optional(),
    HIBP_USE_MOCK: z
        .string()
        .optional()
        .transform((v) => v === 'true' || v === '1'),
    SMTP_HOST: z.string().optional(),
    SMTP_PORT: z.coerce.number().optional(),
    SMTP_USER: z.string().optional(),
    SMTP_PASS: z.string().optional(),
    SMTP_FROM: z.string().email().optional(),
    FRONTEND_URL: z.string().url().default('http://localhost:5173'),
    TRUST_PROXY: z
        .string()
        .optional()
        .transform((v) => v === 'true' || v === '1'),
    BREACH_ALERT_CRON: z.string().default('0 */6 * * *'),
});
function parseEnv() {
    const parsed = envSchema.safeParse(process.env);
    if (!parsed.success) {
        const msg = parsed.error.flatten().fieldErrors;
        throw new Error(`Invalid environment: ${JSON.stringify(msg)}`);
    }
    return parsed.data;
}
export const env = parseEnv();
//# sourceMappingURL=env.js.map