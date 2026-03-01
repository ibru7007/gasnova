import express from 'express';
import User from '../models/User.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all users - Admin access only
router.get('/', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new user with debugging logs
router.post('/', async (req, res) => {
  console.log('Incoming request body:', req.body); // Log the incoming request data

  const user = new User(req.body);
  try {
    const newUser = await user.save();
    console.log('User saved successfully:', newUser); // Log the saved user data
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error saving user:', error.message); // Log any errors
    res.status(400).json({ message: error.message });
  }
});

// Test route to verify database connection
router.get('/test', async (req, res) => {
  try {
    const testUser = new User({
      name: 'Test User',
      email: 'testuser@example.com',
      password: 'testpassword',
      role: 'user',
    });
    const savedUser = await testUser.save();
    res.status(201).json({ message: 'Test user created successfully', user: savedUser });
  } catch (error) {
    res.status(500).json({ message: 'Error connecting to database', error: error.message });
  }
});

export default router;