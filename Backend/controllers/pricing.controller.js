const PrintPricing = require("../models/printPricing.model");
const userModel = require("../models/user.model");

const DEFAULT_PRICING = {
  blackAndWhite: 2,
  color: 5,
};

const getCurrentPricing = async () => {
  const savedPricing = await PrintPricing.findById("default");
  return savedPricing
    ? {
        blackAndWhite: savedPricing.blackAndWhite,
        color: savedPricing.color,
      }
    : DEFAULT_PRICING;
};

const getPricing = async (req, res) => {
  try {
    const pricing = await getCurrentPricing();
    return res.status(200).json({ pricing });
  } catch (error) {
    console.error("Fetch print pricing error:", error);
    return res.status(500).json({ message: "Failed to fetch print pricing" });
  }
};

const updatePricing = async (req, res) => {
  const { blackAndWhite, color } = req.body;
  const prices = [blackAndWhite, color];
  const validPrices = prices.every(
    (price) =>
      typeof price === "number" &&
      Number.isFinite(price) &&
      price >= 0 &&
      Math.abs(price * 100 - Math.round(price * 100)) < 1e-8
  );

  if (!validPrices) {
    return res.status(400).json({
      message: "Prices must be non-negative amounts with at most two decimals",
    });
  }

  try {
    const pricing = await PrintPricing.findByIdAndUpdate(
      "default",
      { blackAndWhite, color },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    return res.status(200).json({
      message: "Print pricing updated",
      pricing: {
        blackAndWhite: pricing.blackAndWhite,
        color: pricing.color,
      },
    });
  } catch (error) {
    console.error("Update print pricing error:", error);
    return res.status(500).json({ message: "Failed to update print pricing" });
  }
};

const calculateAmount = (pricing, pageCount, copies, paperColor) => {
  if (
    !Number.isSafeInteger(pageCount) ||
    pageCount < 1 ||
    !Number.isSafeInteger(copies) ||
    copies < 1 ||
    !["Black and White", "Color"].includes(paperColor)
  ) {
    return null;
  }

  const pricePerPage = paperColor === "Black and White"
    ? pricing.blackAndWhite
    : pricing.color;
  const amountInPaise = Math.round(pricePerPage * 100) * pageCount * copies;

  if (!Number.isSafeInteger(amountInPaise)) {
    return null;
  }

  return amountInPaise / 100;
};

const deductWalletAmount = async (req, res) => {
  const { pageCount, copies, paperColor } = req.body;

  try {
    const pricing = await getCurrentPricing();
    const amount = calculateAmount(
      pricing,
      Number(pageCount),
      Number(copies),
      paperColor
    );

    if (amount === null) {
      return res.status(400).json({ message: "Invalid print order details" });
    }

    const userInfo = await userModel.findOneAndUpdate(
      { _id: req.user.userId, wallet: { $gte: amount } },
      { $inc: { wallet: -amount } },
      { new: true }
    );

    if (!userInfo) {
      return res.status(400).json({ message: "No sufficient amount available" });
    }

    return res.status(200).json({
      message: "Successfully deducted",
      amount,
      wallet: userInfo.wallet,
    });
  } catch (error) {
    console.error("Deduct print payment error:", error);
    return res.status(500).json({ message: "Failed to deduct wallet amount" });
  }
};

module.exports = { getPricing, updatePricing, deductWalletAmount };
