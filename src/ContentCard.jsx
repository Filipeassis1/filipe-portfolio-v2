import Icon from "./Icon.jsx";
import { RevealItem } from "./Reveal.jsx";

/** Shared Tool/Item contract: project, experience, or education content. */
export default function ContentCard({ title, description, metadata, icon, iconClass = "", href, plain = false }) {
  const hasLogo = Boolean(icon);
  const className = `content-card${hasLogo ? "" : " content-card--no-logo"}`;

  const content = (
    <>
      <span className="content-card__row">
        {hasLogo && (
          <span className={`content-card__logo ${iconClass}`} aria-hidden="true">
            <img src={icon} alt="" />
          </span>
        )}
        <span className="content-card__content">
          <span className="content-card__title">{title}</span>
          {description && <span className="content-card__description">{description}</span>}
        </span>
      </span>
      {(metadata || href) && (
        <span className="content-card__footer">
          <span className="content-card__metadata">{metadata}</span>
          <span className="content-card__arrow" aria-hidden="true"><Icon name="arrow-up-right" size={20} /></span>
        </span>
      )}
    </>
  );

  // `plain` skips the scroll reveal, for lists that already animate as a whole panel.
  if (plain) {
    const Tag = href ? "a" : "article";
    return <Tag className={className} href={href}>{content}</Tag>;
  }

  return (
    <RevealItem as={href ? "a" : "article"} className={className} href={href}>
      {content}
    </RevealItem>
  );
}
