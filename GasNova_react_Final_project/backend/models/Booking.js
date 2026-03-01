import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    cylinderType: {
        type: String,
        enum: ['domestic', 'commercial'],
        default: 'domestic',
    },
    quantity: {
        type: Number,
        required: true,
        default: 1,
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'out-for-delivery', 'delivered', 'cancelled'],
        default: 'pending',
    },
    deliveryAddress: {
        type: String,
        required: true,
    },
    paymentStatus: {
        type: String,
        enum: ['unpaid', 'paid'],
        default: 'unpaid',
    },
    amount: {
        type: Number,
        required: true,
    },
    scheduledDate: {
        type: Date,
    },
}, {
    timestamps: true,
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
