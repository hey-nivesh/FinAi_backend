import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  createGoal,
  getUserGoals,
  updateGoal,
  deleteGoal
} from "../controllers/goal.controller.js";

const router = Router();

// Apply authentication middleware to all goal routes
router.use(verifyJWT);

// Goal routes
router.post("/", createGoal);
router.get("/", getUserGoals);
router.patch("/:goalId", updateGoal);
router.delete("/:goalId", deleteGoal);

export default router;