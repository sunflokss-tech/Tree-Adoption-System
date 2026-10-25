import Sapling from "../models/Sapling.js";
import SaplingOrder from "../models/SaplingOrder.js";

// @route  GET /api/saplings
// @desc   List all saplings available to buy (used on the Adopt page's
//         "add a sapling" slot)
export const getSaplings = async (req, res, next) => {
  try {
    const saplings = await Sapling.find({ stockAvailable: { $gt: 0 } }).sort({ name: 1 });
    res.json(saplings);
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/saplings/mine
// @desc   The logged-in user's sapling orders
export const getMySaplingOrders = async (req, res, next) => {
  try {
    const orders = await SaplingOrder.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/saplings
// @desc   Add a new sapling listing (admin only)
export const createSapling = async (req, res, next) => {
  try {
    const sapling = await Sapling.create(req.body);
    res.status(201).json(sapling);
  } catch (error) {
    next(error);
  }
};

// @route  PUT /api/saplings/:id
// @desc   Update a sapling listing (admin only)
export const updateSapling = async (req, res, next) => {
  try {
    const sapling = await Sapling.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!sapling) return res.status(404).json({ message: "Sapling not found" });
    res.json(sapling);
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/saplings/:id
// @desc   Remove a sapling listing (admin only)
export const deleteSapling = async (req, res, next) => {
  try {
    const sapling = await Sapling.findByIdAndDelete(req.params.id);
    if (!sapling) return res.status(404).json({ message: "Sapling not found" });
    res.json({ message: "Sapling removed" });
  } catch (error) {
    next(error);
  }
};
