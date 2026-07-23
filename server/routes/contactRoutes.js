import express from "express";
import {
  createContact,
  getContacts,
} from "../controllers/contactController.js";

const router = express.Router();

// Create Contact
router.post("/", createContact);

// Get All Contacts
router.get("/", getContacts);

export default router;