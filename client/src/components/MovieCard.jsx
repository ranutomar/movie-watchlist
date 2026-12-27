/**
 * Card component displaying a single movie's details and actions.
 */
function MovieCard({ movie, onUpdate }) {
  function handleToggleWatched() {
    onUpdate(movie._id, { watched: !movie.watched });
  }

  function handleRate(star) {
    const nextRating = movie.rating === star ? null : star;
    onUpdate(movie._id, { rating: nextRating });
  }

  return (
    <article className={`movie-card ${movie.watched ? 'is-watched' : ''}`}>
      <div className="movie-card-header">
        <h3 className="movie-title">{movie.title}</h3>
        <button
          type="button"
          className={`badge-btn ${movie.watched ? 'badge-watched' : 'badge-unwatched'}`}
          onClick={handleToggleWatched}
          title={movie.watched ? 'Mark as unwatched' : 'Mark as watched'}
        >
          {movie.watched ? '✓ Watched' : 'To Watch'}
        </button>
      </div>

      <div className="movie-meta">
        <span className="genre-tag">{movie.genre}</span>
        <span className="year-tag">{movie.year}</span>
      </div>

      <div className="movie-rating" role="group" aria-label={`Rate ${movie.title}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star-btn ${movie.rating >= star ? 'is-filled' : ''}`}
            onClick={() => handleRate(star)}
            title={movie.rating === star ? 'Clear rating' : `Rate ${star} out of 5`}
          >
            ★
          </button>
        ))}
        <span className="rating-label">
          {movie.rating ? `${movie.rating}/5` : 'Unrated'}
        </span>
      </div>
    </article>
  );
}

export default MovieCard;
