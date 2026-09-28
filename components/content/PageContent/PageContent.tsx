/**
 * @edit-guide
 * Shared list rendering for captured page blocks. Per-node behavior belongs in ContentNode; page-specific composition belongs in features/.
 */
import type { ContentNode as ContentNodeData } from "@/types/content";
import { ContentNode } from "@/components/content/ContentNode";
export function PageContent({ nodes }: { nodes: ContentNodeData[] }) {
  return (
    <>
      {nodes.map((node, index) => (
        <ContentNode key={node.key || index} node={node} />
      ))}
    </>
  );
}
