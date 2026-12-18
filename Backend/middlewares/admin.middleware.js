const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken")

const adminAccess = async (req, res, next) => {
  const token = req.headers.authorization;
  console.log(token);
  if (!token) {
    return res
      .status(401)
      .json({ message: "Authentication token is missing!" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRETKEY); // Verify the token
    req.user = decoded;
    const userDetail = await userModel.findOne({ _id: req.user.userId });
    if (!userDetail || userDetail.role !== "Admin") {
      return res.status(403).json({ message: "You are not authorized to use this!" });
    }

    return next();
  } catch (error) {

    return res
      .status(403)
      .json({ message: "Invalid or expired token!", error });
  }
};

module.exports = adminAccess;
