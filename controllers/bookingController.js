const Booking = require('../models/Booking');

// 1. Создать заявку (Public Access)
exports.createBooking = async (req, res) => {
    try {
        const booking = await Booking.create(req.body);
        res.status(201).json(booking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// 2. Получить все заявки (Admin Only)
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('propertyId');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 3. Удалить заявку (Admin Only)
exports.deleteBooking = async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.json({ message: 'Заявка удалена' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};