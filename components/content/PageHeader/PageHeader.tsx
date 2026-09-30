/**
 * @edit-guide
 * Shared fallback heading for pages without a captured hero. Edit markup here and Tailwind heading appearance here.
 */
export function PageHeader({ title }: { title: string }) {
  return (
    <div className="page-header tw:bg-[#526674] tw:px-5 tw:pt-[180px] tw:pb-[65px] tw:text-center">
      <h1 className="tw:text-white tw:max-md:text-[44px]">{title}</h1>
    </div>
  );
}
