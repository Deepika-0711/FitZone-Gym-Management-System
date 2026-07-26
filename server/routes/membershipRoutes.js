import express from "express";
import {
  createMembership,
  getMemberships,
  updateMembership,
  deleteMembership,
} from "../controllers/membershipController.js";

const router = express.Router();

// ================= MEMBERSHIP ROUTES =================

// Create Membership
router.post("/", createMembership);

// Get All Memberships
router.get("/", getMemberships);

// Update Membership
router.put("/:id", updateMembership);

// Delete Membership
router.delete("/:id", deleteMembership);

export default router;