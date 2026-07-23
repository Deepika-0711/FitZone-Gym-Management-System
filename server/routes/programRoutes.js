import express from "express";
import {
  createProgram,
  getPrograms,
  updateProgram,
  deleteProgram,
} from "../controllers/programController.js";

const router = express.Router();

router.post("/", createProgram);
router.get("/", getPrograms);
router.put("/:id", updateProgram);
router.delete("/:id", deleteProgram);

export default router;