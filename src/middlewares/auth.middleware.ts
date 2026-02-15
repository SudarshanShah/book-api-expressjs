import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../errors/app.error.js";

const JWT_SECRET = "super-secret-key";

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        throw new AppError("Unauthorized", 401);
    }

    const token = header.split(" ")[1];

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        (req as any).user = payload; // { sub, role }
        next();
    } catch {
        throw new AppError("Invalid token", 401);
    }
};
