import type { Request, Response, NextFunction } from 'express';
import type { ZodType } from 'zod';
type Schema = ZodType<unknown>;
export declare function validateBody(schema: Schema): (req: Request, res: Response, next: NextFunction) => void;
export declare function validateQuery(schema: Schema): (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validateRequest.d.ts.map