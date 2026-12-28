import { useEffect } from 'react';

const SPARKLE_COLORS = ['#d8a8ff', '#9db4ff', '#b5e61d', '#ffffff'];

// Deterministic particle layout so bursts look rich without random re-renders
const PARTICLES = Array.from({ length: 56 }, (_, i) => {
  const angle = (i / 56) * Math.PI * 2 + (i % 3) * 0.17;
  const distance = 22 + ((i * 19) % 42); // vmin
  const startX = 50 + Math.cos(angle) * (4 + (i % 5) * 2);
  const startY = 46 + Math.sin(angle) * (4 + (i % 5) * 2);
  const dx = Math.cos(angle) * distance;
  const dy = Math.sin(angle) * distance;
  const size = 6 + (i % 4) * 3;
  const delay = (i % 7) * 45;
  const duration = 1050 + (i % 5) * 90;
  return {
    id: i,
    color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
    startX: `${startX.toFixed(1)}vw`,
    startY: `${startY.toFixed(1)}vh`,
    dx: `${dx.toFixed(1)}vw`,
    dy: `${dy.toFixed(1)}vh`,
    size: `${size}px`,
    delay: `${delay}ms`,
    duration: `${duration}ms`,
    isStar: i % 2 === 0,
  };
});

/**
 * Full-screen non-blocking glitter burst and centered spotlight modal for "Surprise me".
 */
function SurpriseOverlay({
  burstKey,
  movie,
  showModal,
  loading,
  onTryAnother,
  onClose,
}) {
  useEffect(() => {
    if (!showModal) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showModal, onClose]);

  return (
    <>
      {burstKey > 0 && (
        <div key={burstKey} className="glitter-layer" aria-hidden="true">
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className={`glitter-particle ${p.isStar ? 'is-star' : 'is-dot'}`}
              style={{
                '--start-x': p.startX,
                '--start-y': p.startY,
                '--dx': p.dx,
                '--dy': p.dy,
                '--size': p.size,
                '--delay': p.delay,
                '--duration': p.duration,
                '--sparkle-color': p.color,
              }}
            >
              {p.isStar ? '✦' : ''}
            </span>
          ))}
        </div>
      )}

      {showModal && movie && (
        <div
          className="surprise-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <section
            className="surprise-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Surprise movie pick"
          >
            <div className="surprise-modal-poster">
              {movie.posterUrl ? (
                <img
                  src={movie.posterUrl}
                  alt={`${movie.title} poster`}
                  className="movie-poster"
                />
              ) : (
                <div className="movie-poster-fallback poster-gradient-0" aria-hidden="true" />
              )}
            </div>

            <div className="surprise-modal-body">
              <span className="surprise-kicker">Tonight&apos;s Pick</span>
              <h2>{movie.title}</h2>
              <p className="surprise-modal-meta">
                {movie.genre} · {movie.year}
              </p>

              <div className="surprise-modal-actions">
                <button
                  type="button"
                  className="btn btn-gradient btn-pill"
                  onClick={onTryAnother}
                  disabled={loading}
                >
                  {loading ? 'Picking...' : 'Try another'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-purple btn-pill"
                  onClick={onClose}
                >
                  Close
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default SurpriseOverlay;
