// Populates the database with a starter list of saplings people can buy.
// Run with: npm run seed:saplings
import dns from "dns";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Sapling from "../models/Sapling.js";

dotenv.config();
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const saplings = [
  {
    name: "Neem sapling",
    species: "Medicinal",
    description: "A hardy 1-foot neem sapling, easy to grow in a pot or straight into the ground.",
    image: "https://cdn.shopify.com/s/files/1/0047/9730/0847/products/nurserylive-neem-tree-azadirachta-indica-plant-1_525x700.jpg?v=1634224775",
    price: 80,
    stockAvailable: 40,
  },
  {
    name: "Hibiscus sapling",
    species: "Flowering",
    description: "A young hibiscus that flowers within its first year - great for balconies.",
    image: "https://i.pinimg.com/736x/16/42/13/164213e294b49329abf51d46a040d65c--hibiscus-tree-sweet-girls.jpg",
    price: 120,
    stockAvailable: 35,
  },
  {
    name: "Mango sapling",
    species: "Fruit",
    description: "A grafted mango sapling that starts fruiting years earlier than a seed-grown tree.",
    image: "https://www.garden.eco/wp-content/uploads/2018/07/mango-seedling-1020x680.jpg",
    price: 250,
    stockAvailable: 20,
  },
  {
    name: "Gulmohar sapling",
    species: "Flowering",
    description: "A fast-growing gulmohar sapling that will flower flame-orange within a few years.",
    image: "https://1.bp.blogspot.com/_IK8_IuZnR6U/S7EC5AjF3_I/AAAAAAAAFJs/dPR4vEucnT0/s1600/gulmohar+red.jpg",
    price: 150,
    stockAvailable: 25,
  },
  {
    name: "Curry leaf sapling",
    species: "Kitchen garden",
    description: "A compact curry leaf plant, perfect for a kitchen windowsill or small pot.",
    image: "https://civileats.com/wp-content/uploads/2024/05/240508-curry-leaf-trees-farming-diaspora-food-nutrition-cooking-10-KulaNursery-3_CREDIT-Melati-Citrawireja.jpg",
    price: 60,
    stockAvailable: 50,
  },
];

const importData = async () => {
  try {
    await connectDB();
    await Sapling.deleteMany();
    await Sapling.insertMany(saplings);
    console.log("Sapling catalog seeded successfully");
    process.exit();
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

importData();
