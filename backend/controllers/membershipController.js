import Membership from "../models/Membership.js";

export const createMembership = async (req, res) => {
  const membership = await Membership.create(req.body);
  res.json(membership);
};

export const getMemberships = async (req, res) => {
  const memberships = await Membership.find();
  res.json(memberships);
};

export const updateMembership = async (req, res) => {
  const updated = await Membership.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

export const deleteMembership = async (req, res) => {
  await Membership.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
