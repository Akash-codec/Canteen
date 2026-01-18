const express = require("express");
const upload = require("../middleware/uploadimage");
const {
  getAllSnacks,
  addSnack,
} = require("../Controllers/snacksController");

const router = express.Router();

router.get("/", getAllSnacks);
router.post("/", upload.single("image"), addSnack);

module.exports = router;
