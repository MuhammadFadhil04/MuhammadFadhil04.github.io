const snowflakes = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 29) % 101}%`,
  size: `${4 + (index % 4) * 1.4}px`,
  delay: `-${(index % 12) * 0.8}s`,
  duration: `${8 + (index % 7)}s`,
  opacity: 0.24 + (index % 5) * 0.1,
  drift: `${((index % 5) - 2) * 28}px`,
}));

/**
 * Renders subtle static aurora lighting, grid texture, and GPU-composited 36-flake snowfall.
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="aurora-grid" />
      <div className="aurora-orb orb-primary" />
      <div className="aurora-orb orb-secondary" />

      <div className="snowfall">
        {snowflakes.map((flake, index) => (
          <span
            className="snowflake"
            key={index}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              "--snow-drift": flake.drift,
            }}
          />
        ))}
      </div>
    </div>
  );
}
