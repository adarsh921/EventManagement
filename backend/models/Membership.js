import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema({
  title: String,
  duration: Number,
  price: Number,
});

export default mongoose.model("Membership", membershipSchema);
