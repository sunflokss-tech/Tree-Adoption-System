import Adoption from "../models/Adoption.js";
import Tree from "../models/Tree.js";

// @route  POST /api/adoptions
// @desc   Adopt a tree - creates an adoption record and marks the tree as adopted
export const createAdoption = async (req, res, next) => {
  try {
    const { treeId, durationYears, certificateName, message } = req.body;

    if (!treeId || !durationYears || !certificateName) {
      return res
        .status(400)
        .json({ message: "treeId, durationYears and certificateName are required" });
    }

    const tree = await Tree.findById(treeId);
    if (!tree) return res.status(404).json({ message: "Tree not found" });
    if (tree.status === "adopted") {
      return res.status(400).json({ message: "This tree has already been adopted" });
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setFullYear(endDate.getFullYear() + Number(durationYears));

    const adoption = await Adoption.create({
      user: req.user._id,
      tree: tree._id,
      durationYears,
      totalAmount: tree.adoptionFee * durationYears,
      certificateName,
      message,
      startDate,
      endDate,
    });

    tree.status = "adopted";
    await tree.save();

    const populated = await adoption.populate("tree");
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/adoptions/mine
// @desc   All adoptions belonging to the logged-in user
export const getMyAdoptions = async (req, res, next) => {
  try {
    const adoptions = await Adoption.find({ user: req.user._id })
      .populate("tree")
      .sort({ createdAt: -1 });
    res.json(adoptions);
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/adoptions/:id
// @desc   Get a single adoption (used for the certificate view)
export const getAdoptionById = async (req, res, next) => {
  try {
    const adoption = await Adoption.findById(req.params.id)
      .populate("tree")
      .populate("user", "name email");

    if (!adoption) return res.status(404).json({ message: "Adoption not found" });

    const isOwner = adoption.user._id.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view this adoption" });
    }

    res.json(adoption);
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/adoptions
// @desc   All adoptions in the system (admin only)
export const getAllAdoptions = async (req, res, next) => {
  try {
    const adoptions = await Adoption.find()
      .populate("tree")
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(adoptions);
  } catch (error) {
    next(error);
  }
};

// @route  PUT /api/adoptions/:id/cancel
// @desc   Cancel an adoption and free up the tree again
export const cancelAdoption = async (req, res, next) => {
  try {
    const adoption = await Adoption.findById(req.params.id);
    if (!adoption) return res.status(404).json({ message: "Adoption not found" });

    const isOwner = adoption.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to cancel this adoption" });
    }

    adoption.status = "cancelled";
    await adoption.save();

    await Tree.findByIdAndUpdate(adoption.tree, { status: "available" });

    res.json({ message: "Adoption cancelled" });
  } catch (error) {
    next(error);
  }
};
