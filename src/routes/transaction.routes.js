import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  createTransaction,
  getUserTransactions,
  updateTransaction,
  deleteTransaction,
  getTransactionStats
} from "../controllers/transaction.controller.js";

const router = Router();

// Apply authentication middleware to all transaction routes
router.use(verifyJWT);

// Transaction routes
router.post("/", createTransaction);
router.get("/", getUserTransactions);
router.patch("/:transactionId", updateTransaction);
router.delete("/:transactionId", deleteTransaction);
router.get("/stats", getTransactionStats);

export default router;