import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  licenseNumber: { type: String, required: true },
  experience: { type: Number, required: true },
  status: {
    type: String,
    enum: ["available", "on-trip", "inactive"],
    default: "available",
  },
  assignedCar: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Car",
    default: null,
  },
});

export default mongoose.model("Driver", driverSchema);
