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

/**
 * POST /api/movies
 * Creates a new movie in the watchlist.
 */
router.post('/', async (req, res, next) => {
  try {
    const { title, genre, year, watched, rating } = req.body;
    const movie = await Movie.create({
      title,
      genre,
      year,
      watched,
      rating,
    });
    res.status(201).json(movie);
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/movies/:id
 * Updates allowed fields on an existing movie.
 */
router.patch('/:id', async (req, res, next) => {
  try {
    const allowedFields = ['title', 'genre', 'year', 'watched', 'rating'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const movie = await Movie.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json(movie);
  } catch (error) {
    next(error);
  }
});

export default router;
