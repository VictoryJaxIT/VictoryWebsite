/** @edit-guide Accessible slide selection and pause controls. Tailwind layout lives here; crossfade behavior remains in HeroSlideshow. */
const controlButton =
  "tw:grid tw:h-11 tw:shrink-0 tw:place-items-center tw:rounded-full tw:border-0 tw:bg-transparent tw:p-0 tw:text-xl tw:text-white tw:enabled:hover:bg-white/10 tw:disabled:cursor-default tw:disabled:opacity-60";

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
    <div
      className="tw:absolute tw:bottom-6 tw:left-1/2 tw:z-2 tw:flex tw:max-w-[calc(100%-24px)] tw:-translate-x-1/2 tw:items-center tw:gap-[6px] tw:rounded-[36px] tw:border tw:border-solid tw:border-white/25 tw:bg-[#0a2633bf] tw:px-[14px] tw:py-[3px] tw:max-[400px]:gap-[2px] tw:max-[360px]:gap-0 tw:max-[360px]:px-2"
      aria-label="Slideshow controls"
    >
      <button
        className={controlButton + " tw:w-11"}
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
        className={controlButton + " tw:w-11"}
        type="button"
        aria-label="Previous slide"
        onClick={() => onSelect(active - 1)}
      >
        ←
      </button>
      <div className="tw:flex">
        {titles.map((title, index) => (
          <button
            className={controlButton + " tw:w-9 tw:max-[360px]:w-7"}
            key={title}
            type="button"
            aria-label={`Show slide ${index + 1}: ${title}`}
            aria-current={active === index ? "true" : undefined}
            aria-controls={`home-slide-${index + 1}`}
            onClick={() => onSelect(index)}
          >
            <span
              className={
                "tw:h-[9px] tw:rounded-full " +
                (active === index
                  ? "tw:w-[22px] tw:bg-victory-gold"
                  : "tw:w-[9px] tw:bg-white/45")
              }
            />
          </button>
        ))}
      </div>
      <button
        className={controlButton + " tw:w-11"}
        type="button"
        aria-label="Next slide"
        onClick={() => onSelect(active + 1)}
      >
        →
      </button>
      <span
        className="tw:ml-2 tw:text-xs tw:whitespace-nowrap tw:text-white tw:max-[400px]:hidden"
        aria-hidden="true"
      >
        0{active + 1} / 0{titles.length}
      </span>
    </div>
  );
}
