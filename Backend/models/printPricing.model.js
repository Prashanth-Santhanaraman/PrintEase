const mongoose = require("mongoose");

const printPricingSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: "default",
    },
    blackAndWhite: {
      type: Number,
      default: 2,
      min: 0,
    },
    color: {
      type: Number,
      default: 5,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.PrintPricing ||
  mongoose.model("PrintPricing", printPricingSchema);
