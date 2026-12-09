import type { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";

// Checks Clerk for an existing organization and if the current
// user has the proper role (admin) for access.
export function requireAdmin(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const auth = getAuth(req);

    // Check Clerk if organization exists for roles.
    if (!auth.orgId) {
        return res.status(403).json({
            success: false,
            message: "No organization found."
        });
    }


    // Check if the user has admin role for required permission.
    if (!auth.has({ role: "org:admin" })) {
        return res.status(403).json({
            success: false,
            message: "UNAUTHORIZED: Invalid permissions."
        });
    }

    next();
}