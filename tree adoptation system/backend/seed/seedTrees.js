// Populates the database with a starter catalog of trees.
// Run with: npm run seed  (make sure MONGO_URI in .env is set first)
import dns from "dns";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Tree from "../models/Tree.js";

dotenv.config();

// See server.js for why this line is here - fixes "querySrv ECONNREFUSED"
// on networks that block DNS SRV lookups.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const trees = [
  {
    name: "Neem",
    scientificName: "Azadirachta indica",
    species: "Medicinal",
    location: "Sanjay Gandhi National Park, Mumbai",
    age: 4,
    height: 3.2,
    co2AbsorbedPerYear: 22,
    description:
      "A hardy, fast-growing tree known across India for its medicinal bark and leaves, and for the deep shade of its canopy.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Neem_Tree_in_Rajasthan%2C_India.jpg/960px-Neem_Tree_in_Rajasthan%2C_India.jpg",
    adoptionFee: 450,
    status: "available",
  },
  {
    name: "Banyan",
    scientificName: "Ficus benghalensis",
    species: "Shade",
    location: "Aarey Colony, Mumbai",
    age: 12,
    height: 8.5,
    co2AbsorbedPerYear: 45,
    description:
      "India's national tree, famous for its sprawling aerial roots and the wide circle of shade it offers entire neighbourhoods.",
    image: "https://wallpapercave.com/wp/wp7601873.jpg",
    adoptionFee: 900,
    status: "available",
  },
  {
    name: "Gulmohar",
    scientificName: "Delonix regia",
    species: "Flowering",
    location: "Powai Lake, Mumbai",
    age: 6,
    height: 5.1,
    co2AbsorbedPerYear: 28,
    description:
      "Bursts into brilliant flame-orange blossoms every summer, making it one of the most recognisable flowering trees in the city.",
    image: "https://i5.walmartimages.com/seo/20-Seeds-Delonix-regia-Royal-Poinciana-Flamboyant-Flame-Tree-Gulmohar_969d4401-c265-44bb-9503-75703c43f1e5.175a099aa5fdb6ce6dc14f831a83f71a.jpeg",
    adoptionFee: 600,
    status: "available",
  },
  {
    name: "Mango",
    scientificName: "Mangifera indica",
    species: "Fruit",
    location: "Yeoor Hills, Thane",
    age: 8,
    height: 6.0,
    co2AbsorbedPerYear: 30,
    description:
      "A beloved fruit tree that takes years to mature but rewards a whole neighbourhood with mangoes every season it grows.",
    image: "https://png.pngtree.com/background/20230519/original/pngtree-mango-tree-with-mangoes-growing-on-a-dirt-field-picture-image_2665610.jpg",
    adoptionFee: 700,
    status: "available",
  },
  {
    name: "Teak",
    scientificName: "Tectona grandis",
    species: "Timber",
    location: "Tungareshwar Forest, Vasai",
    age: 15,
    height: 11.4,
    co2AbsorbedPerYear: 38,
    description:
      "A slow-growing hardwood tree whose broad leaves and straight trunk make it a cornerstone species of Maharashtra's forests.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    adoptionFee: 850,
    status: "adopted",
  },
  {
    name: "Peepal",
    scientificName: "Ficus religiosa",
    species: "Shade",
    location: "Sanjay Gandhi National Park, Mumbai",
    age: 20,
    height: 14.0,
    co2AbsorbedPerYear: 50,
    description:
      "One of the longest-living trees in the region, releasing oxygen even at night and held sacred across several traditions.",
    image: "https://img.freepik.com/premium-photo/banyan-bodhi-tree-big-ficus-religiosa-isolated-white-transparent-background_771335-65242.jpg",
    adoptionFee: 950,
    status: "available",
  },
];

const importData = async () => {
  try {
    await connectDB();
    await Tree.deleteMany();
    await Tree.insertMany(trees);
    console.log("Tree catalog seeded successfully");
    process.exit();
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

importData();
