/** @edit-guide Tailwind presentation for migrated node types. Keep captured b-* hooks so page-specific reference styling can override these defaults. */
export const nodeStyles: Record<string, string> = {
  heading: "tw:min-w-0",
  button: "tw:min-w-0 tw:shrink-0",
  image: "tw:min-w-0 tw:[&_img]:m-auto",
  content:
    "tw:min-w-0 tw:empty:hidden tw:[&_span]:max-w-full tw:[&_table]:border-collapse tw:[&_table]:w-full tw:[&_td]:p-[10px] tw:[&_th]:p-[10px] tw:[&_td]:border tw:[&_th]:border tw:[&_td]:border-solid tw:[&_th]:border-solid tw:[&_td]:border-[#ccc] tw:[&_th]:border-[#ccc] tw:[&_ul]:mt-0 tw:[&_li]:mb-2 tw:[&_a]:[overflow-wrap:anywhere] tw:[&_audio]:w-full tw:[&_video]:w-full tw:max-md:[&_table]:block tw:max-md:[&_table]:overflow-auto tw:[&_article]:bg-[#f2f2f2] tw:[&_article]:rounded-3xl tw:[&_article]:p-6 tw:[&_article]:mb-6 tw:[&_article_img]:max-h-[360px] tw:[&_article_img]:object-cover tw:[&_article_h3]:my-5 tw:[&_article_h3]:mx-0 tw:[&_audio]:my-5 tw:[&_audio]:mx-0",
  accordion:
    "tw:[&_details]:border-b tw:[&_details]:border-solid tw:[&_details]:border-[#bbb] tw:[&_details]:border-x-0 tw:[&_details]:border-t-0 tw:[&_details]:py-[18px] tw:[&_summary]:text-[20px] tw:md:[&_summary]:text-[24px] tw:[&_summary]:font-semibold tw:[&_summary]:text-victory-blue",
  divider:
    "tw:border-0 tw:border-t tw:border-solid tw:border-[#bfbfbf] tw:w-full",
  "form-link": "tw:bg-[#f2f2f2] tw:p-6 tw:rounded-[20px]",
  calendar: "tw:w-full tw:max-w-full tw:min-w-0 tw:h-auto",
};
// Captured page corrections: wrapping prevents overflow on narrow screens.
export const nodeOverrides: Record<string, string> = {
  "p5766-4739efa": "tw:max-md:[&&]:flex-wrap",
  "p4751-b9fde08": "tw:max-md:[&&]:flex-wrap",
  "p4751-ebad99b": "tw:max-md:[&&]:flex-wrap",
  "p4751-f18f9c2": "tw:max-md:[&&]:flex-wrap",
  "p4751-71d018a": "tw:max-md:[&&]:flex-wrap",
  "p6293-4afbcd6": "tw:max-md:[&&]:flex-col",
};
