import { useState } from 'react';
import { MAX_YEAR, MIN_YEAR, validateMovieFields } from '../utils/validateMovie.js';

export const GENRES = [
  'Action',
  'Animation',
  'Comedy',
  'Documentary',
  'Drama',
  'Fantasy',
  'Horror',
  'Musical',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Other',
];

/**
 * Form component for adding a new movie to the watchlist.
 */
function MovieForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Drama');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [posterUrl, setPosterUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateMovieFields({ title, genre, year, posterUrl, notes });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await onAdd({
        title: title.trim(),
        genre,
        year: Number(year),
        posterUrl: posterUrl.trim(),
        notes: notes.trim(),
      });
      setTitle('');
      setYear(String(new Date().getFullYear()));
      setPosterUrl('');
      setNotes('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="movie-title">Title</label>
        <input
          id="movie-title"
          type="text"
          placeholder="Movie title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
          }}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'movie-title-error' : undefined}
        />
        {errors.title && (
          <span id="movie-title-error" className="field-error" role="alert">
            {errors.title}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="movie-genre">Genre</label>
        <select
          id="movie-genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="movie-year">Year</label>
        <input
          id="movie-year"
          type="number"
          min={MIN_YEAR}
          max={MAX_YEAR}
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            if (errors.year) setErrors((prev) => ({ ...prev, year: '' }));
          }}
          aria-invalid={Boolean(errors.year)}
          aria-describedby={errors.year ? 'movie-year-error' : undefined}
        />
        {errors.year && (
          <span id="movie-year-error" className="field-error" role="alert">
            {errors.year}
          </span>
        )}
      </div>

      <div className="form-group form-group-poster">
        <label htmlFor="movie-poster">Poster URL (optional)</label>
        <input
          id="movie-poster"
          type="url"
          placeholder="https://"
          value={posterUrl}
          onChange={(e) => {
            setPosterUrl(e.target.value);
            if (errors.posterUrl) setErrors((prev) => ({ ...prev, posterUrl: '' }));
          }}
          aria-invalid={Boolean(errors.posterUrl)}
          aria-describedby={errors.posterUrl ? 'movie-poster-error' : undefined}
        />
        {errors.posterUrl && (
          <span id="movie-poster-error" className="field-error" role="alert">
            {errors.posterUrl}
          </span>
        )}
      </div>

      <div className="form-group form-group-notes">
        <label htmlFor="movie-notes">Review Notes (optional)</label>
        <textarea
          id="movie-notes"
          rows={2}
          maxLength={1000}
          placeholder="Quick thoughts, where to watch, or a mini review..."
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            if (errors.notes) setErrors((prev) => ({ ...prev, notes: '' }));
          }}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? 'movie-notes-error' : undefined}
        />
        {errors.notes && (
          <span id="movie-notes-error" className="field-error" role="alert">
            {errors.notes}
          </span>
        )}
      </div>

      <button type="submit" className="btn btn-gradient btn-pill btn-block" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add movie'}
      </button>
    </form>
  );
}

export default MovieForm;
