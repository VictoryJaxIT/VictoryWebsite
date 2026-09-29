/** @edit-guide Local public-page photos and rounded artwork frames. Contain preserves complete poster text; photos use a shorter mobile crop. */
import Image from "next/image";
export function SectionPhoto({
  src,
  alt,
  contain = false,
}: {
  src: string;
  alt: string;
  contain?: boolean;
}) {
  const image = (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={900}
      unoptimized
      sizes="(max-width: 767px) 100vw, 560px"
      className={
        contain
          ? "tw:block tw:h-full tw:w-full tw:rounded-2xl tw:object-contain"
          : "tw:block tw:aspect-[5/3] tw:h-auto tw:w-full tw:rounded-[28px] tw:object-cover tw:md:aspect-[4/3]"
      }
    />
  );
  return contain ? (
    <div className="tw:aspect-video tw:overflow-hidden tw:rounded-[28px] tw:bg-white tw:p-3 tw:shadow-sm tw:md:p-4">
      {image}
    </div>
  ) : (
    image
  );
}
