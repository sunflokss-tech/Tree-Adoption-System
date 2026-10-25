import mongoose from "mongoose";

const treeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true }, // common name, e.g. "Neem"
    scientificName: { type: String, trim: true },
    species: { type: String, required: true, trim: true }, // category e.g. "Flowering", "Fruit", "Timber"
    location: { type: String, required: true, trim: true }, // e.g. "Aarey Colony, Mumbai"
    age: { type: Number, default: 0 }, // age in years
    height: { type: Number, default: 0 }, // height in meters
    co2AbsorbedPerYear: { type: Number, default: 21 }, // kg of CO2 per year, used for impact stats
    description: { type: String, trim: true },
    image: { type: String, default: "" }, // URL to a photo of the tree
    adoptionFee: { type: Number, required: true, default: 500 }, // fee per year, in INR
    status: {
      type: String,
      enum: ["available", "adopted", "reserved"],
      default: "available",
    },
    plantedOn: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Tree", treeSchema);
