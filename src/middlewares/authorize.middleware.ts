import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/app.error.js";

export const authorize = (role: string) => (req: Request, res: Response, next: NextFunction) => {
    if ((req as any).user.role !== role) {
        throw new AppError("Forbidden", 403);
    }
    next();
};
