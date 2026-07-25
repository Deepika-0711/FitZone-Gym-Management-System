import express from "express";
import {
  registerUser,
  loginUser,
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// ================= Authentication =================

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// ================= Members CRUD =================

// Get All Members
router.get("/", getUsers);

// Add Member
router.post("/", addUser);

// Update Member
router.put("/:id", updateUser);

// Delete Member
router.delete("/:id", deleteUser);

export default router;