import mongoose, { Schema } from "mongoose";

const goalSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    targetAmount: {
      type: Number,
      required: true,
    },
    currentAmount: {
      type: Number,
      default: 0,
    },
    targetDate: {
      type: Date,
      required: true,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    category: {
      type: String,
      default: "Savings",
    }
  },
  { timestamps: true }
);

export const Goal = mongoose.model("Goal", goalSchema);