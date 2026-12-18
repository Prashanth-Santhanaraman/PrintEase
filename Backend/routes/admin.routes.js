const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  allDocumentsDetails,
  markComplete,
  markDelivered,
} = require("../controllers/admin.controller");
const { getPricing, updatePricing } = require("../controllers/pricing.controller");

router.get("/getAllDocumentDetails", allDocumentsDetails);
router.put("/markAsComplete", markComplete);
router.put("/markAsDelivered", markDelivered);
router.get("/pricing", getPricing);
router.put("/pricing", updatePricing);

module.exports = router;
