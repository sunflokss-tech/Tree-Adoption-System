import express from "express";
import {
  getSaplings,
  getMySaplingOrders,
  createSapling,
  updateSapling,
  deleteSapling,
} from "../controllers/saplingController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getSaplings);
router.get("/mine", protect, getMySaplingOrders);

router.post("/", protect, adminOnly, createSapling);
router.put("/:id", protect, adminOnly, updateSapling);
router.delete("/:id", protect, adminOnly, deleteSapling);

export default router;
