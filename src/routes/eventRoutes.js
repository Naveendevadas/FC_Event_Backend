
const express = require("express");
const router = express.Router();
const {createEvent,getAllEvents,getEventById,updateEvent,deleteEvent,} = require("../controllers/eventController");
const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const {validateEvent,} = require("../middleware/validatorMiddleware");

router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.post("/",protect,authorize("admin"),validateEvent,createEvent);
router.put("/:id",protect,authorize("admin"),validateEvent,updateEvent);
router.delete("/:id",protect,authorize("admin"),deleteEvent);

module.exports = router;