import Razorpay from "razorpay";
import crypto from "crypto";
import Payment from "../models/payment.model.js";

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// POST /api/payment/create-order
export const createOrder = async (req, res) => {
  try {
    const { amount, printJobId } = req.body; // amount in paise
    const userId = req.user._id;

    const receipt = `rcpt_${userId}_${Date.now()}`;

    const razorpayOrder = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt,
    });

    const payment = await Payment.create({
      userId,
      orderId: razorpayOrder.id,
      amount,
      receipt,
      printJobRef: printJobId || null,
    });

    res.status(201).json({
      success: true,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      paymentDbId: payment._id,
    });
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ success: false, message: "Failed to create order" });
  }
};

// POST /api/payment/verify
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      await Payment.findOneAndUpdate(
        { orderId: razorpay_order_id },
        { status: "failed" },
      );
      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" });
    }

    const payment = await Payment.findOneAndUpdate(
      { orderId: razorpay_order_id },
      {
        status: "paid",
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
      },
      { new: true },
    );

    res.status(200).json({ success: true, payment });
  } catch (err) {
    console.error("Verify payment error:", err);
    res.status(500).json({ success: false, message: "Verification failed" });
  }
};

// GET /api/payment/history  (user's own)
export const getUserPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .populate("printJobRef")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, payments });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch history" });
  }
};

// GET /api/payment/all  (admin only)
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("userId", "name email")
      .populate("printJobRef")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, payments });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch all payments" });
  }
};
