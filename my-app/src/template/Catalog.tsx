import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "./card";
import { getGenres, type NovelGenres } from "../utils";
import "./catalog.css";

interface Novel extends NovelGenres {
  novel_id?: string;
  novelId?: string;
  novel_name?: string;
  novelName?: string;
  novel_img_link?: string;
  novelImgLink?: string;
  imageLink?: string;
  intro: string;
}

export type CatalogState = Novel[] | "loading" | "error";

interface CatalogProps {
  title: string;
  results: CatalogState;
  emptyText: string;
  query?: string;
  genres?: string[];
}

const Catalog: React.FC<CatalogProps> = ({ title, results, emptyText, query, genres }) => {
  const navigate = useNavigate();
  const novels = Array.isArray(results) ? results : [];

  return (
    <div className="wrap catalog">
      <div className="catalog-heading">
        <h1>{title}{query && <> for “<bdi>{query}</bdi>”</>}</h1>
        <button type="button" className="button secondary" onClick={() => navigate("/")}>
          Back
        </button>
        <div className="catalog-summary">
          <span role="status">
            {results === "loading" && "Loading novels…"}
            {Array.isArray(results) && `${novels.length} ${novels.length === 1 ? "novel" : "novels"}`}
          </span>
          {genres?.map((genre) => <span className="catalog-genre" key={genre}>{genre}</span>)}
        </div>
      </div>
      {results === "loading" ? (
        <div className="card__container catalog-loading" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index}>
              <div className="card__img" />
            </div>
          ))}
        </div>
      ) : results === "error" ? (
        <p role="alert" className="catalog-message">We couldn’t load these novels. Refresh the page to try again.</p>
      ) : novels.length === 0 ? (
        <p role="status" className="catalog-message">{emptyText}</p>
      ) : (
        <div className="card__container">
          {novels.map((novel, index) => {
            const id = novel.novel_id || novel.novelId;
            return (
              <Card
                key={id}
                catalog
                priority={index === 0}
                id={id!}
                image={(novel.imageLink || novel.novelImgLink || novel.novel_img_link)!}
                title={(novel.novel_name || novel.novelName)!}
                description={novel.intro}
                genres={getGenres(novel)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Catalog;
