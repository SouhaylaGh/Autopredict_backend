import express from "express";

const router = express.Router();

// Exemple de route de test
router.post("/", (req, res) => {
  res.json({ message: "Route /api/llm OK ✅" });
});

export default router;
