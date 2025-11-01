import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  createBudget,
  getUserBudgets,
  updateBudget,
  deleteBudget
} from "../controllers/budget.controller.js";

const router = Router();

// Apply authentication middleware to all budget routes
router.use(verifyJWT);

// Budget routes
router.post("/", createBudget);
router.get("/", getUserBudgets);
router.patch("/:budgetId", updateBudget);
router.delete("/:budgetId", deleteBudget);

export default router;