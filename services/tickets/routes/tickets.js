const express = require("express");
const router = express.Router();
const controller = require("../controllers/ticketsController");
const { protect } = require("../middleware/authStub");

router.get("/", controller.getAll);
router.post("/", protect, controller.create);
router.get("/:id", controller.getById);
router.put("/:id", protect, controller.update);
router.delete("/:id", protect, controller.remove);

module.exports = router;
