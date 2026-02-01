const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    clientName: { type: String, required: true },
    clientEmail: { type: String, required: true },
    date: { type: Date, required: true },
    propertyId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Property', 
        required: true 
    }
});

module.exports = mongoose.model('Booking', BookingSchema);