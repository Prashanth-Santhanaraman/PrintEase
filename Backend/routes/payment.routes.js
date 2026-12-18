import express from "express";
import {
  createOrder,
  verifyPayment,
  getUserPayments,
  getAllPayments,
} from "../controllers/payment.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

router.post("/create-order", authMiddleware, createOrder);
router.post("/verify", authMiddleware, verifyPayment);
router.get("/history", authMiddleware, getUserPayments);
router.get("/all", authMiddleware, adminMiddleware, getAllPayments);

export default router;
