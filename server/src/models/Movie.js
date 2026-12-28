import mongoose from 'mongoose';

const MAX_YEAR = new Date().getFullYear() + 5;

const movieSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title cannot be empty'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    genre: {
      type: String,
      required: [true, 'Genre is required'],
      trim: true,
      maxlength: [40, 'Genre cannot exceed 40 characters'],
    },
    year: {
      type: Number,
      required: [true, 'Release year is required'],
      min: [1888, 'Year must be 1888 or later'],
      max: [MAX_YEAR, `Year cannot exceed ${MAX_YEAR}`],
      validate: {
        validator: Number.isInteger,
        message: 'Year must be a whole number',
      },
    },
    watched: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: null,
      validate: {
        validator(value) {
          return value === null || (Number.isInteger(value) && value >= 1 && value <= 5);
        },
        message: 'Rating must be an integer between 1 and 5, or null',
      },
    },
    posterUrl: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Poster URL cannot exceed 500 characters'],
      validate: {
        validator(value) {
          if (!value) return true;
          return /^https?:\/\/.+/i.test(value);
        },
        message: 'Poster URL must start with http:// or https://',
      },
    },
    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Review notes cannot exceed 1000 characters'],
    },
  },
  {
    timestamps: true,
  }
);

const Movie = mongoose.model('Movie', movieSchema);

export default Movie;
