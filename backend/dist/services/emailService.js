import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';
let transporter = null;
function getTransporter() {
    if (!env.SMTP_HOST || !env.SMTP_FROM) {
        return null;
    }
    if (!transporter) {
        transporter = nodemailer.createTransport({
            host: env.SMTP_HOST,
            port: env.SMTP_PORT ?? 587,
            secure: env.SMTP_PORT === 465,
            auth: env.SMTP_USER && env.SMTP_PASS
                ? { user: env.SMTP_USER, pass: env.SMTP_PASS }
                : undefined,
        });
    }
    return transporter;
}
export async function sendOtpEmail(to, code) {
    const tx = getTransporter();
    const subject = 'Your verification code';
    const text = `Your verification code is: ${code}\n\nThis code expires in 10 minutes. If you did not request this, ignore this email.`;
    const html = `<p>Your verification code is: <strong>${code}</strong></p><p>This code expires in 10 minutes.</p>`;
    if (!tx || !env.SMTP_FROM) {
        logger.warn('SMTP not configured; OTP email not sent', { to, code });
        return;
    }
    await tx.sendMail({
        from: env.SMTP_FROM,
        to,
        subject,
        text,
        html,
    });
    logger.info('OTP email sent', { to });
}
export async function sendBreachAlertEmail(to, payload) {
    const tx = getTransporter();
    const subject = 'New data breach detected for your email';
    const text = `We detected ${payload.newCount} new breach record(s) affecting ${payload.email}. Log in to your dashboard for details.`;
    if (!tx || !env.SMTP_FROM) {
        logger.warn('SMTP not configured; breach alert not sent', { to });
        return;
    }
    await tx.sendMail({
        from: env.SMTP_FROM,
        to,
        subject,
        text,
        html: `<p>${text}</p>`,
    });
    logger.info('Breach alert email sent', { to });
}
//# sourceMappingURL=emailService.js.map