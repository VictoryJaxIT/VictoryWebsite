/** @edit-guide Semantic content list. Per-node styling and integrations live in EditorialNode. */
import type { ContentNode } from "@/types/content";
import { EditorialNode } from "@/components/content/EditorialNode";
export function EditorialContent({ nodes }: { nodes: ContentNode[] }) {
  return (
    <>
      {nodes.map((node, index) => (
        <EditorialNode key={node.key || index} node={node} />
      ))}
    </>
  );
}
