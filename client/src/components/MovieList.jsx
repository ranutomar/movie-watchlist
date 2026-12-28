import MovieCard from './MovieCard.jsx';

/**
 * Grid container rendering the list of movie cards or a friendly empty state.
 */
function MovieList({ movies, onUpdate, onDelete, hasActiveFilters, onClearFilters }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon" aria-hidden="true">
          🎬
        </p>
        {hasActiveFilters ? (
          <>
            <h2>No matching movies</h2>
            <p>Try adjusting your search or filters to see more of your watchlist.</p>
            <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
              Clear Filters
            </button>
          </>
        ) : (
          <>
            <h2>No movies yet</h2>
            <p>Add your first movie on the left to start tracking and rating.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <section className="movie-grid" aria-label="Movie watchlist">
      {movies.map((movie, index) => (
        <MovieCard
          key={movie._id}
          movie={movie}
          index={index}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default MovieList;
