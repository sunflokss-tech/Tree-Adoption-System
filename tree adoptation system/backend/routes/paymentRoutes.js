import express from "express";
import {
  createOrder,
  verifyAndAdopt,
  createSaplingOrder,
  verifySaplingOrder,
} from "../controllers/paymentController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Tree adoption checkout
router.post("/create-order", protect, createOrder);
router.post("/verify-and-adopt", protect, verifyAndAdopt);

// Standalone sapling checkout - no tree adoption required
router.post("/create-sapling-order", protect, createSaplingOrder);
router.post("/verify-sapling-order", protect, verifySaplingOrder);

export default router;
