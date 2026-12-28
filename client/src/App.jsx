import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchCurrentUser } from './api/auth.js';
import { clearStoredToken, getStoredToken, setStoredToken } from './api/client.js';
import { createMovie, deleteMovie, fetchMovies, fetchSurpriseMovie, updateMovie } from './api/movies.js';
import AuthForm from './components/AuthForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import MovieForm from './components/MovieForm.jsx';
import MovieList from './components/MovieList.jsx';
import StatsBar from './components/StatsBar.jsx';

function App() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [surpriseMovie, setSurpriseMovie] = useState(null);
  const [surpriseLoading, setSurpriseLoading] = useState(false);
  const toastTimerRef = useRef(null);

  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [watched, setWatched] = useState('all');
  const [sort, setSort] = useState('newest');

  const hasActiveFilters =
    search.trim() !== '' || genre !== 'All' || watched !== 'all' || sort !== 'newest';

  function showToast(message) {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  }

  const handleLogout = useCallback(() => {
    clearStoredToken();
    setUser(null);
    setMovies([]);
    setError('');
    showToast('Logged out');
  }, []);

  useEffect(() => {
    async function restoreSession() {
      if (!getStoredToken()) {
        setAuthChecking(false);
        return;
      }
      try {
        const data = await fetchCurrentUser();
        setUser(data.user);
      } catch {
        clearStoredToken();
      } finally {
        setAuthChecking(false);
      }
    }
    restoreSession();
  }, []);

  const loadMovies = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const data = await fetchMovies({ q: search, genre, watched, sort });
      setMovies(data);
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setError(err.message || 'Failed to load movies.');
    } finally {
      setLoading(false);
    }
  }, [user, search, genre, watched, sort, handleLogout]);

  useEffect(() => {
    if (!user) return;
    const timer = setTimeout(() => {
      loadMovies();
    }, 200);
    return () => clearTimeout(timer);
  }, [user, loadMovies]);

  function handleAuthSuccess({ token, user: loggedInUser }) {
    setStoredToken(token);
    setUser(loggedInUser);
    setError('');
    showToast(`Welcome, ${loggedInUser.name}!`);
  }

  async function handleSurpriseMe() {
    setSurpriseLoading(true);
    try {
      const picked = await fetchSurpriseMovie();
      setSurpriseMovie(picked);
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setSurpriseMovie(null);
      showToast(err.message || 'No unwatched movies available!');
    } finally {
      setSurpriseLoading(false);
    }
  }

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
      if (err.status === 401) {
        handleLogout();
        return;
      }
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
      if (err.status === 401) {
        handleLogout();
        return;
      }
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
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setError(err.message || 'Failed to delete movie.');
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-brand">
          <h1>Movie Watchlist</h1>
        </div>
        {user && (
          <div className="header-actions">
            <button
              type="button"
              className="btn btn-gradient btn-pill"
              onClick={handleSurpriseMe}
              disabled={surpriseLoading}
            >
              {surpriseLoading ? 'Picking...' : 'Surprise me'}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-pill btn-sm"
              onClick={handleLogout}
              title={`Signed in as ${user.name || user.email}`}
            >
              Log out
            </button>
          </div>
        )}
      </header>

      <main>
        {authChecking ? (
          <div className="loading-state" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            <span>Checking your session...</span>
          </div>
        ) : !user ? (
          <AuthForm onSuccess={handleAuthSuccess} />
        ) : (
          <>
            <StatsBar movies={movies} />

            <div className="workspace-grid">
              <aside className="workspace-sidebar">
                <MovieForm onAdd={handleAddMovie} />
              </aside>

              <section className="workspace-main" aria-label="Movies list and search">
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

                {surpriseMovie && (
                  <section className="surprise-spotlight" aria-label="Random unwatched movie pick">
                    <div className="surprise-content">
                      <span className="surprise-kicker">Tonight&apos;s Pick</span>
                      <h2>{surpriseMovie.title}</h2>
                      <p>
                        {surpriseMovie.genre} · {surpriseMovie.year}
                      </p>
                    </div>
                    <div className="surprise-actions">
                      <button
                        type="button"
                        className="btn btn-gradient btn-pill btn-sm"
                        onClick={handleSurpriseMe}
                        disabled={surpriseLoading}
                      >
                        Pick another
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-purple btn-pill btn-sm"
                        onClick={() => setSurpriseMovie(null)}
                      >
                        Dismiss
                      </button>
                    </div>
                  </section>
                )}

                {error && (
                  <div className="error-banner" role="alert">
                    <span>{error}</span>
                    <button
                      type="button"
                      className="btn btn-outline-purple btn-pill btn-sm"
                      onClick={loadMovies}
                    >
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
              </section>
            </div>
          </>
        )}
      </main>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <footer className="app-footer">
        <p>Posters from TMDB</p>
      </footer>
    </div>
  );
}

export default App;
