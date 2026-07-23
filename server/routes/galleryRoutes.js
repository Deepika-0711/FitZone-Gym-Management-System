import express from "express";
import {
  createImage,
  getImages,
  deleteImage,
} from "../controllers/galleryController.js";

const router = express.Router();

router.post("/", createImage);
router.get("/", getImages);
router.delete("/:id", deleteImage);

export default router;