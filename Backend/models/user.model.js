const mongoose = require("mongoose");
const xeroxFormModel = require("../models/xerox.model");
const userSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
  },
  password: {
    type: String,
    required: true,
  },
  verificationCode: {
    type: Number,
  },
  isAccountVerified: {
    type: Boolean,
    default: false,
  },
  wallet: {
    type: Number,
    default: 0,
  },
  role: {
    type: String,
    default: "User",
  },
  documents: [xeroxFormModel],
});
module.exports = mongoose.model("userData", userSchema);
