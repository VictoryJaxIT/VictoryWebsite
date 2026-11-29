/**
 * @edit-guide
 * Shared local-image sizing and loading defaults. Edit image behavior here; choose page imagery in its feature composition or migration content.
 */
import Image from "next/image";
export function ResponsiveImage({
  src,
  alt = "",
  width = 1000,
  height = 700,
  priority = false,
}: {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 700px"
      loading={priority ? "eager" : "lazy"}
      unoptimized
      className="responsive-image tw:block tw:w-full tw:h-auto"
    />
  );
}
