const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  getUserInfo,
  uploadDocumentDrive,
  getPDFPages,
  getWalletAmount,
  deductWalletAmount,
  getUserDocumentDetails,
  getAllFiles,
} = require("../controllers/main.controller");

const upload = multer({ dest: "uploads/" });

router.get("/getUserInfo", getUserInfo);
router.post(
  "/addNewDocumentDetails",
  upload.single("file"),
  uploadDocumentDrive
);
router.post("/getPDFPages", upload.single("file"), getPDFPages);
router.get("/getWalletStatus", getWalletAmount);
router.post("/deductAmountFromWallet", deductWalletAmount);
router.get("/getUserDocuments", getUserDocumentDetails);
router.get("/getAllPdfs", getAllFiles);
module.exports = router;
