import React from "react";
import { Link } from "react-router-dom";
import { handleImgError } from "../utils";

interface CardProps {
  id: string;
  image: string;
  title: string;
  description: string;
  genres: string[];
  chapter?: number;
  catalog?: boolean;
  priority?: boolean;
}

const Card: React.FC<CardProps> = ({ id, image, title, genres, chapter, catalog, priority }) => {
  const Title = catalog ? "h2" : "h3";
  return (
    <article className="card__article">
      <img
        src={image}
        alt={title}
        className="card__img"
        data-novel-id={id}
        onError={handleImgError}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
      <div className="card__data">
        <Title className="card__title">
          <Link to={`/novel/${id}`} className="card__button" aria-label={`Read ${title}`}>
            {title}
          </Link>
        </Title>
        <span className="card__description">{genres.join(", ")}</span>
        {chapter && (
          <Link className="resume-link" to={`/novel/${id}/chapter/${chapter}`}>
            Resume chapter {chapter}
          </Link>
        )}
      </div>
    </article>
  );
};

export default Card;
