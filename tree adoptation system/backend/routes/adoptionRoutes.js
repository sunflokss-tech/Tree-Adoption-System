import express from "express";
import {
  createAdoption,
  getMyAdoptions,
  getAdoptionById,
  getAllAdoptions,
  cancelAdoption,
} from "../controllers/adoptionController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createAdoption);
router.get("/mine", protect, getMyAdoptions);
router.get("/", protect, adminOnly, getAllAdoptions);
router.get("/:id", protect, getAdoptionById);
router.put("/:id/cancel", protect, cancelAdoption);

export default router;
