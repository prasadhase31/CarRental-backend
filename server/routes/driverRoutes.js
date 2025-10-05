import express from "express";
import { protect } from "../middleware/auth.js";
import { addDriver, getAllDrivers, updateDriverStatus } from "../controllers/driverController.js";

const router = express.Router();

router.post("/add", protect, addDriver);
router.get("/", protect, getAllDrivers);
router.put("/status", protect, updateDriverStatus);

export default router;
