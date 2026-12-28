import { GENRES } from './MovieForm.jsx';

/**
 * Toolbar for searching, filtering, and sorting the movie watchlist.
 */
function FilterBar({
  search,
  onSearchChange,
  genre,
  onGenreChange,
  watched,
  onWatchedChange,
  sort,
  onSortChange,
  onClear,
  hasActiveFilters,
}) {
  return (
    <section className="filter-bar" aria-label="Search and filters">
      <div className="filter-search">
        <input
          type="search"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search movies by title"
        />
      </div>

      <div className="filter-controls">
        <select
          value={genre}
          onChange={(e) => onGenreChange(e.target.value)}
          aria-label="Filter by genre"
        >
          <option value="All">All genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select
          value={watched}
          onChange={(e) => onWatchedChange(e.target.value)}
          aria-label="Filter by watched status"
        >
          <option value="all">All status</option>
          <option value="false">To watch</option>
          <option value="true">Watched</option>
        </select>

        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort movies"
        >
          <option value="newest">Newest added</option>
          <option value="rating">Highest rated</option>
          <option value="title">Title (A–Z)</option>
          <option value="year">Release year</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-outline-purple btn-pill btn-sm"
            onClick={onClear}
          >
            Clear
          </button>
        )}
      </div>
    </section>
  );
}

export default FilterBar;
