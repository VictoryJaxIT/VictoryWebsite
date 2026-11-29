/** @edit-guide Shared inner-page hero layout. Titles/images live in config/pageHeroes.ts; homepage keeps its slideshow. */
import Image from "next/image";
export function PageHero({
  title,
  image,
  eyebrow,
  id,
}: {
  title: string;
  image?: string;
  eyebrow?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby="page-hero-title"
      className="tw:relative tw:isolate tw:flex tw:min-h-[440px] tw:items-end tw:overflow-hidden tw:bg-[#102c46] tw:px-5 tw:pb-14 tw:pt-40 tw:md:min-h-[560px] tw:md:px-6 tw:md:pb-20"
    >
      {image && (
        <Image
          src={image}
          alt=""
          fill
          unoptimized
          loading="eager"
          sizes="100vw"
          className="tw:-z-2 tw:object-cover tw:object-center"
        />
      )}
      <div className="tw:absolute tw:inset-0 tw:-z-1 tw:bg-[linear-gradient(180deg,#00000040,#00000080)]" />
      <div className="tw:mx-auto tw:w-full tw:max-w-victory">
        {eyebrow && (
          <p className="tw:mb-3 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-white tw:uppercase">
            {eyebrow}
          </p>
        )}
        <h1
          id="page-hero-title"
          className="tw:mb-0 tw:font-heading tw:break-words tw:text-5xl tw:leading-tight tw:text-white tw:md:text-7xl"
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
