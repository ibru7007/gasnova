import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    productName: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    deliveryDate: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ['Booked', 'Dispatched', 'Delivered', 'Cancelled'],
        default: 'Booked',
    },
    date: {
        type: String,
        default: () => new Date().toLocaleDateString(),
    },
    refId: {
        type: String,
        default: () => 'B' + Date.now().toString().slice(-8),
    },
}, {
    timestamps: true,
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
