import { createApp } from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './config/database.js';
import { logger } from './utils/logger.js';
import { startBreachAlertJob } from './jobs/breachAlertJob.js';
async function main() {
    await connectDatabase();
    startBreachAlertJob();
    const app = createApp();
    const port = env.PORT;
    app.listen(port, () => {
        logger.info(`API listening on port ${port}`);
    });
}
main().catch((e) => {
    logger.error('Fatal startup error', { err: String(e) });
    process.exit(1);
});
//# sourceMappingURL=server.js.map