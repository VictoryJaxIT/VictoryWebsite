/**
 * @edit-guide
 * Shared renderer for captured content-node types. Edit a node type here only when every page using that type should change; page-only compositions belong in features/.
 */
import { nodeStyles, nodeOverrides } from "./nodeStyles";
import { createElement } from "react";
import type { ContentNode as ContentNodeData } from "@/types/content";
import { ContentSection } from "@/components/content/ContentSection";
import { Hero } from "@/components/content/Hero";
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { MediaPlayer } from "@/components/media/MediaPlayer";
// SEMANTIC MARKUP: extend this allowlist with the extractor, never raw source HTML.
const allowedTags = new Set([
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
  "h1",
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
export function ContentNode({ node }: { node: ContentNodeData }) {
  const children = renderNodes(node.children || []);
  // Stable captured IDs connect nodes to generated visual declarations.
  const className = [
    node.key ? `b-${node.key}` : "",
    `block-${node.type}`,
    nodeStyles[node.type] || "",
    nodeOverrides[node.key || ""] || "",
    node.hiddenDesktop ? "hide-desktop" : "",
    node.hiddenTablet ? "hide-tablet" : "",
    node.hiddenMobile ? "hide-mobile" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const props = { className, id: node.anchor };
  switch (node.type) {
    case "text":
      return node.text;
    case "section":
      return (
        <ContentSection {...props} boxed={node.boxed}>
          {children}
        </ContentSection>
      );
    case "hero":
      return <Hero {...props}>{children}</Hero>;
    case "heading":
      return (
        <div {...props}>
          {createElement(
            allowedTags.has(node.tag || "") ? node.tag! : "h2",
            { className: "title tw:m-0" },
            children,
          )}
        </div>
      );
    case "button":
      return (
        <div {...props}>
          <CallToAction href={node.href || "#"}>{node.text}</CallToAction>
        </div>
      );
    case "image": {
      const img = (
        <ResponsiveImage
          src={node.src || ""}
          alt={node.alt}
          width={node.width}
          height={Number(node.height) || 700}
        />
      );
      return (
        <div {...props}>
          {node.href ? <SiteLink href={node.href}>{img}</SiteLink> : img}
        </div>
      );
    }
    case "accordion":
      return (
        <div {...props}>
          {node.items?.map((item, i) => (
            <details key={i}>
              <summary>{item.title}</summary>
              <div className="accordion-content tw:py-5">
                {renderNodes(item.children)}
              </div>
            </details>
          ))}
        </div>
      );
    // INTEGRATIONS: provider URLs remain external; do not mirror their runtimes.
    case "embed":
      return node.src ? (
        <div
          className={`embed tw:w-full tw:my-4 ${/calendar/.test(node.src) ? "calendar-embed" : ""}`}
        >
          <iframe
            className={
              /calendar/.test(node.src)
                ? "tw:block tw:min-h-[600px]"
                : "tw:block tw:min-h-[240px] tw:md:min-h-[350px]"
            }
            src={node.src}
            title={node.title || "Embedded content"}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            style={{
              height: node.height ? Number(node.height) || 600 : undefined,
            }}
          />
          <a
            className="embed-fallback tw:block tw:text-[14px] tw:mt-2"
            href={node.src}
          >
            Open {node.title || "embedded content"} in a new page
          </a>
        </div>
      ) : null;
    case "audio":
      return node.src ? <MediaPlayer src={node.src} /> : null;
    case "document":
      return (
        <div {...props}>
          <iframe
            className="document-viewer tw:h-[720px] tw:block tw:mb-5"
            src={node.src}
            title={node.title}
            loading="lazy"
          />
          <CallToAction href={node.src!}>Download {node.title}</CallToAction>
        </div>
      );
    case "calendar":
      return (
        <div {...props}>
          {node.items?.map((item, i) => (
            <div
              key={i}
              className={
                item.title === "Agenda"
                  ? "calendar-mobile tw:block tw:md:hidden"
                  : "calendar-desktop tw:hidden tw:md:block"
              }
            >
              {renderNodes(item.children)}
            </div>
          ))}
        </div>
      );
    case "video":
      return node.src ? <video controls preload="none" src={node.src} /> : null;
    // LEGACY FORMS: public fallback only; replace handling before domain cutover.
    case "form-link":
      return (
        <div {...props}>
          <p>Complete this form on Victory’s website.</p>
          <CallToAction href={node.href!}>
            {node.text || "Open form"}
          </CallToAction>
        </div>
      );
    case "rich":
      return node.tag === "br" ? (
        <br />
      ) : node.tag === "a" ? (
        <SiteLink href={node.href || "#"} id={node.anchor}>
          {children}
        </SiteLink>
      ) : (
        createElement(
          allowedTags.has(node.tag || "") ? node.tag! : "span",
          { id: node.anchor },
          children,
        )
      );
    case "spacer":
      return <div {...props} aria-hidden="true" />;
    case "divider":
      return <hr {...props} />;
    case "icon":
      return null;
    default:
      return <div {...props}>{children}</div>;
  }
}

function renderNodes(nodes: ContentNodeData[]) {
  return nodes.map((node, index) => (
    <ContentNode key={node.key || index} node={node} />
  ));
}
