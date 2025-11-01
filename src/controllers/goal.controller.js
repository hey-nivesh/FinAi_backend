import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Goal } from "../models/goal.model.js";

const createGoal = asyncHandler(async (req, res) => {
  const { name, targetAmount, currentAmount, targetDate, category } = req.body;
  
  if (!name || !targetAmount || !targetDate) {
    throw new ApiError(400, "Name, target amount, and target date are required");
  }
  
  const goal = await Goal.create({
    user: req.user._id,
    name,
    targetAmount,
    currentAmount: currentAmount || 0,
    targetDate,
    category: category || "Savings"
  });
  
  return res
    .status(201)
    .json(new ApiResponse(201, goal, "Goal created successfully"));
});

const getUserGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ user: req.user._id });
  
  return res
    .status(200)
    .json(new ApiResponse(200, goals, "Goals fetched successfully"));
});

const updateGoal = asyncHandler(async (req, res) => {
  const { goalId } = req.params;
  const { name, targetAmount, currentAmount, targetDate, isCompleted, category } = req.body;
  
  const goal = await Goal.findById(goalId);
  
  if (!goal) {
    throw new ApiError(404, "Goal not found");
  }
  
  if (goal.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not authorized to update this goal");
  }
  
  if (name) goal.name = name;
  if (targetAmount) goal.targetAmount = targetAmount;
  if (currentAmount !== undefined) goal.currentAmount = currentAmount;
  if (targetDate) goal.targetDate = targetDate;
  if (isCompleted !== undefined) goal.isCompleted = isCompleted;
  if (category) goal.category = category;
  
  await goal.save();
  
  return res
    .status(200)
    .json(new ApiResponse(200, goal, "Goal updated successfully"));
});

const deleteGoal = asyncHandler(async (req, res) => {
  const { goalId } = req.params;
  
  const goal = await Goal.findById(goalId);
  
  if (!goal) {
    throw new ApiError(404, "Goal not found");
  }
  
  if (goal.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not authorized to delete this goal");
  }
  
  await Goal.findByIdAndDelete(goalId);
  
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Goal deleted successfully"));
});

export {
  createGoal,
  getUserGoals,
  updateGoal,
  deleteGoal
};