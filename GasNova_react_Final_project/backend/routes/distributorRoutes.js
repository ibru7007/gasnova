import express from 'express';
import Distributor from '../models/Distributor.js';

const router = express.Router();

// GET all distributors
router.get('/', async (req, res) => {
    try {
        const distributors = await Distributor.find();
        res.json(distributors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST create a distributor
router.post('/', async (req, res) => {
    const distributor = new Distributor(req.body);
    try {
        const newDistributor = await distributor.save();
        res.status(201).json(newDistributor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT update a distributor
router.put('/:id', async (req, res) => {
    try {
        const updated = await Distributor.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE a distributor
router.delete('/:id', async (req, res) => {
    try {
        await Distributor.findByIdAndDelete(req.params.id);
        res.json({ message: 'Distributor deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
