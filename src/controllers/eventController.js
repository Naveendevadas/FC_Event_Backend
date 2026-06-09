// controllers/eventController.js

const Event = require("../models/Event");

const createEvent = async (req, res, next) => {
  try {
    const {
      title,
      venue,
      date,
      totalSeats,
      availableSeats,
      price,
      image,
      description,
    } = req.body;

    const event = await Event.create({
      title,
      venue,
      date,
      totalSeats,
      availableSeats: availableSeats || totalSeats,
      price,
      image,
      description,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    next(error);
  }
};

const getAllEvents = async (req, res, next) => {
  try {
    const events = await Event.find().sort({ date: 1 });

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    });
  } catch (error) {
    next(error);
  }
};

const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    next(error);
  }
};

const updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    Object.assign(event, req.body);

    if (event.availableSeats > event.totalSeats) {
      event.availableSeats = event.totalSeats;
    }

    if (event.availableSeats < 0) {
      event.availableSeats = 0;
    }
    event.status =
      event.availableSeats === 0 ? "Sold Out" : "Available";

    await event.save();

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    next(error);
  }
};

const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    await event.deleteOne();

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};