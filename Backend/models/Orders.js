const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    studentId: {
      type: String,
      required: true,
    },

    snack: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Snack",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);
