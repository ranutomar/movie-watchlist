import MovieCard from './MovieCard.jsx';

/**
 * Grid container rendering the list of movie cards.
 */
function MovieList({ movies, onUpdate, onDelete }) {
  if (movies.length === 0) {
    return <p className="empty-message">No movies in your watchlist yet.</p>;
  }

  return (
    <section className="movie-grid" aria-label="Movie watchlist">
      {movies.map((movie) => (
        <MovieCard
          key={movie._id}
          movie={movie}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default MovieList;
