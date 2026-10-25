import mongoose from "mongoose";

// A sapling is a small, potted young tree someone can buy to plant
// themselves - separate from adopting a grown, named tree in the catalog.
const saplingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true }, // e.g. "Neem sapling"
    species: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    image: { type: String, default: "" },
    price: { type: Number, required: true }, // price per sapling, in INR
    stockAvailable: { type: Number, required: true, default: 50 },
  },
  { timestamps: true }
);

export default mongoose.model("Sapling", saplingSchema);
