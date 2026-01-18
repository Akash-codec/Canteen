const mongoose = require("mongoose");

const snackSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    price: {
      type: Number,
      required: true,
      min: 1,
    },

    image: {
      type: String, // image path
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Snack", snackSchema);
