import express from "express";
import { protect } from "../middleware/auth.js";
import { createPayment, updatePaymentStatus } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create", protect, createPayment);
router.put("/update", protect, updatePaymentStatus);

export default router;
