import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import User from '../models/User.js';
import Review from '../models/Review.js';
import Establishment from '../models/Establishment.js';

const router = express.Router();

// Search users
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const users = await User.find({
      $or: [
        { username: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } }
      ]
    }).select('-password');

    res.json(users);
  } catch (error) {
    console.error('Error searching users:', error);
    res.status(500).json({ message: 'Failed to search users' });
  }
});

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user reviews
    const reviews = await Review.find({ author: req.params.id })
      .populate('establishment')
      .sort({ createdAt: -1 });

    // Get user's establishments
    const establishments = await Establishment.find({ createdBy: req.params.id });

    res.json({
      ...user.toObject(),
      reviews,
      establishments,
      totalReviews: reviews.length,
      totalEstablishments: establishments.length
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Failed to fetch user profile' });
  }
});

// Get current user profile
router.get('/me/profile', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const reviews = await Review.find({ author: req.userId })
      .populate('establishment')
      .sort({ createdAt: -1 });

    const establishments = await Establishment.find({ createdBy: req.userId });

    res.json({
      ...user.toObject(),
      reviews,
      establishments,
      totalReviews: reviews.length,
      totalEstablishments: establishments.length
    });
  } catch (error) {
    console.error('Error fetching current user profile:', error);
    res.status(500).json({ message: 'Failed to fetch user profile' });
  }
});

// Update user profile
router.put('/:id', verifyToken, async (req, res) => {
  try {
    if (req.params.id !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this profile' });
    }

    const { bio, location, avatar } = req.body;
    const user = await User.findById(req.userId);

    if (bio) user.bio = bio;
    if (location) user.location = location;
    if (avatar) user.avatar = avatar;

    await user.save();
    user.password = undefined;

    res.json(user);
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ message: 'Failed to update user profile' });
  }
});

export default router;
