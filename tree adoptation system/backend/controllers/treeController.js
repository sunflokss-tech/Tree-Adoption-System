import Tree from "../models/Tree.js";

// @route  GET /api/trees
// @desc   List trees, with optional search / species / status filters
// Query params: search, species, status, page, limit
export const getTrees = async (req, res, next) => {
  try {
    const { search, species, status, page = 1, limit = 12 } = req.query;

    const filter = {};
    if (species && species !== "all") filter.species = species;
    if (status && status !== "all") filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { scientificName: { $regex: search, $options: "i" } },
      ];
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);

    const [trees, total] = await Promise.all([
      Tree.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Tree.countDocuments(filter),
    ]);

    res.json({
      trees,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
    });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/trees/species
// @desc   Distinct species list, used to build filter dropdowns on the frontend
export const getSpeciesList = async (req, res, next) => {
  try {
    const species = await Tree.distinct("species");
    res.json(species);
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/trees/:id
// @desc   Get a single tree's full details
export const getTreeById = async (req, res, next) => {
  try {
    const tree = await Tree.findById(req.params.id);
    if (!tree) return res.status(404).json({ message: "Tree not found" });
    res.json(tree);
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/trees
// @desc   Add a new tree to the catalog (admin only)
export const createTree = async (req, res, next) => {
  try {
    const tree = await Tree.create(req.body);
    res.status(201).json(tree);
  } catch (error) {
    next(error);
  }
};

// @route  PUT /api/trees/:id
// @desc   Update a tree's details (admin only)
export const updateTree = async (req, res, next) => {
  try {
    const tree = await Tree.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!tree) return res.status(404).json({ message: "Tree not found" });
    res.json(tree);
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/trees/:id
// @desc   Remove a tree from the catalog (admin only)
export const deleteTree = async (req, res, next) => {
  try {
    const tree = await Tree.findByIdAndDelete(req.params.id);
    if (!tree) return res.status(404).json({ message: "Tree not found" });
    res.json({ message: "Tree removed" });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/trees/stats/impact
// @desc   Aggregate impact numbers shown on the homepage
export const getImpactStats = async (req, res, next) => {
  try {
    const totalTrees = await Tree.countDocuments();
    const adoptedTrees = await Tree.countDocuments({ status: "adopted" });
    const co2Agg = await Tree.aggregate([
      { $group: { _id: null, totalCo2: { $sum: "$co2AbsorbedPerYear" } } },
    ]);

    res.json({
      totalTrees,
      adoptedTrees,
      availableTrees: totalTrees - adoptedTrees,
      totalCo2PerYear: co2Agg[0]?.totalCo2 || 0,
    });
  } catch (error) {
    next(error);
  }
};
