import { getAuth } from "@clerk/express";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
    const { userId } = getAuth(req);

    if (!userId) {
        return next(new AppError(401, "User is not logged in. Please login!"));
    }

    next();
}
