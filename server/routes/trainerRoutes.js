import express from "express";
import {
  createTrainer,
  getTrainers,
  updateTrainer,
  deleteTrainer,
} from "../controllers/trainerController.js";

const router = express.Router();

router.post("/", createTrainer);
router.get("/", getTrainers);
router.put("/:id", updateTrainer);
router.delete("/:id", deleteTrainer);

export default router;