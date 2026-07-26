import express from "express";
import {
  createContact,
  getContacts,
  deleteContact,
} from "../controllers/contactController.js";

const router = express.Router();

// Create Contact
router.post("/", createContact);

// Get All Contacts
router.get("/", getContacts);

// Delete Contact
router.delete("/:id", deleteContact);

export default router;