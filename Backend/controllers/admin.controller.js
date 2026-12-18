const mongoose = require("mongoose");
const userModel = require("../models/user.model");

const allDocumentsDetails = async (req, res) => {
  const userInfo = await userModel.findOne({ _id: req.user.userId });
  if (userInfo.role !== "Admin") {
    return res
      .status(400)
      .json({ message: "You are not authorized to use this !" });
  } else {
    const users = await userModel.find({}, "name email phone documents");
    const allDocuments = users.flatMap((user) =>
      user.documents.map((document) => ({
        ...document.toObject(),
        userName: user.name,
        userEmail: user.email,
        userPhone: user.phone,
      }))
    );

    return res.status(200).json({ allDocuments });
  }
};

const getWalletUsers = async (req, res) => {
  try {
    const users = await userModel
      .find({ role: { $ne: "Admin" } }, "name email phone wallet")
      .sort({ name: 1 });
    return res.status(200).json({ users });
  } catch (error) {
    console.error("Fetch wallet users error:", error);
    return res.status(500).json({ message: "Failed to fetch users" });
  }
};

const rechargeWallet = async (req, res) => {
  const { userId, amount } = req.body;

  if (
    typeof userId !== "string" ||
    !mongoose.Types.ObjectId.isValid(userId) ||
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !Number.isSafeInteger(Math.round(amount * 100)) ||
    Math.abs(amount * 100 - Math.round(amount * 100)) >= 1e-8
  ) {
    return res.status(400).json({
      message: "Select a user and enter an amount with at most two decimals",
    });
  }

  try {
    const user = await userModel.findOneAndUpdate(
      { _id: userId, role: { $ne: "Admin" } },
      { $inc: { wallet: amount } },
      { new: true, runValidators: true, select: "name email wallet" }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Cash received and wallet recharged",
      user,
    });
  } catch (error) {
    console.error("Cash wallet recharge error:", error);
    return res.status(500).json({ message: "Failed to recharge wallet" });
  }
};

const markComplete = async (req, res) => {
  const { id } = req.body;

try {
  const result = await userModel.updateMany(
    { "documents.documentGdriveId": id },
    { $set: { "documents.$[elem].isPrintCompleted": true } },
    { arrayFilters: [{ "elem.documentGdriveId": id }] }
  );
  console.log(result);

  if (!result.modifiedCount) {
    return res.status(404).json({ message: "Document not found or already completed" });
  }

  res.status(200).json({ message: "Successfully changed!" });
} catch (error) {
  res.status(500).json({ message: "Server error", error: error.message });
}
  //   const userDetail = await userModel.findOne({ documentGdriveId: id });
  //   if(!userDetail) return res.status(404).json({message:"id not matched"})
  //   userDetail.isPrintCompleted = true;
  //   await userDetail.save();
//   return res.status(200).json({ message: "Successfully changed !" });
};

const markDelivered = async (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ message: "Document ID is required" });
  }

  try {
    const result = await userModel.updateMany(
      { "documents.documentGdriveId": id },
      { $set: { "documents.$[elem].isDelivered": true } },
      {
        arrayFilters: [
          {
            "elem.documentGdriveId": id,
            "elem.isPrintCompleted": true,
            "elem.isDelivered": { $ne: true },
          },
        ],
      }
    );

    if (!result.modifiedCount) {
      return res.status(409).json({
        message: "Only printed orders that have not been delivered can be updated",
      });
    }

    return res.status(200).json({ message: "Order marked as delivered" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  allDocumentsDetails,
  getWalletUsers,
  rechargeWallet,
  markComplete,
  markDelivered,
};
