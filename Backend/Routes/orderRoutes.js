const express = require("express");
const {
  getAllOrders,
  addOrder,
} = require("../Controllers/orderController");

const router = express.Router();

router.get("/", getAllOrders);
router.post("/", addOrder);

module.exports = router;
