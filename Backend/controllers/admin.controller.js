const mongoose = require("mongoose");
const userModel = require("../models/user.model");

const allDocumentsDetails = async (req, res) => {
  const userInfo = await userModel.findOne({ _id: req.user.userId });
  if (userInfo.role !== "Admin") {
    return res
      .status(400)
      .json({ message: "You are not authorized to use this !" });
  } else {
    const users = await userModel.find({}, "documents"); // get only documents field
    const allDocuments = users.flatMap((user) => user.documents);
    console.log(allDocuments); // This is an array of all xeroxFormModel documents

    return res.status(200).json({ allDocuments });
  }
};

const markComplete = async (req, res) => {
  const { id } = req.body;

  try {
    const result = await userModel.updateMany(
      { "documents.documentGdriveId": id },
      { $set: { "documents.$.isPrintCompleted": true } }
    );
    // if (result.modifiedCount === 0) {
    //   return res.status(404).json({ message: "Document not found" });
    // }
    return res.status(200).json({ message: "Successfully changed!" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
  //   const userDetail = await userModel.findOne({ documentGdriveId: id });
  //   if(!userDetail) return res.status(404).json({message:"id not matched"})
  //   userDetail.isPrintCompleted = true;
  //   await userDetail.save();
//   return res.status(200).json({ message: "Successfully changed !" });
};

module.exports = {
  allDocumentsDetails,
  markComplete,
};
