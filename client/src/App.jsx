import { useEffect, useState } from 'react';
import { createMovie, deleteMovie, fetchMovies, updateMovie } from './api/movies.js';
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

  async function handleUpdateMovie(id, updates) {
    setError('');
    try {
      const updated = await updateMovie(id, updates);
      setMovies((prev) => prev.map((m) => (m._id === id ? updated : m)));
    } catch (err) {
      setError(err.message || 'Failed to update movie.');
    }
  }

  async function handleDeleteMovie(id) {
    setError('');
    try {
      await deleteMovie(id);
      setMovies((prev) => prev.filter((m) => m._id !== id));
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
        <MovieForm onAdd={handleAddMovie} />

        {error && (
          <p className="error-banner" role="alert">
            {error}
          </p>
        )}

        {loading ? (
          <p>Loading movies...</p>
        ) : (
          <MovieList
            movies={movies}
            onUpdate={handleUpdateMovie}
            onDelete={handleDeleteMovie}
          />
        )}
      </main>
    </div>
  );
}

export default App;
