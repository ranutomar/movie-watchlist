import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchCurrentUser } from './api/auth.js';
import { clearStoredToken, getStoredToken, setStoredToken } from './api/client.js';
import { createMovie, deleteMovie, fetchMovies, fetchSurpriseMovie, updateMovie } from './api/movies.js';
import AuthForm from './components/AuthForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import HeroBanner from './components/HeroBanner.jsx';
import MovieForm from './components/MovieForm.jsx';
import MovieList from './components/MovieList.jsx';
import StatsBar from './components/StatsBar.jsx';
import SurpriseOverlay from './components/SurpriseOverlay.jsx';
import duneBackdrop from './assets/dune-background.jpg';

function App() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [surpriseMovie, setSurpriseMovie] = useState(null);
  const [surpriseLoading, setSurpriseLoading] = useState(false);
  const [glitterBurstKey, setGlitterBurstKey] = useState(0);
  const [showSurpriseModal, setShowSurpriseModal] = useState(false);
  const toastTimerRef = useRef(null);
  const surpriseTimerRef = useRef(null);
  const surpriseRunIdRef = useRef(0);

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

  const handleCloseSurprise = useCallback(() => {
    surpriseRunIdRef.current += 1;
    if (surpriseTimerRef.current) {
      clearTimeout(surpriseTimerRef.current);
      surpriseTimerRef.current = null;
    }
    setGlitterBurstKey(0);
    setShowSurpriseModal(false);
    setSurpriseMovie(null);
  }, []);

  async function handleSurpriseMe() {
    if (surpriseLoading) return;

    const runId = ++surpriseRunIdRef.current;
    if (surpriseTimerRef.current) {
      clearTimeout(surpriseTimerRef.current);
      surpriseTimerRef.current = null;
    }

    setSurpriseLoading(true);
    setShowSurpriseModal(false);
    setGlitterBurstKey(0);

    try {
      const picked = await fetchSurpriseMovie();
      if (runId !== surpriseRunIdRef.current) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

      setSurpriseMovie(picked);

      if (prefersReducedMotion) {
        setShowSurpriseModal(true);
        return;
      }

      setGlitterBurstKey((prev) => prev + 1);
      surpriseTimerRef.current = setTimeout(() => {
        if (runId !== surpriseRunIdRef.current) return;
        setGlitterBurstKey(0);
        setShowSurpriseModal(true);
        surpriseTimerRef.current = null;
      }, 1500);
    } catch (err) {
      if (runId !== surpriseRunIdRef.current) return;
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setSurpriseMovie(null);
      setShowSurpriseModal(false);
      setGlitterBurstKey(0);
      showToast(err.message || 'No unwatched movies available to pick from!');
    } finally {
      if (runId === surpriseRunIdRef.current) {
        setSurpriseLoading(false);
      }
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
    <div className={`page-shell ${!user && !authChecking ? 'theme-auth' : 'theme-watchlist'}`}>
      {!user && !authChecking ? (
        <>
          <HeroBanner
            imageSrc={duneBackdrop}
            imageAlt="Dune: Part Three"
            imagePosition="center 36%"
            caption="Dune: Part Three (2026)"
            headlineLines={[
              "Track what you've watched.",
              "Save what's next.",
              "Pick tonight's movie.",
            ]}
            navActions={
              <>
                <a href="#auth-section" className="hero-nav-link">
                  Sign in
                </a>
                <a href="#auth-section" className="hero-nav-link hero-nav-link-accent">
                  Create account
                </a>
              </>
            }
          />

          <main id="auth-section" className="app-container auth-main">
            <AuthForm onSuccess={handleAuthSuccess} />
          </main>
        </>
      ) : (
        <div className="app-container">
          <header className={`app-header ${user ? 'app-header-banner' : ''}`}>
            {user && (
              <>
                <img
                  src="/euphoria-s1.jpg"
                  alt="Euphoria Season 1"
                  className="euphoria-banner-img"
                />
                <div className="euphoria-banner-fade" aria-hidden="true" />
                <span className="backdrop-credit">Euphoria · Season 1 (2019)</span>
              </>
            )}

            <div className="header-inner">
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
            </div>
          </header>

          <main>
            {authChecking ? (
              <div className="loading-state" role="status" aria-live="polite">
                <span className="spinner" aria-hidden="true" />
                <span>Checking your session...</span>
              </div>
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
        </div>
      )}

      <SurpriseOverlay
        burstKey={glitterBurstKey}
        movie={surpriseMovie}
        showModal={showSurpriseModal}
        loading={surpriseLoading}
        onTryAnother={handleSurpriseMe}
        onClose={handleCloseSurprise}
      />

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
