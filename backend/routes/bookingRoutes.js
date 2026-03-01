import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// GET all bookings (admin) or user's bookings
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find().populate('user', 'name email');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET bookings for a specific user
router.get('/user/:userId', async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.params.userId });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST create a new booking
router.post('/', async (req, res) => {
    try {
        const { deliveryDate } = req.body;

        // Server-side delivery date validation
        if (!deliveryDate) {
            return res.status(400).json({ message: 'Delivery date is required.' });
        }

        const selected = new Date(deliveryDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const maxDate = new Date(today);
        maxDate.setDate(maxDate.getDate() + 4);
        maxDate.setHours(23, 59, 59, 999);

        if (selected < today) {
            return res.status(400).json({ message: 'Delivery date cannot be in the past.' });
        }

        if (selected > maxDate) {
            return res.status(400).json({ message: 'Delivery date must be within 4 days from today.' });
        }

        const booking = new Booking(req.body);
        const newBooking = await booking.save();
        res.status(201).json(newBooking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET search booking by refId
router.get('/search/:refId', async (req, res) => {
    try {
        const booking = await Booking.findOne({ refId: req.params.refId });
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT update booking status
router.put('/:id', async (req, res) => {
    try {
        const updated = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE a booking
router.delete('/:id', async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.json({ message: 'Booking deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
