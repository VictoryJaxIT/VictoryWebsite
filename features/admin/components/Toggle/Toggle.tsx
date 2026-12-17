/**
 * @edit-guide
 * On/off switch used for showing or hiding slides and the announcement banner.
 */
export function Toggle({
  checked,
  onChange,
  label,
  showLabel = true,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  showLabel?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={showLabel ? undefined : label}
      onClick={() => onChange(!checked)}
      className="tw:inline-flex tw:items-center tw:gap-2 tw:border-0 tw:bg-transparent tw:p-0 tw:text-[13px] tw:font-semibold tw:text-[#2c3a44]"
    >
      <span
        aria-hidden="true"
        className={`tw:relative tw:inline-block tw:h-[22px] tw:w-[40px] tw:shrink-0 tw:rounded-full tw:transition-colors ${checked ? "tw:bg-[#2f7d4a]" : "tw:bg-[#c9c2b5]"}`}
      >
        <span
          className={`tw:absolute tw:top-[3px] tw:size-4 tw:rounded-full tw:bg-white tw:shadow tw:transition-[left] ${checked ? "tw:left-[21px]" : "tw:left-[3px]"}`}
        />
      </span>
      {showLabel && <span>{label}</span>}
    </button>
  );
}
