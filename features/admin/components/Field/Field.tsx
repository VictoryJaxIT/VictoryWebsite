/**
 * @edit-guide
 * Labelled form field for dashboard editors: a text input, multi-line text or any custom control.
 */
import { useId, type ReactNode } from "react";
import { ui } from "../../lib/ui";

type Props = {
  label: string;
  hint?: ReactNode;
  value?: string;
  onChange?: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
  type?: string;
  maxLength?: number;
  required?: boolean;
  className?: string;
  children?: (id: string) => ReactNode;
};

export function Field({
  label,
  hint,
  value,
  onChange,
  multiline,
  placeholder,
  type = "text",
  maxLength,
  required,
  className = "",
  children,
}: Props) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label className={ui.label} htmlFor={id}>
        {label}
        {required && <span className="tw:text-[#a3281a]"> *</span>}
      </label>
      {children ? (
        children(id)
      ) : multiline ? (
        <textarea
          id={id}
          className={ui.input + " tw:min-h-[84px] tw:resize-y"}
          value={value}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-describedby={hintId}
          onChange={(event) => onChange?.(event.target.value)}
        />
      ) : (
        <input
          id={id}
          className={ui.input}
          type={type}
          value={value}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-describedby={hintId}
          onChange={(event) => onChange?.(event.target.value)}
        />
      )}
      {hint && (
        <p id={hintId} className={ui.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}
