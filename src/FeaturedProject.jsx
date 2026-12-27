import { coverProps } from "./CaseLayout.jsx";
import SelectionFrame from "./SelectionFrame.jsx";

// The whole cover is the link. Copy sits below it and is not part of the link.
export default function FeaturedProject({ title, description, tags, href, cover, coverAlt, first = false }) {
  return (
    <article className="featured-project">
      <a className="featured-cover" href={href}>
        <span className="featured-cover__media">
          <img
            {...coverProps(cover, 1200, 440, 60)}
            fetchPriority={first ? "high" : "auto"}
            alt={coverAlt}
            width="1200"
            height="440"
          />
        </span>
        <SelectionFrame />
      </a>
      <div className="featured-project__copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="featured-project__tags">{tags.join(" · ")}</p>
      </div>
    </article>
  );
}
