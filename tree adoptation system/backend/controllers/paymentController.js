import crypto from "crypto";
import getRazorpay from "../config/razorpay.js";
import Tree from "../models/Tree.js";
import Adoption from "../models/Adoption.js";
import Sapling from "../models/Sapling.js";
import SaplingOrder from "../models/SaplingOrder.js";

// Verifies a Razorpay signature the same way for both checkout flows below.
const isSignatureValid = (orderId, paymentId, signature) => {
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return expected === signature;
};

// Looks up each requested sapling, checks stock, and returns both the
// validated line items and their combined price.
const resolveSaplingItems = async (items = []) => {
  if (!Array.isArray(items) || items.length === 0) {
    return { resolved: [], amount: 0 };
  }

  let amount = 0;
  const resolved = [];

  for (const { saplingId, quantity } of items) {
    if (!saplingId || !quantity || quantity < 1) continue;

    const sapling = await Sapling.findById(saplingId);
    if (!sapling) throw new Error("One of the selected saplings could not be found");
    if (sapling.stockAvailable < quantity) {
      throw new Error(`Only ${sapling.stockAvailable} of ${sapling.name} left in stock`);
    }

    resolved.push({
      sapling: sapling._id,
      name: sapling.name,
      price: sapling.price,
      quantity,
    });
    amount += sapling.price * quantity;
  }

  return { resolved, amount };
};

/* =========================================================
   TREE ADOPTION CHECKOUT
   ========================================================= */

// @route  POST /api/payments/create-order
// @desc   Step 1 - creates a Razorpay order for the tree adoption amount.
export const createOrder = async (req, res, next) => {
  try {
    const { treeId, durationYears } = req.body;

    if (!treeId || !durationYears) {
      return res.status(400).json({ message: "treeId and durationYears are required" });
    }

    const tree = await Tree.findById(treeId);
    if (!tree) return res.status(404).json({ message: "Tree not found" });
    if (tree.status !== "available") {
      return res.status(400).json({ message: "This tree is no longer available for adoption" });
    }

    const amountInRupees = tree.adoptionFee * Number(durationYears);

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: amountInRupees * 100, // Razorpay expects the amount in paise
      currency: "INR",
      receipt: `adopt_${treeId}_${Date.now()}`,
      notes: { treeId, userId: req.user._id.toString(), durationYears },
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/payments/verify-and-adopt
// @desc   Step 2 - verifies the payment signature, then creates the adoption.
export const verifyAndAdopt = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      treeId,
      durationYears,
      certificateName,
      message,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Missing payment details" });
    }
    if (!treeId || !durationYears || !certificateName) {
      return res.status(400).json({ message: "treeId, durationYears and certificateName are required" });
    }

    if (!isSignatureValid(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
      return res.status(400).json({ message: "Payment verification failed. Please try again." });
    }

    const tree = await Tree.findById(treeId);
    if (!tree) return res.status(404).json({ message: "Tree not found" });
    if (tree.status !== "available") {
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
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
    });

    tree.status = "adopted";
    await tree.save();

    const populated = await adoption.populate("tree");
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   STANDALONE SAPLING CHECKOUT
   (no tree adoption required - buy saplings on their own)
   ========================================================= */

// @route  POST /api/payments/create-sapling-order
// @desc   Step 1 - creates a Razorpay order just for the chosen saplings.
export const createSaplingOrder = async (req, res, next) => {
  try {
    const { items } = req.body;
    const { amount } = await resolveSaplingItems(items);

    if (amount <= 0) {
      return res.status(400).json({ message: "Pick at least one sapling and quantity" });
    }

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `saplings_${req.user._id}_${Date.now()}`,
      notes: { userId: req.user._id.toString() },
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/payments/verify-sapling-order
// @desc   Step 2 - verifies the payment, then creates the sapling order and
//         reduces stock. Nothing here touches the Tree/Adoption collections.
export const verifySaplingOrder = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, items } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Missing payment details" });
    }

    if (!isSignatureValid(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
      return res.status(400).json({ message: "Payment verification failed. Please try again." });
    }

    const { resolved, amount } = await resolveSaplingItems(items);
    if (resolved.length === 0) {
      return res.status(400).json({ message: "No valid saplings in this order" });
    }

    const saplingOrder = await SaplingOrder.create({
      user: req.user._id,
      items: resolved,
      totalAmount: amount,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
    });

    for (const item of resolved) {
      await Sapling.findByIdAndUpdate(item.sapling, { $inc: { stockAvailable: -item.quantity } });
    }

    res.status(201).json(saplingOrder);
  } catch (error) {
    next(error);
  }
};
