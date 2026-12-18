import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    orderId: { type: String, required: true }, // Razorpay order ID
    paymentId: { type: String, default: null }, // Razorpay payment ID (after success)
    signature: { type: String, default: null },
    amount: { type: Number, required: true }, // in paise (₹1 = 100 paise)
    currency: { type: String, default: "INR" },
    status: {
      type: String,
      enum: ["created", "paid", "failed"],
      default: "created",
    },
    printJobRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Xerox",
      default: null,
    },
    receipt: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model("Payment", paymentSchema);
