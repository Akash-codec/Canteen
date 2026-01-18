const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true,
      unique: true,
      index: true, // fast lookup
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    referralCode: {
      type: String,
      required: true,
      unique: true,
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
