const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { protect, authorizeAdmin } = require('../middleware/auth');

router.post('/', bookingController.createBooking);

router.get('/', protect, authorizeAdmin, bookingController.getAllBookings);
router.delete('/:id', protect, authorizeAdmin, bookingController.deleteBooking);

module.exports = router;