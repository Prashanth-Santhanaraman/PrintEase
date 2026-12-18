const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  getUserInfo,
  updateContactDetails,
  uploadDocumentDrive,
  getPDFPages,
  getWalletAmount,
  getUserDocumentDetails,
  getAllFiles,
} = require("../controllers/main.controller");
const { getPricing, deductWalletAmount } = require("../controllers/pricing.controller");
const requireContactDetails = require("../middlewares/require-contact-details.middleware");

const upload = multer({ dest: "uploads/" });

router.get("/getUserInfo", getUserInfo);
router.put("/contactDetails", updateContactDetails);
router.post(
  "/addNewDocumentDetails",
  requireContactDetails,
  upload.single("file"),
  uploadDocumentDrive
);
router.post("/getPDFPages", upload.single("file"), getPDFPages);
router.get("/pricing", getPricing);
router.get("/getWalletStatus", getWalletAmount);
router.post(
  "/deductAmountFromWallet",
  requireContactDetails,
  deductWalletAmount
);
router.get("/getUserDocuments", getUserDocumentDetails);
router.get("/getAllPdfs", getAllFiles);
module.exports = router;
