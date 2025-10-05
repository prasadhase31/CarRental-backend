import Payment from "../models/Payment.js";
import Booking from "../models/Booking.js";

// Initiate Payment
export const createPayment = async (req, res) => {
  try {
    const { bookingId, amount, paymentMethod } = req.body;
    const userId = req.user._id;

    const payment = await Payment.create({
      bookingId,
      userId,
      amount,
      paymentMethod,
      paymentStatus: "pending",
    });

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Payment Status
export const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentId, status, transactionId } = req.body;

    const payment = await Payment.findByIdAndUpdate(
      paymentId,
      { paymentStatus: status, transactionId },
      { new: true }
    );

    if (status === "completed") {
      await Booking.findByIdAndUpdate(payment.bookingId, { paymentDone: true });
    }

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
