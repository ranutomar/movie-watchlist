import { useCallback, useEffect, useRef, useState } from 'react';
import { createMovie, deleteMovie, fetchMovies, updateMovie } from './api/movies.js';
import FilterBar from './components/FilterBar.jsx';
import MovieForm from './components/MovieForm.jsx';
import MovieList from './components/MovieList.jsx';
import StatsBar from './components/StatsBar.jsx';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  function showToast(message) {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  }

  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [watched, setWatched] = useState('all');
  const [sort, setSort] = useState('newest');

  const hasActiveFilters =
    search.trim() !== '' || genre !== 'All' || watched !== 'all' || sort !== 'newest';

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchMovies({ q: search, genre, watched, sort });
      setMovies(data);
    } catch (err) {
      setError(err.message || 'Failed to load movies.');
    } finally {
      setLoading(false);
    }
  }, [search, genre, watched, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadMovies();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadMovies]);

  function handleClearFilters() {
    setSearch('');
    setGenre('All');
    setWatched('all');
    setSort('newest');
  }

  async function handleAddMovie(movieData) {
    setError('');
    try {
      const created = await createMovie(movieData);
      setMovies((prev) => [created, ...prev]);
      showToast(`Added "${created.title}" to your watchlist`);
    } catch (err) {
      setError(err.message || 'Failed to add movie.');
      throw err;
    }
  }

  async function handleUpdateMovie(id, updates) {
    setError('');
    try {
      const updated = await updateMovie(id, updates);
      setMovies((prev) => prev.map((m) => (m._id === id ? updated : m)));
      showToast(`Updated "${updated.title}"`);
    } catch (err) {
      setError(err.message || 'Failed to update movie.');
    }
  }

  async function handleDeleteMovie(id) {
    setError('');
    try {
      await deleteMovie(id);
      setMovies((prev) => prev.filter((m) => m._id !== id));
      showToast('Removed movie from watchlist');
    } catch (err) {
      setError(err.message || 'Failed to delete movie.');
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Movie Watchlist</h1>
        <p className="subtitle">Track what you want to watch and rate your favorites.</p>
      </header>

      <main>
        <StatsBar movies={movies} />
        <MovieForm onAdd={handleAddMovie} />

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          genre={genre}
          onGenreChange={setGenre}
          watched={watched}
          onWatchedChange={setWatched}
          sort={sort}
          onSortChange={setSort}
          onClear={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadMovies}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading-state" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            <span>Loading your watchlist...</span>
          </div>
        ) : (
          <MovieList
            movies={movies}
            onUpdate={handleUpdateMovie}
            onDelete={handleDeleteMovie}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />
        )}
      </main>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
