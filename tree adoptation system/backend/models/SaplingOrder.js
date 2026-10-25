import mongoose from "mongoose";

// One line item within a sapling order - snapshots the name and price at
// the time of purchase so later price changes don't rewrite old orders.
const saplingItemSchema = new mongoose.Schema(
  {
    sapling: { type: mongoose.Schema.Types.ObjectId, ref: "Sapling", required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const saplingOrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [saplingItemSchema], required: true },
    totalAmount: { type: Number, required: true },
    paymentId: { type: String },
    orderId: { type: String },
    status: {
      type: String,
      enum: ["placed", "cancelled"],
      default: "placed",
    },
  },
  { timestamps: true }
);

export default mongoose.model("SaplingOrder", saplingOrderSchema);
