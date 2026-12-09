import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import * as userService from "../services/userService";

declare global {
    namespace Express {
        interface Request {
            userId?: string | null;
        }
    }
}

export const findOrCreateUser = async (
    req: Request,
    _res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { userId } = getAuth(req);

        // Is null if no userId is found.
        if (!userId) {
            req.userId = null;
            return next();
        }

        await userService.getOrCreateUser(userId);
        req.userId = userId;
        return next();

    } catch (error) {
        return next(error);
    }
};
