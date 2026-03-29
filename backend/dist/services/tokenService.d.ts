export interface AccessPayload {
    sub: string;
    email: string;
    type: 'access';
}
export interface RefreshPayload {
    sub: string;
    jti: string;
    tv: number;
    type: 'refresh';
}
export declare function signAccessToken(userId: string, email: string): string;
export declare function signRefreshToken(userId: string, refreshTokenVersion: number): string;
export declare function verifyAccessToken(token: string): AccessPayload;
export declare function verifyRefreshToken(token: string): RefreshPayload;
export declare function assertRefreshSessionValid(payload: RefreshPayload, userRefreshVersion: number): Promise<void>;
export declare function revokeRefreshSession(jti: string): Promise<void>;
export declare function rotateRefreshSession(oldJti: string, userId: string, refreshTokenVersion: number): Promise<string>;
//# sourceMappingURL=tokenService.d.ts.map