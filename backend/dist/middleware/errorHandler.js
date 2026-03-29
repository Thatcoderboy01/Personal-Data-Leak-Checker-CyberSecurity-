import { logger } from '../utils/logger.js';
import { env } from '../config/env.js';
export function notFoundHandler(req, res) {
    res.status(404).json({ error: 'Not found', path: req.originalUrl });
}
export function errorHandler(err, req, res, _next) {
    const status = err.statusCode ?? err.status ?? 500;
    if (status >= 500) {
        logger.error(err.message, { stack: err.stack, path: req.originalUrl });
    }
    else {
        logger.warn(err.message, { path: req.originalUrl });
    }
    res.status(status).json({
        error: err.message || 'Internal Server Error',
        ...(env.NODE_ENV !== 'production' && status >= 500 ? { stack: err.stack } : {}),
    });
}
//# sourceMappingURL=errorHandler.js.map