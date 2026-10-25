import "./config/env.js"; // must be the very first import - loads .env before anything else reads it
import dns from "dns";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

// Some networks (college WiFi, certain routers) block the DNS SRV lookups
// that "mongodb+srv://" connection strings rely on. Forcing Node to use
// Google's public DNS resolver fixes the "querySrv ECONNREFUSED" error
// without needing to change Windows network settings.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import authRoutes from "./routes/authRoutes.js";
import treeRoutes from "./routes/treeRoutes.js";
import adoptionRoutes from "./routes/adoptionRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import saplingRoutes from "./routes/saplingRoutes.js";

connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ message: "Tree Adoption Management System API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/trees", treeRoutes);
app.use("/api/adoptions", adoptionRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/saplings", saplingRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
