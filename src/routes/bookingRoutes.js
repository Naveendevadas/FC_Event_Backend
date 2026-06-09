// routes/bookingRoutes.js

const express = require("express");
const router = express.Router();
const {createBooking,getAllBookings,getMyBookings,getBookingById,} = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const {validateBooking,} = require("../middleware/validatorMiddleware");


router.post("/:eventId",protect,authorize("user", "admin"),validateBooking,createBooking);
router.get("/",protect,authorize("admin"),getAllBookings);
router.get("/my-bookings",protect,authorize("user", "admin"),getMyBookings);
router.get("/details/:id",protect,authorize("user", "admin"),getBookingById);

module.exports = router;
