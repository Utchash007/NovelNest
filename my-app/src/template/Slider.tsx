import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon";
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
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [loading, setLoading] = useState(true);
  const isPaused = hovered || focused || stopped;
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    api
      .get("/api/novels/top")
      .then((res) => setTopNovels(unwrapList(res)))
      .catch(() => setTopNovels([]))
      .finally(() => setLoading(false));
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
    if (topnovels.length < 2 || isPaused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % topnovels.length);
    }, 8500);
    return () => clearInterval(interval);
  }, [topnovels.length, isPaused, prefersReducedMotion]);

  const pause = (event: React.SyntheticEvent) => {
    if (event.type === "focus") setFocused(true);
    else setHovered(true);
  };
  const resume = (event: React.FocusEvent | React.MouseEvent) => {
    if (event.type === "mouseleave") setHovered(false);
    else if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  if (loading) return <div className="feature-placeholder" role="status" aria-label="Loading trending novels" />;
  if (!topnovels.length) return null;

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
              hidden={!isActive}
              inert={!isActive}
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
                <h2>{title}</h2>
                <p>{novel.intro}</p>
                <Link className="button" to={`/novel/${id}`} aria-label={`Read ${title}`}>
                  <Icon name="book" size={18} />Read More
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="slider-controls">
        <div className="trend-title"><Icon name="trend" />Trending</div>
        <div className="arrows">
          <button className="round" type="button" onClick={handlePrev} aria-label="Previous slide">
            <Icon name="prev" />
          </button>
          <span className="num">{activeIndex + 1} / {topnovels.length}</span>
          <button className="round" type="button" onClick={handleNext} aria-label="Next slide">
            <Icon name="next" />
          </button>
          {!prefersReducedMotion && (
            <button className="round" type="button" onClick={() => setStopped(!stopped)}
              aria-label={stopped ? "Resume slideshow" : "Pause slideshow"}>
              <Icon name={stopped ? "play" : "pause"} size={18} />
            </button>
          )}
        </div>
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
