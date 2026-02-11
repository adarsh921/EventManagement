import User from "../models/User.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password }).select("-password");

  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json(user);
};
