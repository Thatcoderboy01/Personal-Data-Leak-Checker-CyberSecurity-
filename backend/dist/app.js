import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { v1Routes } from './routes/v1/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { globalLimiter } from './middleware/rateLimit.js';
export function createApp() {
    const app = express();
    if (env.TRUST_PROXY) {
        app.set('trust proxy', 1);
    }
    app.use(helmet());
    app.use(cors({
        origin: env.FRONTEND_URL,
        credentials: true,
    }));
    app.use(express.json({ limit: '32kb' }));
    app.use(globalLimiter);
    app.get('/health', (_req, res) => {
        res.json({ status: 'ok', env: env.NODE_ENV });
    });
    app.use('/api/v1', v1Routes);
    app.use(notFoundHandler);
    app.use(errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map