/** @edit-guide Semantic article copy and integrations for modern pages. No captured CSS selectors or legacy runtime. Page content stays in feature config folders. */
import { createElement } from "react";
import type { ContentNode } from "@/types/content";
import { SiteLink } from "@/components/navigation/SiteLink";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { MediaPlayer } from "@/components/media/MediaPlayer";
import { ActionLink } from "@/components/content/ActionLink";
import { EditorialContent } from "@/components/content/EditorialContent";
const allowed = new Set([
  "div",
  "article",
  "p",
  "span",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "br",
  "ul",
  "ol",
  "li",
  "h2",
  "h3",
  "h4",
  "h5",
  "blockquote",
  "table",
  "thead",
  "tbody",
  "tr",
  "td",
  "th",
  "details",
  "summary",
  "time",
]);
const typography: Record<string, string> = {
  div: "tw:[&>span+span]:ml-3",
  p: "tw:mb-4 tw:leading-relaxed tw:last:mb-0",
  h2: "tw:mb-4 tw:mt-7 tw:font-heading tw:text-3xl tw:leading-tight",
  h3: "tw:mb-3 tw:mt-5 tw:font-heading tw:text-2xl tw:leading-tight",
  h4: "tw:mb-3 tw:font-heading tw:text-xl",
  ul: "tw:my-4 tw:space-y-2 tw:pl-6",
  ol: "tw:my-4 tw:space-y-2 tw:pl-6",
  blockquote:
    "tw:my-6 tw:border-l-4 tw:border-victory-gold tw:pl-5 tw:font-heading tw:text-2xl",
  table:
    "tw:my-5 tw:block tw:max-w-full tw:overflow-x-auto tw:border-collapse tw:text-base",
  td: "tw:border tw:border-black/15 tw:p-3",
  th: "tw:border tw:border-black/15 tw:p-3",
  article:
    "tw:min-w-0 tw:rounded-[28px] tw:bg-victory-mist tw:p-5 tw:md:p-7 tw:[&_img]:max-h-64 tw:[&_img]:object-contain tw:[&_h3_a]:text-victory-ink",
  summary: "tw:cursor-pointer tw:font-semibold",
  time: "tw:text-sm tw:text-victory-blue",
};
export function EditorialNode({ node }: { node: ContentNode }) {
  const children = <EditorialContent nodes={node.children || []} />;
  const visibility = [
    node.hiddenDesktop ? "tw:lg:hidden" : "",
    node.hiddenTablet ? "tw:md:max-lg:hidden" : "",
    node.hiddenMobile ? "tw:max-md:hidden" : "",
  ].join(" ");
  switch (node.type) {
    case "text":
      return node.text;
    case "spacer":
    case "icon":
      return null;
    case "divider":
      return (
        <hr className="tw:my-6 tw:border-0 tw:border-t tw:border-black/15" />
      );
    case "heading":
      return (
        <h3
          id={node.anchor}
          className="tw:mb-4 tw:mt-6 tw:font-heading tw:text-3xl tw:leading-tight"
        >
          {children}
        </h3>
      );
    case "button":
      return (
        <div id={node.anchor} className="tw:my-3 tw:inline-flex tw:mr-4">
          <ActionLink
            href={node.href === "#" ? "/contact/" : node.href || "/contact/"}
          >
            {node.href === "#" ? "Contact Us for Details" : node.text}
          </ActionLink>
        </div>
      );
    case "image": {
      const img = (
        <ResponsiveImage
          src={node.src || ""}
          alt={node.alt || ""}
          width={node.width}
          height={Number(node.height) || 700}
        />
      );
      return (
        <div
          id={node.anchor}
          className={
            "tw:my-5 tw:overflow-hidden tw:rounded-[28px] tw:[&_img]:max-h-[600px] tw:[&_img]:object-contain " +
            visibility
          }
        >
          {node.href ? <SiteLink href={node.href}>{img}</SiteLink> : img}
        </div>
      );
    }
    case "audio":
      return node.src ? <MediaPlayer src={node.src} /> : null;
    case "video":
      return (
        <video
          id={node.anchor}
          className="tw:my-5 tw:w-full tw:rounded-[28px]"
          src={node.src}
          controls
          preload="none"
        />
      );
    case "accordion":
      return (
        <div id={node.anchor} className="tw:space-y-3">
          {node.items?.map((item, i) => (
            <details
              key={i}
              className="tw:rounded-2xl tw:bg-victory-mist tw:p-5"
            >
              <summary className="tw:cursor-pointer tw:font-semibold tw:text-victory-ink">
                {item.title}
              </summary>
              <div className="tw:pt-4">
                <EditorialContent nodes={item.children} />
              </div>
            </details>
          ))}
        </div>
      );
    case "calendar":
      return (
        <div id={node.anchor}>
          {node.items?.map((item, i) => (
            <div
              key={i}
              className={
                item.title === "Agenda"
                  ? "tw:md:hidden"
                  : "tw:hidden tw:md:block"
              }
            >
              <EditorialContent nodes={item.children} />
            </div>
          ))}
        </div>
      );
    case "embed":
      return node.src ? (
        <div id={node.anchor} className={"tw:my-4 tw:min-w-0 " + visibility}>
          <iframe
            src={node.src}
            title={node.title || "Embedded content"}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className={
              "tw:block tw:w-full tw:rounded-2xl " +
              (/calendar/.test(node.src)
                ? "tw:h-[650px]"
                : /youtube|vimeo/.test(node.src)
                  ? "tw:aspect-video"
                  : "tw:h-[450px]")
            }
          />
          <a
            href={node.src}
            className="tw:mt-2 tw:inline-block tw:text-sm tw:text-victory-blue tw:underline"
          >
            Open {node.title || "embedded content"} in a new page
          </a>
        </div>
      ) : null;
    case "document":
      return (
        <div id={node.anchor} className="tw:my-5">
          <ActionLink href={node.src!}>
            Download {node.title || "Document"}
          </ActionLink>
          <details className="tw:mt-4">
            <summary className="tw:cursor-pointer tw:text-victory-blue">
              Preview document
            </summary>
            <iframe
              src={node.src}
              title={node.title || "Document preview"}
              loading="lazy"
              className="tw:mt-4 tw:h-[650px] tw:w-full tw:rounded-2xl"
            />
          </details>
        </div>
      );
    case "form-link":
      return (
        <div
          id={node.anchor}
          className="tw:my-5 tw:rounded-[28px] tw:bg-victory-mist tw:p-6"
        >
          <p className="tw:mb-4">
            Complete this form on the current Victory website, or contact us for
            help.
          </p>
          <ActionLink href={node.href!}>{node.text || "Open Form"}</ActionLink>
          <span className="tw:ml-4">
            <ActionLink href="/contact/" secondary compact>
              Contact Us
            </ActionLink>
          </span>
        </div>
      );
    case "rich": {
      if (node.tag === "a")
        return (
          <SiteLink
            id={node.anchor}
            href={node.href === "#" ? "/contact/" : node.href || "/contact/"}
            className="tw:text-victory-blue tw:underline tw:underline-offset-4 tw:[overflow-wrap:anywhere]"
          >
            {children}
          </SiteLink>
        );
      if (node.tag === "br") return <br />;
      const tag =
        node.tag === "h1"
          ? "h2"
          : allowed.has(node.tag || "")
            ? node.tag!
            : "span";
      return createElement(
        tag,
        { id: node.anchor, className: typography[tag] },
        children,
      );
    }
    default:
      return (
        <div
          id={node.anchor}
          className={"tw:min-w-0 tw:empty:hidden " + visibility}
        >
          {children}
        </div>
      );
  }
}
