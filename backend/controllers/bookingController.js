const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
    const { movie, seats } = req.body;
    try {
        const booking = await Booking.create({
            user: req.user._id,
            movie,
            seats,
        });
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('movie');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
