import express from "express";
import {
  createMembership,
  getMemberships,
} from "../controllers/membershipController.js";

const router = express.Router();

// Create Membership
router.post("/", createMembership);

// Get All Memberships
router.get("/", getMemberships);

export default router;