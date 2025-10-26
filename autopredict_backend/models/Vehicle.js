import mongoose from "mongoose";

const VehicleSchema = new mongoose.Schema({
  marque: { type: String, required: true },
  modele: { type: String, required: true },
  annee: { type: Number, required: true },
  kilometrage: { type: Number, required: true },
  projection: { type: Number, required: true },
}, { timestamps: true });

const Vehicle = mongoose.model("Vehicle", VehicleSchema);
export default Vehicle;
