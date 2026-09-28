/** @edit-guide Accessible slide selection and pause controls. Visual rules: SlideshowControls.module.css. */
import styles from "./SlideshowControls.module.css";

export function SlideshowControls({
  titles,
  active,
  paused,
  rotationDisabled,
  onSelect,
  onTogglePause,
}: {
  titles: readonly string[];
  active: number;
  paused: boolean;
  rotationDisabled: boolean;
  onSelect: (index: number) => void;
  onTogglePause: () => void;
}) {
  return (
    <div className={styles.controls} aria-label="Slideshow controls">
      <button
        type="button"
        onClick={onTogglePause}
        disabled={rotationDisabled}
        aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
        title={
          rotationDisabled
            ? "Automatic rotation is disabled while playing video or using reduced motion"
            : undefined
        }
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => onSelect(active - 1)}
      >
        ←
      </button>
      <div className={styles.dots}>
        {titles.map((title, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Show slide ${index + 1}: ${title}`}
            aria-current={active === index ? "true" : undefined}
            aria-controls={`home-slide-${index + 1}`}
            onClick={() => onSelect(index)}
          >
            <span />
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => onSelect(active + 1)}
      >
        →
      </button>
      <span className={styles.count} aria-hidden="true">
        0{active + 1} / 0{titles.length}
      </span>
    </div>
  );
}
