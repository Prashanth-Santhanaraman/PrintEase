const userModel = require("../models/user.model");
const { hasValidContactDetails } = require("../utils/contact-details");

const requireContactDetails = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.user.userId).select("email phone");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (!hasValidContactDetails(user.email, user.phone)) {
      return res.status(409).json({
        message:
          "Add a valid email address and phone number to your account before creating a print request.",
      });
    }

    return next();
  } catch (error) {
    console.error("Verify print contact details error:", error);
    return res.status(500).json({ message: "Could not verify contact details." });
  }
};

module.exports = requireContactDetails;
