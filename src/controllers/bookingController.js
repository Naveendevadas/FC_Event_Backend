
const QRCode = require("qrcode");
const Booking = require("../models/Booking");
const Event = require("../models/Event");

const createBooking = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const { ticketsBooked } = req.body;
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }
    const existingBooking = await Booking.findOne({
      user: req.user._id,
      event: eventId,
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You have already booked this event",
      });
    }
    if (ticketsBooked < 1 || ticketsBooked > 4) {
      return res.status(400).json({
        success: false,
        message: "You can book only 1 to 4 tickets",
      });
    }


    if (event.status === "Sold Out" || event.availableSeats === 0) {
      return res.status(400).json({
        success: false,
        message: "Event is sold out",
      });
    }
    if (ticketsBooked > event.availableSeats) {
      return res.status(400).json({
        success: false,
        message: `Only ${event.availableSeats} seats are available`,
      });
    }
    const totalAmount = ticketsBooked * event.price;
    const paymentStatus = "Paid";

    event.availableSeats -= ticketsBooked;
    if (event.availableSeats === 0) {
      event.status = "Sold Out";
    }
    await event.save();

    const bookingNumber = `BOOK-${Date.now()}`;
    const qrData = JSON.stringify({
      bookingNumber,
      user: req.user.name,
      event: event.title,
      tickets: ticketsBooked,
      amount: totalAmount,
    });

    const qrCode = await QRCode.toDataURL(qrData);
    const booking = await Booking.create({
      user: req.user._id,
      event: event._id,
      ticketsBooked,
      totalAmount,
      paymentStatus,
      qrCode,
      bookingNumber,
    });
    const populatedBooking = await Booking.findById(booking._id)
      .populate("user", "name email")
      .populate("event", "title venue date price");

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: populatedBooking,
    });
  } catch (error) {
    next(error);
  }
};

const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("event", "title venue date")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("event", "title venue date price")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("user", "name email")
      .populate("event", "title venue date price");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (
      booking.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getMyBookings,
  getBookingById,
};