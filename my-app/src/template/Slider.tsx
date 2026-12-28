import React, { useEffect, useState } from "react";
import api from "../api";
import { handleImgError, unwrapList } from "../utils";

interface Novel {
  novel_id?: string;
  novelId?: string;
  novel_name?: string;
  novelName?: string;
  novel_img_link?: string;
  novelImgLink?: string;
  imageLink?: string;
  intro: string;
}

const Slider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [topnovels, setTopNovels] = useState<Novel[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    api
      .get("/api/novels/top")
      .then((res) => setTopNovels(unwrapList(res)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % topnovels.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + topnovels.length) % topnovels.length);

  useEffect(() => {
    if (topnovels.length === 0 || isPaused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % topnovels.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [topnovels.length, isPaused, prefersReducedMotion]);

  const pause = () => setIsPaused(true);
  const resume = () => setIsPaused(false);

  // Mount only the active slide and its neighbours; thumbnails stay the full list.
  const visibleIndexes = new Set<number>();
  if (topnovels.length > 0) {
    const len = topnovels.length;
    visibleIndexes.add(activeIndex);
    visibleIndexes.add((activeIndex - 1 + len) % len);
    visibleIndexes.add((activeIndex + 1) % len);
  }

  return (
    <div
      className="slider"
      role="group"
      aria-roledescription="carousel"
      aria-label="Trending novels"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <div className="list">
        {topnovels.map((novel, index) => {
          if (!visibleIndexes.has(index)) return null;
          const id = novel.novel_id || novel.novelId;
          const title = novel.novel_name || novel.novelName || "";
          const isActive = activeIndex === index;
          return (
            <div
              key={id}
              className={`item ${isActive ? "active" : ""}`}
              aria-hidden={!isActive}
              aria-roledescription="slide"
              aria-label={title ? `${index + 1} of ${topnovels.length}: ${title}` : undefined}
            >
              <img
                src={novel.imageLink || novel.novelImgLink || novel.novel_img_link}
                alt={title || "Novel cover"}
                data-novel-id={id}
                onError={handleImgError}
                loading={isActive ? "eager" : "lazy"}
                fetchPriority={isActive ? "high" : "auto"}
                decoding="async"
              />
              <div className="content">
                <p>Trending</p>
                <h2>{title}</h2>
                <p>{novel.intro}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="arrows">
        <button type="button" onClick={handlePrev} aria-label="Previous slide">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button type="button" onClick={handleNext} aria-label="Next slide">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className="thumbnail">
        {topnovels.map((novel, index) => {
          const id = novel.novel_id || novel.novelId;
          const title = novel.novel_name || novel.novelName || `Novel ${index + 1}`;
          const isActive = activeIndex === index;
          return (
            <button
              type="button"
              key={id}
              className={`item ${isActive ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show slide ${index + 1}: ${title}`}
              aria-current={isActive ? "true" : undefined}
            >
              <img
                src={novel.imageLink || novel.novelImgLink || novel.novel_img_link}
                alt=""
                data-novel-id={id}
                onError={handleImgError}
                loading="lazy"
                decoding="async"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Slider;
