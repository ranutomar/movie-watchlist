/**
 * Full-bleed Letterboxd-inspired hero banner shared by the login and main pages.
 */
function HeroBanner({
  imageSrc,
  imageAlt,
  imagePosition = 'center center',
  caption,
  headlineLines,
  navActions,
}) {
  return (
    <header className="hero-banner">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="hero-banner-img"
        style={{ objectPosition: imagePosition }}
      />
      <div className="hero-banner-fade" aria-hidden="true" />

      <nav className="hero-navbar" aria-label="Primary navigation">
        <span className="hero-brand">Movie Watchlist</span>
        {navActions && <div className="hero-nav-actions">{navActions}</div>}
      </nav>

      {caption && <span className="hero-vertical-caption">{caption}</span>}

      <div className="hero-headline-wrap">
        <h1 className="hero-headline">
          {headlineLines.map((line, i) => (
            <span key={i} className="hero-headline-line">
              {line}
            </span>
          ))}
        </h1>
      </div>
    </header>
  );
}

export default HeroBanner;
