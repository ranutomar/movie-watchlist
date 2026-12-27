import { useEffect, useState } from 'react';
import { createMovie, fetchMovies } from './api/movies.js';
import MovieForm from './components/MovieForm.jsx';
import MovieList from './components/MovieList.jsx';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadMovies() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchMovies();
      setMovies(data);
    } catch (err) {
      setError(err.message || 'Failed to load movies.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  async function handleAddMovie(movieData) {
    setError('');
    try {
      const created = await createMovie(movieData);
      setMovies((prev) => [created, ...prev]);
    } catch (err) {
      setError(err.message || 'Failed to add movie.');
      throw err;
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Movie Watchlist</h1>
        <p className="subtitle">Track what you want to watch and rate your favorites.</p>
      </header>

      <main>
        <MovieForm onAdd={handleAddMovie} />

        {error && (
          <p className="error-banner" role="alert">
            {error}
          </p>
        )}

        {loading ? <p>Loading movies...</p> : <MovieList movies={movies} />}
      </main>
    </div>
  );
}

export default App;
