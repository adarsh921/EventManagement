import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    products: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
    totalAmount: Number,
    status: { type: String, default: "Paid" },
  },
  { timestamps: true },
);

export default mongoose.model("Transaction", transactionSchema);
