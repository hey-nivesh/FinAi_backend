import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Budget } from "../models/budget.model.js";

const createBudget = asyncHandler(async (req, res) => {
  const { category, amount, period, startDate, endDate } = req.body;
  
  if (!category || !amount || !period) {
    throw new ApiError(400, "Category, amount, and period are required");
  }
  
  const budget = await Budget.create({
    user: req.user._id,
    category,
    amount,
    period,
    startDate: startDate || Date.now(),
    endDate: endDate || null
  });
  
  return res
    .status(201)
    .json(new ApiResponse(201, budget, "Budget created successfully"));
});

const getUserBudgets = asyncHandler(async (req, res) => {
  const budgets = await Budget.find({ 
    user: req.user._id,
    isActive: true
  });
  
  return res
    .status(200)
    .json(new ApiResponse(200, budgets, "Budgets fetched successfully"));
});

const updateBudget = asyncHandler(async (req, res) => {
  const { budgetId } = req.params;
  const { category, amount, period, startDate, endDate, isActive } = req.body;
  
  const budget = await Budget.findById(budgetId);
  
  if (!budget) {
    throw new ApiError(404, "Budget not found");
  }
  
  if (budget.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not authorized to update this budget");
  }
  
  if (category) budget.category = category;
  if (amount) budget.amount = amount;
  if (period) budget.period = period;
  if (startDate) budget.startDate = startDate;
  if (endDate !== undefined) budget.endDate = endDate;
  if (isActive !== undefined) budget.isActive = isActive;
  
  await budget.save();
  
  return res
    .status(200)
    .json(new ApiResponse(200, budget, "Budget updated successfully"));
});

const deleteBudget = asyncHandler(async (req, res) => {
  const { budgetId } = req.params;
  
  const budget = await Budget.findById(budgetId);
  
  if (!budget) {
    throw new ApiError(404, "Budget not found");
  }
  
  if (budget.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not authorized to delete this budget");
  }
  
  await Budget.findByIdAndDelete(budgetId);
  
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Budget deleted successfully"));
});

export {
  createBudget,
  getUserBudgets,
  updateBudget,
  deleteBudget
};