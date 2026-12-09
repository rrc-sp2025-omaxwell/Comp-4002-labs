import express, {Router} from "express";
import { validateRequest } from "../middleware/validate";
import { managementSchema } from "../validations/managementValidation";
import * as managementController from "../controllers/managementController";
import { requireAuth } from "@clerk/express";
import { findOrCreateUser } from "../middleware/findOrCreateUser";
import { requireAdmin } from "../middleware/adminAuth";

// MANAGEMENT ROUTES

const router: Router = express.Router();

// Get All Managers Route
router.get("/organization",
    findOrCreateUser, 
    managementController.getAllManagers
);

// Create New Manager Route
router.post("/organization", 
    requireAuth(), 
    requireAdmin,
    validateRequest(managementSchema), 
    managementController.createManager
);


export default router;