import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import Review from '../models/Review.js';
import Establishment from '../models/Establishment.js';

const router = express.Router();

// Create review
router.post('/', verifyToken, async (req, res) => {
  try {
    const { establishment, rating, comment, categories, visitDate } = req.body;

    if (!establishment || !rating) {
      return res.status(400).json({ message: 'Establishment and rating are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    // Check if establishment exists
    const establishmentDoc = await Establishment.findById(establishment);
    if (!establishmentDoc) {
      return res.status(404).json({ message: 'Establishment not found' });
    }

    // Check if user already reviewed this establishment
    const existingReview = await Review.findOne({
      establishment,
      author: req.userId
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this establishment' });
    }

    const review = new Review({
      establishment,
      author: req.userId,
      rating,
      comment,
      categories: categories || {},
      visitDate: visitDate || new Date()
    });

    await review.save();
    await review.populate('author', 'username avatar');

    // Update establishment average rating
    const reviews = await Review.find({ establishment });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    await Establishment.findByIdAndUpdate(establishment, {
      averageRating: avgRating,
      totalReviews: reviews.length
    });

    res.status(201).json(review);
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ message: 'Failed to create review' });
  }
});

// Get reviews for establishment
router.get('/establishment/:id', async (req, res) => {
  try {
    const reviews = await Review.find({ establishment: req.params.id })
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ message: 'Failed to fetch reviews' });
  }
});

// Update review
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this review' });
    }

    const { rating, comment, categories } = req.body;

    if (rating) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Rating must be between 1 and 5' });
      }
      review.rating = rating;
    }

    if (comment) review.comment = comment;
    if (categories) review.categories = { ...review.categories, ...categories };

    review.updatedAt = new Date();
    await review.save();
    await review.populate('author', 'username avatar');

    // Update establishment average rating
    const reviews = await Review.find({ establishment: review.establishment });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    await Establishment.findByIdAndUpdate(review.establishment, {
      averageRating: avgRating
    });

    res.json(review);
  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({ message: 'Failed to update review' });
  }
});

// Delete review
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    const establishmentId = review.establishment;
    await Review.findByIdAndDelete(req.params.id);

    // Update establishment average rating
    const reviews = await Review.find({ establishment: establishmentId });
    const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
    
    await Establishment.findByIdAndUpdate(establishmentId, {
      averageRating: avgRating,
      totalReviews: reviews.length
    });

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ message: 'Failed to delete review' });
  }
});

export default router;
