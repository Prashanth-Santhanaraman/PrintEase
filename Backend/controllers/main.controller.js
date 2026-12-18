const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const { hasValidContactDetails } = require("../utils/contact-details");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const { google } = require("googleapis");

const generateOrderID = () => {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return randomNumber;
};

const auth = new google.auth.GoogleAuth({
  keyFile: "credentials.json", // path to your service account key
  scopes: ["https://www.googleapis.com/auth/drive.file"],
});
const drive = google.drive({ version: "v3", auth });

const getUserInfo = async (req, res) => {
  console.log(req.user);
  const userInfo = await userModel.findOne({ _id: req.user.userId });
  userInfo.password = undefined;
  console.log(userInfo);

  res.status(200).json({ userInfo });
};

const updateContactDetails = async (req, res) => {
  const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
  const phone = typeof req.body.phone === "string" ? req.body.phone.trim() : "";

  if (!hasValidContactDetails(email, phone)) {
    return res.status(400).json({
      message: "Enter a valid email address and phone number.",
    });
  }

  try {
    const existingUser = await userModel.findOne({
      _id: { $ne: req.user.userId },
      $expr: { $eq: [{ $toLower: "$email" }, email.toLowerCase()] },
    });
    if (existingUser) {
      return res.status(409).json({ message: "That email is already in use." });
    }

    const userInfo = await userModel.findByIdAndUpdate(
      req.user.userId,
      { $set: { email, phone } },
      { new: true, runValidators: true, select: "name email phone wallet" }
    );
    if (!userInfo) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      message: "Contact details updated successfully.",
      userInfo,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "That email is already in use." });
    }
    console.error("Update contact details error:", error);
    return res.status(500).json({ message: "Failed to update contact details." });
  }
};

const uploadDocumentDrive = async (req, res) => {
  const file = req.file;
  const { title, description, copies, paperColor, paperSize, printSides } =
    req.body;

  if (!file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  if (!copies || !paperColor || !paperSize || !printSides) {
    return res.status(400).json({ error: "Fill all details" });
  }

  try {
    const fileMetadata = {
      name: file.originalname,
      description: "",
      parents: ["1a1axS3UGbONjmvn0w9HRc_N9ZfkoXfyd"], // optional: upload to specific folder
    };

    const media = {
      mimeType: file.mimetype,
      body: fs.createReadStream(file.path),
    };

    const response = await drive.files.create({
      requestBody: fileMetadata,
      media,
      fields: "id, name, webViewLink, webContentLink",
    });

    // Clean up local file
    fs.unlinkSync(file.path);

    const userInfo = await userModel.findOne({ _id: req.user.userId });
    const orderId = generateOrderID();

    userInfo.documents = [
      ...userInfo.documents,
      {
        title,
        description,
        copies,
        paperColor,
        paperSize,
        printSides,
        documentGdriveId: response.data.id,
        orderId: orderId,
      },
    ];

    await userInfo.save();

    res.json({
      message: "File uploaded successfully to Google Drive",
      file: response.data,
      udata: userInfo,
    });
  } catch (error) {
    console.error("Google Drive Upload Error:", error);
    res.status(500).json({ error: "Drive upload failed" });
  }
};

const getPDFPages = async (req, res) => {
  const file = req.file;

  if (!file) {
    res.status(400).json({ message: "No file uploaded" });
  }

  try {
    const buffer = fs.readFileSync(file.path); // Read file from temp storage
    const data = await pdfParse(buffer);

    const result = {
      fileName: file.originalname,
      numPages: data.numpages,
      title: data.info?.Title || "Unknown",
      author: data.info?.Author || "Unknown",
      creationDate: data.info?.CreationDate || "Unknown",
    };

    // Optionally delete the temp file
    fs.unlinkSync(file.path);

    res.status(200).json(result);
  } catch (error) {
    console.error("Error parsing PDF:", err);
    res.status(500).json({ error: "Failed to parse PDF file" });
  }
};

const getWalletAmount = async (req, res) => {
  const { amount } = req.body;
  const userInfo = await userModel.findOne({ _id: req.user.userId });
  if (userInfo.wallet > amount) {
    return res.status(200).json({ isAmountAvaliable: true });
  }
  return res.status(200).json({ isAmountAvaliable: false });
};

const deductWalletAmount = async (req, res) => {
  const { amount } = req.body;
  const userInfo = await userModel.findOne({ _id: req.user.userId });
  if (userInfo.wallet < amount) {
    return res.status(400).json({ message: "No sufficient amount available" });
  }

  userInfo.wallet = userInfo.wallet - Number(amount);

  await userInfo.save();

  return res.status(200).json({ message: "Successfully deducted" });
};
const getUserDocumentDetails = async (req, res) => {
  const userInfo = await userModel.findOne({ _id: req.user.userId });
  console.log(userInfo);
  res.status(200).json({ documents: userInfo.documents });
};

const getAllFiles = async (req, res) => {
  try {
    const drive = google.drive({ version: "v3", auth });

    const folderId = "1a1axS3UGbONjmvn0w9HRc_N9ZfkoXfyd";
    const response = await drive.files.list({
      q: `'${folderId}' in parents`,
      fields: "files(id, name, mimeType,webViewLink, webContentLink)",
    });

    res.status(200).json(response.data.files);
  } catch (error) {
    console.error("Error fetching files:", error);
    res.status(500).json({ error: "Failed to fetch files." });
  }
};
module.exports = {
  getUserInfo,
  updateContactDetails,
  uploadDocumentDrive,
  getPDFPages,
  getWalletAmount,
  deductWalletAmount,
  getUserDocumentDetails,
  getAllFiles,
};
