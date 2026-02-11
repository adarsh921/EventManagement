import express from "express";
import {
  createMembership,
  getMemberships,
  updateMembership,
  deleteMembership,
} from "../controllers/membershipController.js";

const router = express.Router();

router.post("/", createMembership);
router.get("/", getMemberships);
router.put("/:id", updateMembership);
router.delete("/:id", deleteMembership);

export default router;
