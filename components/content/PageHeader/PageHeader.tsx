/**
 * @edit-guide
 * Shared fallback heading for pages without a captured hero. Edit markup here and heading appearance in PageHeader.css.
 */
export function PageHeader({ title }: { title: string }) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
    </div>
  );
}
