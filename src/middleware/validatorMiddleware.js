// middleware/validatorMiddleware.js

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  // Name validation
  if (!name || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  // Email validation
  if (!email || email.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  // Basic email format validation
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email",
    });
  }

  // Password validation
  if (!password || password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters",
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || email.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  if (!password || password.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Password is required",
    });
  }

  next();
};

const validateEvent = (req, res, next) => {
  const {
    title,
    venue,
    date,
    totalSeats,
    price,
  } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Event title is required",
    });
  }

  if (!venue || venue.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Venue is required",
    });
  }

  if (!date) {
    return res.status(400).json({
      success: false,
      message: "Event date is required",
    });
  }

  if (!totalSeats || totalSeats < 1) {
    return res.status(400).json({
      success: false,
      message: "Total seats must be at least 1",
    });
  }

  if (price === undefined || price < 0) {
    return res.status(400).json({
      success: false,
      message: "Price must be 0 or greater",
    });
  }

  next();
};

const validateBooking = (req, res, next) => {
  const { ticketsBooked } = req.body;

  if (!ticketsBooked || ticketsBooked < 1) {
    return res.status(400).json({
      success: false,
      message: "At least one ticket must be booked",
    });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateEvent,
  validateBooking,
};