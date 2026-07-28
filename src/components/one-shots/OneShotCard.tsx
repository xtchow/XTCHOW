import { OneShot, oneShotStatusLabels } from "@/types/oneShot";
import { Tag } from "@/components/ui/Tag";
import "./OneShotCard.scss";

interface OneShotCardProps {
  oneShot: OneShot;
}

export function OneShotCard({ oneShot }: OneShotCardProps) {
  const isInProgress = oneShot.status === "in-progress";

  return (
    <article
      className={`one-shot-card ${isInProgress ? "one-shot-card--in-progress" : ""}`}
    >
      <div className="one-shot-card__media">
        {oneShot.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="one-shot-card__image"
            src={oneShot.thumbnail}
            alt={`${oneShot.title} screenshot`}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="one-shot-card__placeholder">
            <span className="one-shot-card__placeholder-text">
              {isInProgress ? "Coming soon" : "No preview yet"}
            </span>
          </div>
        )}
      </div>

      <div className="one-shot-card__body">
        <header className="one-shot-card__header">
          <h3 className="one-shot-card__title">
            {oneShot.links.live ? (
              <a
                className="one-shot-card__link"
                href={oneShot.links.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                {oneShot.title}
              </a>
            ) : (
              oneShot.title
            )}
          </h3>
          <span className="one-shot-card__status">
            {oneShotStatusLabels[oneShot.status]}
          </span>
        </header>

        {oneShot.tagline && (
          <p className="one-shot-card__description">{oneShot.tagline}</p>
        )}

        {oneShot.techStack.length > 0 && (
          <div className="one-shot-card__tags">
            {oneShot.techStack.slice(0, 4).map((tech) => (
              <Tag key={tech} label={tech} variant="tech" />
            ))}
            {oneShot.techStack.length > 4 && (
              <Tag label={`+${oneShot.techStack.length - 4}`} variant="tech" />
            )}
          </div>
        )}

        {oneShot.links.github && (
          <div className="one-shot-card__links">
            <a
              href={oneShot.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
