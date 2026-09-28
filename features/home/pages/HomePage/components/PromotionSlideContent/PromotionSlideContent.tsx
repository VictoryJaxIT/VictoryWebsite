/**
 * @edit-guide
 * Featured-event and preschool slide content. Edit copy and destinations in
 * features/home/config/hero.ts; this component owns their shared presentation.
 */
import Image from "next/image";
import Link from "next/link";
import styles from "./PromotionSlideContent.module.css";

type Promotion = {
  title: string;
  eyebrow: string;
  description: string;
  detail?: string;
  secondaryLink?: string;
  secondaryLabel?: string;
  image: string;
  imageAlt: string;
  showArtwork?: boolean;
  link: string;
  linkLabel: string;
};

export function PromotionSlideContent({ promotion }: { promotion: Promotion }) {
  const linkContent = (
    <>
      {promotion.linkLabel} <span aria-hidden="true">→</span>
    </>
  );
  return (
    <div
      className={`${styles.promotion} ${promotion.showArtwork === false ? styles.textOnly : ""}`}
    >
      <div>
        <p className={styles.eyebrow}>{promotion.eyebrow}</p>
        <h2>{promotion.title}</h2>
        <p className={styles.description}>{promotion.description}</p>
        {promotion.detail && (
          <p className={styles.detail}>{promotion.detail}</p>
        )}
        {promotion.link.startsWith("/") ? (
          <Link className={styles.button} href={promotion.link}>
            {linkContent}
          </Link>
        ) : (
          <a className={styles.button} href={promotion.link}>
            {linkContent}
          </a>
        )}
        {promotion.secondaryLink && (
          <Link className={styles.secondary} href={promotion.secondaryLink}>
            {promotion.secondaryLabel}
          </Link>
        )}
      </div>
      {promotion.showArtwork !== false && (
        <Image
          className={styles.artwork}
          src={promotion.image}
          alt={promotion.imageAlt}
          width={1024}
          height={768}
          unoptimized
          sizes="(max-width: 767px) 90vw, 520px"
        />
      )}
    </div>
  );
}
