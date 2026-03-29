export declare function getCachedBreaches<T>(email: string): Promise<T | null>;
export declare function setCachedBreaches<T>(email: string, data: T, ttlSec?: number): Promise<void>;
export declare function invalidateBreachesCache(email: string): Promise<void>;
//# sourceMappingURL=breachCacheService.d.ts.map