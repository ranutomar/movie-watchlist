import express from 'express';
import mongoose from 'mongoose';
import Movie from '../models/Movie.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth);

const SORT_OPTIONS = {
  newest: { createdAt: -1 },
  rating: { rating: -1, createdAt: -1 },
  title: { title: 1 },
  year: { year: -1, createdAt: -1 },
};

/**
 * Validate :id route parameter before hitting database queries.
 */
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid movie ID' });
  }
  next();
});

/**
 * GET /api/movies
 * Returns movies, supporting optional ?q= title search, sorted by newest first.
 */
router.get('/', async (req, res, next) => {
  try {
    const filter = { user: req.userId };
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.title = { $regex: escaped, $options: 'i' };
    }

    const genre = typeof req.query.genre === 'string' ? req.query.genre.trim() : '';
    if (genre && genre !== 'All') {
      filter.genre = genre;
    }

    if (req.query.watched === 'true') {
      filter.watched = true;
    } else if (req.query.watched === 'false') {
      filter.watched = false;
    }

    const sortOption = SORT_OPTIONS[req.query.sort] || SORT_OPTIONS.newest;
    const movies = await Movie.find(filter).sort(sortOption);
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/movies/surprise
 * Picks a random unwatched movie belonging to the authenticated user.
 */
router.get('/surprise', async (req, res, next) => {
  try {
    const filter = { user: req.userId, watched: false };
    const count = await Movie.countDocuments(filter);
    if (count === 0) {
      return res.status(404).json({ message: 'No unwatched movies available to pick from!' });
    }
    const randomIndex = Math.floor(Math.random() * count);
    const movie = await Movie.findOne(filter).skip(randomIndex);
    res.json(movie);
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
    const { title, genre, year, watched, rating, posterUrl, notes } = req.body;
    const movie = await Movie.create({
      user: req.userId,
      title,
      genre,
      year,
      watched,
      rating,
      posterUrl,
      notes,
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
    const allowedFields = ['title', 'genre', 'year', 'watched', 'rating', 'posterUrl', 'notes'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const movie = await Movie.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json(movie);
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/movies/:id
 * Deletes a movie by its ID.
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const movie = await Movie.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json({ message: 'Movie deleted', id: movie._id });
  } catch (error) {
    next(error);
  }
});

export default router;
