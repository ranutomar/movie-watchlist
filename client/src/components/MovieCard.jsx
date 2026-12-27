/**
 * Card component displaying a single movie's details.
 */
function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <div className="movie-card-header">
        <h3 className="movie-title">{movie.title}</h3>
        <span className={`badge ${movie.watched ? 'badge-watched' : 'badge-unwatched'}`}>
          {movie.watched ? 'Watched' : 'To Watch'}
        </span>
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
