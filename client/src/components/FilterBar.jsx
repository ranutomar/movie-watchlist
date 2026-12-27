/**
 * Toolbar for searching, filtering, and sorting the movie watchlist.
 */
function FilterBar({ search, onSearchChange }) {
  return (
    <section className="filter-bar" aria-label="Search and filters">
      <div className="filter-search">
        <input
          type="search"
          placeholder="Search movies by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search movies by title"
        />
      </div>
    </section>
  );
}

export default FilterBar;
