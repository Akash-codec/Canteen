const Snack = require("../models/Snacks");

/**
 * @desc    Get all snacks
 * @route   GET /api/snacks
 * @access  Public
 */
const getAllSnacks = async (req, res) => {
  try {
    const snacks = await Snack.find().sort({ createdAt: -1 });
    res.status(200).json(snacks);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch snacks",
      error: error.message,
    });
  }
};

/**
 * @desc    Add a new snack with image
 * @route   POST /api/snacks
 * @access  Public / Admin
 */
const addSnack = async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Name and price are required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Snack image is required",
      });
    }
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    const snack = await Snack.create({
      name,
      price,
      image: imageUrl,
    });

    res.status(201).json(snack);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add snack",
      error: error.message,
    });
  }
};

module.exports = {
  getAllSnacks,
  addSnack,
};
