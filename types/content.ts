/**
 * @edit-guide
 * Shared captured-content contracts. Keep ContentNode rendering and migration extraction aligned when adding or changing fields.
 */
export interface ContentNode {
  type: string;
  key?: string;
  anchor?: string;
  tag?: string;
  text?: string;
  src?: string;
  href?: string;
  alt?: string;
  title?: string;
  width?: number;
  height?: number | string;
  boxed?: boolean;
  hiddenDesktop?: boolean;
  hiddenTablet?: boolean;
  hiddenMobile?: boolean;
  children?: ContentNode[];
  items?: { title: string; children: ContentNode[] }[];
  fields?: string[];
}
export interface PublicPage {
  url: string;
  route: string;
  title: string;
  description: string;
  blocks: ContentNode[];
  status: string;
}
