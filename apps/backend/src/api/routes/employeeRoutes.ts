import express, {Router} from "express";
import { validateRequest } from "../middleware/validate";
import { employeeSchema } from "../validations/employeeValidation";
import * as employeeController from "../controllers/employeeController";
import { requireAuth } from "@clerk/express";
import { findOrCreateUser } from "../middleware/findOrCreateUser";
import { requireAdmin } from "../middleware/adminAuth";


// DEPARTMENT & EMPLOYEE ROUTES

const router: Router = express.Router();

// Get All Employees Route
router.get("/employees", 
    requireAuth(),
    findOrCreateUser, 
    employeeController.getAllEmployees
);

// Create New Employee Route
router.post(
    "/employees", 
    requireAuth(), 
    requireAdmin,
    validateRequest(employeeSchema), 
    employeeController.createEmployee
);


export default router;