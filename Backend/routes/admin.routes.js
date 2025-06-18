const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  allDocumentsDetails,
  markComplete,
} = require("../controllers/admin.controller");

router.get("/getAllDocumentDetails", allDocumentsDetails);
router.put("/markAsComplete", markComplete);

module.exports = router;
