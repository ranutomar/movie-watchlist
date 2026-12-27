const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

/**
 * Send a JSON HTTP request to the backend API and return the parsed payload.
 */
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
}

/**
 * Fetch movies from the watchlist API with optional search, filter, and sort params.
 */
export function fetchMovies({ q = '', genre = 'All', watched = 'all', sort = 'newest' } = {}) {
  const params = new URLSearchParams();
  if (q.trim()) params.set('q', q.trim());
  if (genre && genre !== 'All') params.set('genre', genre);
  if (watched === 'true' || watched === 'false') params.set('watched', watched);
  if (sort && sort !== 'newest') params.set('sort', sort);

  const queryString = params.toString();
  return request(`/api/movies${queryString ? `?${queryString}` : ''}`);
}

/**
 * Create a new movie in the watchlist.
 */
export function createMovie(movieData) {
  return request('/api/movies', {
    method: 'POST',
    body: JSON.stringify(movieData),
  });
}

/**
 * Update fields on an existing movie.
 */
export function updateMovie(id, updates) {
  return request(`/api/movies/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

/**
 * Delete a movie from the watchlist.
 */
export function deleteMovie(id) {
  return request(`/api/movies/${id}`, {
    method: 'DELETE',
  });
}
