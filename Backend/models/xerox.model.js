const mongoose = require("mongoose");
const xeroxForm = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  copies: {
    type: Number,
    required: true,
    default: 1,
  },
  paperColor: {
    type: String,
    required: true,
  },
  paperSize: {
    type: String,
    required: true,
  },
  printSides: {
    type: String,
    required: true,
  },
  documentGdriveId: {
    type: String,
    required: true,
  },
  isPrintCompleted: {
    type: Boolean,
    default: false,
  },
  isDelivered: {
    type: Boolean,
    default: false,
  },
  orderId: {
    type: Number,
  },
});

module.exports = xeroxForm;
