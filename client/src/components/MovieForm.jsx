import { useState } from 'react';

export const GENRES = [
  'Action',
  'Animation',
  'Comedy',
  'Documentary',
  'Drama',
  'Horror',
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
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !year) return;

    setSubmitting(true);
    try {
      await onAdd({
        title: title.trim(),
        genre,
        year: Number(year),
      });
      setTitle('');
      setYear(String(new Date().getFullYear()));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="movie-title">Title</label>
        <input
          id="movie-title"
          type="text"
          placeholder="e.g. Inception"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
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
          min="1888"
          max={new Date().getFullYear() + 5}
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Movie'}
      </button>
    </form>
  );
}

export default MovieForm;
