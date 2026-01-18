const Student = require("../models/Students");
const Order = require("../models/Orders");
const Snack = require("../models/Snacks");

/**
 * @desc    Get all students
 * @route   GET /api/students
 * @access  Public
 */
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch students",
      error: error.message,
    });
  }
};

/**
 * @desc    Get student by ID
 * @route   GET /api/students/:id
 * @access  Public
 */
const getStudentById = async (req, res) => {
  try {
    const studentId = req.params.id;

    // Find the student
    const student = await Student.findOne({ studentId });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Get all orders for this student and populate snack details
    const orders = await Order.find({ studentId }).populate('snack').sort({ createdAt: -1 });

    const orderDetails = orders.map((order) => ({
      snackName: order.snack ? order.snack.name : "Unknown",
      quantity: order.quantity,
      payableAmount: order.amount,
      date: order.createdAt // Adding date might be useful too
    }));

    res.status(200).json({
      student: {
        name: student.name,
        studentId: student.studentId,
        referralCode: student.referralCode,
      },
      orders: orderDetails,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch student",
      error: error.message,
    });
  }
};

/**
 * @desc    Add new student
 * @route   POST /api/students
 * @access  Public
 */
const addStudent = async (req, res) => {
  try {
    const { name, studentId, referralCode: providedCode } = req.body;

    // Validate required fields
    if (!name || !studentId) {
      return res.status(400).json({
        message: "Student name and studentId are required",
      });
    }

    const referralCode = providedCode || `EDZY${Math.floor(1000 + Math.random() * 9000)}`;

    const student = await Student.create({
      name,
      studentId,
      referralCode,
      // totalSpent removed
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add student",
      error: error.message,
    });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  addStudent,
};
