import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("Product", productSchema);
