import { verifyAccessToken } from '../services/tokenService.js';
export function requireAuth(req, res, next) {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
    }
    const token = header.slice('Bearer '.length);
    try {
        const payload = verifyAccessToken(token);
        req.userId = payload.sub;
        req.userEmail = payload.email;
        next();
    }
    catch {
        res.status(401).json({ error: 'Invalid or expired token' });
    }
}
//# sourceMappingURL=authMiddleware.js.map