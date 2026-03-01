import express from 'express';
import Complaint from '../models/Complaint.js';

const router = express.Router();

// GET all complaints
router.get('/', async (req, res) => {
    try {
        const complaints = await Complaint.find().populate('user', 'name email');
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET complaints for a specific user
router.get('/user/:userId', async (req, res) => {
    try {
        const complaints = await Complaint.find({ user: req.params.userId });
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST create a new complaint
router.post('/', async (req, res) => {
    const complaint = new Complaint(req.body);
    try {
        const newComplaint = await complaint.save();
        res.status(201).json(newComplaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT update complaint status
router.put('/:id', async (req, res) => {
    try {
        const updated = await Complaint.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE a complaint
router.delete('/:id', async (req, res) => {
    try {
        await Complaint.findByIdAndDelete(req.params.id);
        res.json({ message: 'Complaint deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
