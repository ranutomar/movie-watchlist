import { useEffect, useState } from 'react';
import { GENRES } from './MovieForm.jsx';
import { MAX_YEAR, MIN_YEAR, validateMovieFields } from '../utils/validateMovie.js';

/**
 * Card component displaying a single movie's poster, details, and actions.
 */
function MovieCard({ movie, index = 0, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imgError, setImgError] = useState(false);

  const [editTitle, setEditTitle] = useState(movie.title);
  const [editGenre, setEditGenre] = useState(movie.genre);
  const [editYear, setEditYear] = useState(String(movie.year));
  const [editPosterUrl, setEditPosterUrl] = useState(movie.posterUrl || '');
  const [editNotes, setEditNotes] = useState(movie.notes || '');
  const [editErrors, setEditErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [movie.posterUrl]);

  function handleToggleWatched() {
    onUpdate(movie._id, { watched: !movie.watched });
  }

  function handleRate(star) {
    const nextRating = movie.rating === star ? null : star;
    onUpdate(movie._id, { rating: nextRating });
  }

  function startEditing() {
    setEditTitle(movie.title);
    setEditGenre(movie.genre);
    setEditYear(String(movie.year));
    setEditPosterUrl(movie.posterUrl || '');
    setEditNotes(movie.notes || '');
    setEditErrors({});
    setIsEditing(true);
  }

  async function handleSaveEdit(event) {
    event.preventDefault();
    const validationErrors = validateMovieFields({
      title: editTitle,
      genre: editGenre,
      year: editYear,
      posterUrl: editPosterUrl,
      notes: editNotes,
    });
    if (Object.keys(validationErrors).length > 0) {
      setEditErrors(validationErrors);
      return;
    }

    setEditErrors({});
    setSaving(true);
    try {
      await onUpdate(movie._id, {
        title: editTitle.trim(),
        genre: editGenre,
        year: Number(editYear),
        posterUrl: editPosterUrl.trim(),
        notes: editNotes.trim(),
      });
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  }

  if (isEditing) {
    return (
      <article className="movie-card is-editing">
        <form className="edit-form" onSubmit={handleSaveEdit} noValidate>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => {
              setEditTitle(e.target.value);
              if (editErrors.title) setEditErrors((prev) => ({ ...prev, title: '' }));
            }}
            placeholder="Movie title"
            aria-label="Edit movie title"
            aria-invalid={Boolean(editErrors.title)}
          />
          {editErrors.title && <span className="field-error">{editErrors.title}</span>}
          <div className="edit-row">
            <select
              value={editGenre}
              onChange={(e) => setEditGenre(e.target.value)}
              aria-label="Edit movie genre"
            >
              {GENRES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={MIN_YEAR}
              max={MAX_YEAR}
              value={editYear}
              onChange={(e) => {
                setEditYear(e.target.value);
                if (editErrors.year) setEditErrors((prev) => ({ ...prev, year: '' }));
              }}
              aria-label="Edit movie year"
              aria-invalid={Boolean(editErrors.year)}
            />
          </div>
          {editErrors.year && <span className="field-error">{editErrors.year}</span>}
          <input
            type="url"
            value={editPosterUrl}
            onChange={(e) => {
              setEditPosterUrl(e.target.value);
              if (editErrors.posterUrl) setEditErrors((prev) => ({ ...prev, posterUrl: '' }));
            }}
            placeholder="Poster URL (optional)"
            aria-label="Edit poster URL"
            aria-invalid={Boolean(editErrors.posterUrl)}
          />
          {editErrors.posterUrl && <span className="field-error">{editErrors.posterUrl}</span>}
          <textarea
            rows={2}
            maxLength={1000}
            value={editNotes}
            onChange={(e) => {
              setEditNotes(e.target.value);
              if (editErrors.notes) setEditErrors((prev) => ({ ...prev, notes: '' }));
            }}
            placeholder="Review notes (optional)"
            aria-label="Edit review notes"
            aria-invalid={Boolean(editErrors.notes)}
          />
          {editErrors.notes && <span className="field-error">{editErrors.notes}</span>}
          <div className="edit-actions">
            <button type="submit" className="btn btn-gradient btn-pill btn-sm" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              className="btn btn-outline-purple btn-pill btn-sm"
              onClick={() => setIsEditing(false)}
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </form>
      </article>
    );
  }

  const showPoster = Boolean(movie.posterUrl) && !imgError;
  const gradientClass = `poster-gradient-${index % 3}`;

  return (
    <article className={`movie-card ${movie.watched ? 'is-watched' : ''}`}>
      <div className="movie-poster-wrap">
        {showPoster ? (
          <img
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            className="movie-poster"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`movie-poster-fallback ${gradientClass}`} aria-hidden="true" />
        )}

        <button
          type="button"
          className={`badge-btn ${movie.watched ? 'badge-watched' : 'badge-unwatched'}`}
          onClick={handleToggleWatched}
          aria-pressed={movie.watched}
          aria-label={`Mark ${movie.title} as ${movie.watched ? 'unwatched' : 'watched'}`}
          title={movie.watched ? 'Mark as unwatched' : 'Mark as watched'}
        >
          {movie.watched ? 'Watched' : 'To watch'}
        </button>
      </div>

      <div className="movie-card-body">
        <h3 className="movie-title">{movie.title}</h3>

        <p className="movie-meta">
          {movie.genre} · {movie.year}
        </p>

        <div className="movie-rating" role="group" aria-label={`Rate ${movie.title}`}>
          {[1, 2, 3, 4, 5].map((star) => {
            const filled = (movie.rating || 0) >= star;
            return (
              <button
                key={star}
                type="button"
                className={`star-btn ${filled ? 'is-filled' : ''}`}
                onClick={() => handleRate(star)}
                aria-pressed={movie.rating === star}
                aria-label={
                  movie.rating === star
                    ? `Clear rating for ${movie.title}`
                    : `Rate ${movie.title} ${star} out of 5`
                }
                title={movie.rating === star ? 'Clear rating' : `Rate ${star} out of 5`}
              >
                {filled ? '★' : '☆'}
              </button>
            );
          })}
        </div>

        {movie.notes && <p className="movie-notes">{movie.notes}</p>}

        <div className="movie-actions">
          <button
            type="button"
            className="btn btn-outline-blue btn-pill btn-sm"
            onClick={startEditing}
          >
            Edit
          </button>
          {confirmDelete ? (
            <div className="confirm-delete-group">
              <button
                type="button"
                className="btn btn-danger btn-pill btn-sm"
                onClick={() => onDelete(movie._id)}
              >
                Confirm
              </button>
              <button
                type="button"
                className="btn btn-outline-purple btn-pill btn-sm"
                onClick={() => setConfirmDelete(false)}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-outline-purple btn-pill btn-sm"
              onClick={() => setConfirmDelete(true)}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
