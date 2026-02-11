import Transaction from "../models/Transaction.js";

export const createTransaction = async (req, res) => {
  const transaction = await Transaction.create(req.body);
  res.json(transaction);
};

export const getTransactions = async (req, res) => {
  const transactions = await Transaction.find()
    .populate("userId")
    .populate("products");
  res.json(transactions);
};
