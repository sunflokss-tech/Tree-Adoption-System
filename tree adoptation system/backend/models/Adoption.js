import mongoose from "mongoose";

const adoptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tree: { type: mongoose.Schema.Types.ObjectId, ref: "Tree", required: true },
    durationYears: { type: Number, required: true, min: 1, default: 1 },
    totalAmount: { type: Number, required: true },
    certificateName: { type: String, required: true }, // name printed on the adoption certificate
    message: { type: String, trim: true }, // optional dedication message, e.g. "In memory of..."
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["active", "expired", "cancelled"],
      default: "active",
    },
    // Razorpay references, saved after a verified payment - useful for
    // looking a transaction up again or issuing a refund later.
    paymentId: { type: String },
    orderId: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Adoption", adoptionSchema);
