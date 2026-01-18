const Order = require("../models/Orders");
const Student = require("../models/Students");
const Snack = require("../models/Snacks");

/**
 * @desc    Get all orders
 * @route   GET /api/orders
 * @access  Public
 */
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("student", "name referralCode")
      .populate("snack", "name price image")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

/**
 * @desc    Add new order
 * @route   POST /api/orders
 * @access  Public
 */
const addOrder = async (req, res) => {
  try {
    const { studentId, items, referralCode } = req.body;

    if (!studentId || !items || !items.length) {
      return res.status(400).json({
        message: "studentId and items (with snackId and quantity) are required",
      });
    }

    // Since we support single order creation in UI, we process the first item.
    // Ideally we would loop through items for bulk orders.
    const { snack: snackId, quantity } = items[0];

    if (quantity < 1 || quantity > 5) {
      return res.status(400).json({
        message: "Quantity must be between 1 and 5",
      });
    }

    const student = await Student.findOne({ studentId }); // Assuming studentId refers to the string ID, not _id
    // If studentId passed from frontend is _id, use findById. 
    // In OrderModal, user types ID. In Snacks.jsx, we pass that.
    // Schema says "studentId" (String, unique). Query by that?
    // Wait, Order model expects `student` as ObjectId reference.
    // If user enters string ID (e.g. "S101"), we need to find the student DOC first.
    
    // Let's assume user enters the 'studentId' string field (e.g. roll number).
    // We need to resolve it to _id for the Order.student ref.
    
    const studentDoc = await Student.findOne({ studentId: studentId });
    if (!studentDoc) {
       // Fallback: maybe they passed the _id?
       // But OrderModal input is text manually entered. Unlikely to be _id.
       return res.status(404).json({ message: "Student ID not found" });
    }

    const snack = await Snack.findById(snackId);
    if (!snack) {
      return res.status(404).json({
        message: "Snack not found",
      });
    }

    let discountMultiplier = 1;
    if (referralCode) {
       const referrer = await Student.findOne({ referralCode });
       if (!referrer) {
         return res.status(400).json({ message: "Invalid Referral Code" });
       }
       discountMultiplier = 0.95;
    }

    const amount = snack.price * quantity * discountMultiplier;

    const order = await Order.create({
      student: studentDoc._id,
      studentId: studentDoc.studentId,
      snack: snackId,
      quantity,
      amount,
    });

    // update student's total spent
    studentDoc.totalSpent += amount;
    await studentDoc.save();

    // Populate for consistent frontend return
    await order.populate("student", "name referralCode");
    await order.populate("snack", "name price image");

    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to create order",
      error: error.message,
    });
  }
};

module.exports = {
  getAllOrders,
  addOrder,
};
