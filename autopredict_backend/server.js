import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import vehicleRoutes from "./routes/vehicle.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connecter MongoDB
connectDB();

// Routes
app.use("/api/vehicle", vehicleRoutes);

// Lancer serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur Node en écoute sur le port ${PORT}`);
});
