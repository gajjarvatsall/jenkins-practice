const express = require("express");
const router = express.Router();
const { signup, login, current } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.get("/current", protect, current);

module.exports = router;
