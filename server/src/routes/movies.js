import express from 'express';
import Movie from '../models/Movie.js';

const router = express.Router();

/**
 * GET /api/movies
 * Returns all movies sorted by newest first.
 */
router.get('/', async (req, res, next) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

export default router;
