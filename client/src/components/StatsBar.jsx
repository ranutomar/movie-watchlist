/**
 * Summary bar showing total movies, watched count, and average rating.
 */
function StatsBar({ movies }) {
  const total = movies.length;
  const watchedCount = movies.filter((m) => m.watched).length;
  const ratedMovies = movies.filter((m) => typeof m.rating === 'number');
  const avgRating =
    ratedMovies.length > 0
      ? (ratedMovies.reduce((sum, m) => sum + m.rating, 0) / ratedMovies.length).toFixed(1)
      : '—';

  return (
    <section className="stats-bar" aria-label="Watchlist summary">
      <div className="stat-item stat-movies">
        <span className="stat-value">{total}</span>
        <span className="stat-label">{total === 1 ? 'Movie' : 'Movies'}</span>
      </div>
      <div className="stat-item stat-watched">
        <span className="stat-value">{watchedCount}</span>
        <span className="stat-label">Watched</span>
      </div>
      <div className="stat-item stat-towatch">
        <span className="stat-value">{total - watchedCount}</span>
        <span className="stat-label">To watch</span>
      </div>
      <div className="stat-item stat-rating">
        <span className="stat-value">{avgRating}</span>
        <span className="stat-label">Average rating</span>
      </div>
    </section>
  );
}

export default StatsBar;
