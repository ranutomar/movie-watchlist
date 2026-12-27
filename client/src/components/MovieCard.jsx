/**
 * Card component displaying a single movie's details and actions.
 */
function MovieCard({ movie, onUpdate }) {
  function handleToggleWatched() {
    onUpdate(movie._id, { watched: !movie.watched });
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

      <div className="movie-rating">
        {movie.rating ? `Rating: ${movie.rating} / 5` : 'Not rated yet'}
      </div>
    </article>
  );
}

export default MovieCard;
