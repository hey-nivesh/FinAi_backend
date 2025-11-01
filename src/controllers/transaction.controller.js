import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Transaction } from "../models/transaction.model.js";

const createTransaction = asyncHandler(async (req, res) => {
  const { amount, type, category, description, date } = req.body;
  
  if (!amount || !type || !category) {
    throw new ApiError(400, "Amount, type, and category are required");
  }
  
  const transaction = await Transaction.create({
    user: req.user._id,
    amount,
    type,
    category,
    description: description || "",
    date: date || Date.now()
  });
  
  return res
    .status(201)
    .json(new ApiResponse(201, transaction, "Transaction created successfully"));
});

const getUserTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id })
    .sort({ date: -1 });
  
  return res
    .status(200)
    .json(new ApiResponse(200, transactions, "Transactions fetched successfully"));
});

const updateTransaction = asyncHandler(async (req, res) => {
  const { transactionId } = req.params;
  const { amount, type, category, description, date } = req.body;
  
  const transaction = await Transaction.findById(transactionId);
  
  if (!transaction) {
    throw new ApiError(404, "Transaction not found");
  }
  
  if (transaction.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not authorized to update this transaction");
  }
  
  if (amount) transaction.amount = amount;
  if (type) transaction.type = type;
  if (category) transaction.category = category;
  if (description !== undefined) transaction.description = description;
  if (date) transaction.date = date;
  
  await transaction.save();
  
  return res
    .status(200)
    .json(new ApiResponse(200, transaction, "Transaction updated successfully"));
});

const deleteTransaction = asyncHandler(async (req, res) => {
  const { transactionId } = req.params;
  
  const transaction = await Transaction.findById(transactionId);
  
  if (!transaction) {
    throw new ApiError(404, "Transaction not found");
  }
  
  if (transaction.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not authorized to delete this transaction");
  }
  
  await Transaction.findByIdAndDelete(transactionId);
  
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Transaction deleted successfully"));
});

const getTransactionStats = asyncHandler(async (req, res) => {
  const { period } = req.query;
  let startDate;
  
  switch(period) {
    case "week":
      startDate = new Date();
      startDate.setDate(startDate.getDate() - 7);
      break;
    case "month":
      startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 1);
      break;
    case "year":
      startDate = new Date();
      startDate.setFullYear(startDate.getFullYear() - 1);
      break;
    default:
      startDate = new Date(0); // All time
  }
  
  const stats = await Transaction.aggregate([
    {
      $match: {
        user: req.user._id,
        date: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
        count: { $sum: 1 }
      }
    }
  ]);
  
  const formattedStats = {
    income: 0,
    expenses: 0,
    incomeCount: 0,
    expenseCount: 0
  };
  
  stats.forEach(stat => {
    if (stat._id === "income") {
      formattedStats.income = stat.total;
      formattedStats.incomeCount = stat.count;
    } else if (stat._id === "expense") {
      formattedStats.expenses = stat.total;
      formattedStats.expenseCount = stat.count;
    }
  });
  
  formattedStats.savings = formattedStats.income - formattedStats.expenses;
  
  return res
    .status(200)
    .json(new ApiResponse(200, formattedStats, "Transaction stats fetched successfully"));
});

export {
  createTransaction,
  getUserTransactions,
  updateTransaction,
  deleteTransaction,
  getTransactionStats
};