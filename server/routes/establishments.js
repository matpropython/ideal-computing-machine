import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import Establishment from '../models/Establishment.js';
import Review from '../models/Review.js';

const router = express.Router();

// Get all establishments
router.get('/', async (req, res) => {
  try {
    const establishments = await Establishment.find()
      .populate('createdBy', 'username avatar');
    res.json(establishments);
  } catch (error) {
    console.error('Error fetching establishments:', error);
    res.status(500).json({ message: 'Failed to fetch establishments' });
  }
});

// Get establishment by ID
router.get('/:id', async (req, res) => {
  try {
    const establishment = await Establishment.findById(req.params.id)
      .populate('createdBy', 'username avatar email');
    
    if (!establishment) {
      return res.status(404).json({ message: 'Establishment not found' });
    }

    const reviews = await Review.find({ establishment: req.params.id })
      .populate('author', 'username avatar');

    res.json({
      ...establishment.toObject(),
      reviews
    });
  } catch (error) {
    console.error('Error fetching establishment:', error);
    res.status(500).json({ message: 'Failed to fetch establishment' });
  }
});

// Create establishment
router.post('/', verifyToken, async (req, res) => {
  try {
    const { name, type, description, latitude, longitude, address, website, phone } = req.body;

    if (!name || !type || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ message: 'Required fields are missing' });
    }

    const establishment = new Establishment({
      name,
      type,
      description,
      latitude,
      longitude,
      address,
      website,
      phone,
      createdBy: req.userId
    });

    await establishment.save();
    await establishment.populate('createdBy', 'username avatar');

    res.status(201).json(establishment);
  } catch (error) {
    console.error('Error creating establishment:', error);
    res.status(500).json({ message: 'Failed to create establishment' });
  }
});

// Update establishment
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const establishment = await Establishment.findById(req.params.id);

    if (!establishment) {
      return res.status(404).json({ message: 'Establishment not found' });
    }

    if (establishment.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this establishment' });
    }

    const { name, type, description, address, website, phone } = req.body;
    
    if (name) establishment.name = name;
    if (type) establishment.type = type;
    if (description) establishment.description = description;
    if (address) establishment.address = address;
    if (website) establishment.website = website;
    if (phone) establishment.phone = phone;

    await establishment.save();
    await establishment.populate('createdBy', 'username avatar');

    res.json(establishment);
  } catch (error) {
    console.error('Error updating establishment:', error);
    res.status(500).json({ message: 'Failed to update establishment' });
  }
});

// Delete establishment
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const establishment = await Establishment.findById(req.params.id);

    if (!establishment) {
      return res.status(404).json({ message: 'Establishment not found' });
    }

    if (establishment.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this establishment' });
    }

    // Delete all reviews for this establishment
    await Review.deleteMany({ establishment: req.params.id });

    await Establishment.findByIdAndDelete(req.params.id);

    res.json({ message: 'Establishment deleted successfully' });
  } catch (error) {
    console.error('Error deleting establishment:', error);
    res.status(500).json({ message: 'Failed to delete establishment' });
  }
});

export default router;
