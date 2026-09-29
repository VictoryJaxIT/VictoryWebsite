/** @edit-guide Consistent local homepage photos. Use contain for artwork so titles and dates are not cropped. */
import Image from "next/image";
export function HomePhoto({
  src,
  alt,
  contain = false,
}: {
  src: string;
  alt: string;
  contain?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={900}
      unoptimized
      sizes="(max-width: 767px) 100vw, 560px"
      className={
        "tw:block tw:aspect-[4/3] tw:h-auto tw:w-full tw:rounded-[28px] " +
        (contain ? "tw:object-contain" : "tw:object-cover")
      }
    />
  );
}
