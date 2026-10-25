import express from "express";
import {
  getTrees,
  getTreeById,
  createTree,
  updateTree,
  deleteTree,
  getSpeciesList,
  getImpactStats,
} from "../controllers/treeController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getTrees);
router.get("/species", getSpeciesList);
router.get("/stats/impact", getImpactStats);
router.get("/:id", getTreeById);

router.post("/", protect, adminOnly, createTree);
router.put("/:id", protect, adminOnly, updateTree);
router.delete("/:id", protect, adminOnly, deleteTree);

export default router;
