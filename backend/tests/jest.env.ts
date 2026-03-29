process.env.NODE_ENV = 'test';
process.env.MONGODB_URI ??= 'mongodb://127.0.0.1:27017/leak_checker_test';
process.env.REDIS_URL ??= 'redis://127.0.0.1:6379';
process.env.JWT_ACCESS_SECRET ??= 'test-access-secret-32-chars-minimum!!';
process.env.JWT_REFRESH_SECRET ??= 'test-refresh-secret-32chars-minimum!!';
process.env.FRONTEND_URL ??= 'http://localhost:5173';
