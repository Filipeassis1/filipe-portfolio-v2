import { coverProps } from "./CaseLayout.jsx";
import SelectionFrame from "./SelectionFrame.jsx";

// The whole cover is the link. Copy sits below it and is not part of the link.
export default function FeaturedProject({ title, description, tags, href, cover, coverAlt, width = 1200, height = 440, first = false, compact = false }) {
  return (
    <article className={`featured-project${compact ? " featured-project--compact" : ""}`}>
      <a className="featured-cover" href={href}>
        <span className="featured-cover__media">
          <img
            {...coverProps(cover, width, height, compact ? 50 : 100)}
            fetchPriority={first ? "high" : "auto"}
            alt={coverAlt}
            width={width}
            height={height}
            loading={first ? "eager" : "lazy"}
          />
        </span>
        <SelectionFrame />
      </a>
      <div className="featured-project__copy">
        <div>
          <h3>{title}</h3>
          <p className="featured-project__tags">{tags.join(" · ")}</p>
        </div>
        <p>{description}</p>
      </div>
    </article>
  );
}
