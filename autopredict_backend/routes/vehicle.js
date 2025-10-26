import express from "express";
import axios from "axios";
import Vehicle from "../models/Vehicle.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { marque, modele, annee, kilometrage, projection } = req.body;

    console.log("📩 Données reçues du frontend :", req.body);

    // Enregistrer dans MongoDB
    const vehicle = new Vehicle({
      marque,
      modele,
      annee,
      kilometrage,
      projection,
    });
    await vehicle.save();

    // Flask
    const response = await axios.post(process.env.FLASK_API_URL, {
      marque,
      modele,
      annee,
      kilometrage,
      projection,
    });

    // réponse Flask
    console.log("🤖 Réponse reçue depuis Flask :", response.data);

    const predictedPrice = response.data.prix_estime;

    vehicle.predictedPrice = predictedPrice;
    await vehicle.save();

    const result = {
      _id: vehicle._id,
      marque: vehicle.marque,
      modele: vehicle.modele,
      annee: vehicle.annee,
      kilometrage: vehicle.kilometrage,
      projection: vehicle.projection,
      predictedPrice: predictedPrice,
    };

    console.log("🚀 Données envoyées au frontend :", result);

    res.json(result);

  } catch (error) {
    console.error("❌ Erreur backend :", error.message);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
