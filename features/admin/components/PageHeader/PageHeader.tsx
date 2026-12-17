/**
 * @edit-guide
 * Title, description and optional actions at the top of each dashboard page.
 */
import type { ReactNode } from "react";
import { ui } from "../../lib/ui";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="tw:mb-8 tw:flex tw:flex-wrap tw:items-end tw:justify-between tw:gap-4">
      <div>
        <h1 className={ui.pageTitle}>{title}</h1>
        {description && <p className={ui.lead}>{description}</p>}
      </div>
      {actions && (
        <div className="tw:flex tw:flex-wrap tw:gap-2">{actions}</div>
      )}
    </header>
  );
}
