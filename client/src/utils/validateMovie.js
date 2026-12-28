export const MIN_YEAR = 1888;
export const MAX_YEAR = new Date().getFullYear() + 5;

/**
 * Validate movie form fields and return a map of field -> error message.
 */
export function validateMovieFields({ title, genre, year, posterUrl, notes }) {
  const errors = {};
  const trimmedTitle = (title || '').trim();

  if (!trimmedTitle) {
    errors.title = 'Please enter a movie title.';
  } else if (trimmedTitle.length > 120) {
    errors.title = 'Title must be 120 characters or fewer.';
  }

  if (!genre || !genre.trim()) {
    errors.genre = 'Please select a genre.';
  }

  const numericYear = Number(year);
  if (!year && year !== 0) {
    errors.year = 'Please enter a release year.';
  } else if (!Number.isInteger(numericYear) || numericYear < MIN_YEAR || numericYear > MAX_YEAR) {
    errors.year = `Year must be between ${MIN_YEAR} and ${MAX_YEAR}.`;
  }

  const trimmedPoster = (posterUrl || '').trim();
  if (trimmedPoster && !/^https?:\/\/.+/i.test(trimmedPoster)) {
    errors.posterUrl = 'Poster URL must start with http:// or https://.';
  }

  const trimmedNotes = (notes || '').trim();
  if (trimmedNotes.length > 1000) {
    errors.notes = 'Review notes must be 1000 characters or fewer.';
  }

  return errors;
}
