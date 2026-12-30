import React, { useEffect, useState } from "react";
import api from "../api";
import { useParams } from "react-router-dom";
import { getStoredAuth } from "../storage";
import { Del_bookmark } from "../Generic_API/Del_bookmark";
import { Create_bookmark } from "../Generic_API/Create_bookmark";
import { handleImgError, unwrapListOrSingle } from "../utils";

interface NovelDescriptionProps {
  id?: string;
  image: string;
  title: string;
  description: string;
  status: number;
  rating?: number;
  author: string;
}

interface BookmarkEntry {
  bookmark_id?: number;
  bookmarkId?: number;
  id?: number;
}

function getBookmarkId(entry?: BookmarkEntry) {
  return entry?.bookmarkId ?? entry?.bookmark_id ?? entry?.id;
}

const NovelDescription: React.FC<NovelDescriptionProps> = ({
  image,
  title,
  description,
  status,
  author,
}) => {
  const [isActive, setIsActive] = useState(false);
  const [novelBook, setNovelBook] = useState<BookmarkEntry[]>([]);
  const [bookmarkBusy, setBookmarkBusy] = useState(true);
  const [bookmarkError, setBookmarkError] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [ratingError, setRatingError] = useState(false);
  const [ratingData, setRatingData] = useState<any>([]);
  const [rate, setRate] = useState<any>([]);

  const { id } = useParams<{ id: string }>();
  const novel_id = id;
  const user_id = getStoredAuth()?.user_id;
  const bookmarkUrl = `/api/bookmarks/get_bookmark?id=${user_id}&novel_id=${novel_id}`;

  // Resolve average rating from rate state (resilient to formats: number, object, or array)
  const avgRatingVal = Array.isArray(rate)
    ? (rate[0]?.averageRating ?? rate[0]?.average_rating ?? rate[0] ?? 0)
    : (rate?.averageRating ?? rate?.average_rating ?? rate ?? 0);

  // Resolve numeric value safely
  const resolvedAvg = typeof avgRatingVal === "object" ? 0 : Number(avgRatingVal || 0);
  const rating = (resolvedAvg * 2).toFixed(1);

  // Resolve user rating (resilient to formats: number, object, or array)
  const userRatingVal = Array.isArray(ratingData)
    ? (ratingData[0]?.userRating ?? ratingData[0]?.user_rating ?? ratingData[0] ?? 0)
    : (ratingData?.userRating ?? ratingData?.user_rating ?? ratingData ?? 0);
  const resolvedUser = typeof userRatingVal === "object" ? 0 : Number(userRatingVal || 0);
  const displayedRating = resolvedUser * 2 || userRating;

  const handleClick = async () => {
    const bookmarkId = getBookmarkId(novelBook[0]);
    setBookmarkBusy(true);
    setBookmarkError(false);
    try {
      const success = isActive
        ? bookmarkId !== undefined && await Del_bookmark(bookmarkId)
        : await Create_bookmark(user_id, novel_id!);
      if (!success) {
        setBookmarkError(true);
        return;
      }
      // A newly saved bookmark needs its server id before it can be removed.
      const entries = isActive ? [] : unwrapListOrSingle(await api.get(bookmarkUrl));
      if (!isActive && getBookmarkId(entries[0]) == null) {
        setBookmarkError(true);
        return;
      }
      setNovelBook(entries);
      setIsActive(entries.length > 0);
    } catch {
      setBookmarkError(true);
    } finally {
      setBookmarkBusy(false);
    }
  };

  const handleRating = (value: number) => {
    setRatingError(false);
    api
      .post(`/api/rating/user_rating?parameter=2`, {
        novelId: novel_id,
        userRating: value / 2, // Map 10-point scale to 5-star scale
      })
      .then((res) => {
        setUserRating(value);
        setRatingData(unwrapListOrSingle(res));
      })
      .catch(() => setRatingError(true));
  };

  useEffect(() => {
    api
      .get(bookmarkUrl)
      .then((res) => {
        const payload = unwrapListOrSingle(res);
        setNovelBook(payload);
        setIsActive(res.status === 200 && getBookmarkId(payload[0]) != null);
      })
      .catch(() => setIsActive(false))
      .finally(() => setBookmarkBusy(false));

    Promise.all([
      api.post(`/api/rating/user_rating?parameter=1`, { novelId: novel_id }),
      api.get(`/api/rating/avgrate?novel_id=${novel_id}`),
    ])
      .then(([userRatingRes, avgRatingRes]) => {
        const mappedUser = unwrapListOrSingle(userRatingRes);
        const mappedAvg = unwrapListOrSingle(avgRatingRes);
        setRatingData(mappedUser);
        setRate(mappedAvg);
      })
      .catch(() => {});
  }, [novel_id, bookmarkUrl]);

  return (
    <article className="novel_container">
      <img
        className="novel-cover"
        src={image}
        alt={title ? `${title} cover` : "Novel cover"}
        data-novel-id={id}
        onError={handleImgError}
        decoding="async"
        fetchPriority="high"
      />
      <div className="novel-info">
        <h1>{title}</h1>
        <div className="novel-meta">
          {author && <p>Author: <span>{author}</span></p>}
          <p>Status: <span>{status === 0 ? "Ongoing" : "Completed"}</span></p>
          <p>Rating: <span>{rating} / 10</span></p>
        </div>
      </div>
      <div className="novel-description">
        <h2>Synopsis</h2>
        <p>{description}</p>
      </div>
      <div className="novel-actions">
        <button
          type="button"
          className={"button bookmarkBtn" + (isActive ? " secondary" : "")}
          onClick={handleClick}
          disabled={bookmarkBusy}
          aria-pressed={isActive}
          aria-label={isActive ? "Remove bookmark" : "Bookmark this novel"}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill={isActive ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5Z" />
          </svg>
          {isActive ? "Saved" : "Save"}
        </button>
        <div className="UserRating" role="radiogroup" aria-labelledby="your-rating">
          <span id="your-rating">Your rating</span>
          <div className="rating-stars">
            {[...Array(5)].map((_, index) => {
              const ratingValue = (index + 1) * 2;
              return (
                <label key={index}>
                  <input
                    type="radio"
                    name="rating"
                    value={ratingValue}
                    aria-label={`${ratingValue} out of 10`}
                    checked={ratingValue === displayedRating}
                    readOnly
                    onClick={() => handleRating(ratingValue)}
                  />
                  <svg
                    className={ratingValue <= displayedRating ? "star selected" : "star"}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.897l-7.334 3.868 1.4-8.168L.132 9.21l8.2-1.192z" />
                  </svg>
                </label>
              );
            })}
          </div>
        </div>
        {bookmarkError && <p role="alert">Couldn’t update your bookmark. Try refreshing the page.</p>}
        {ratingError && <p role="alert">Couldn’t save your rating. Please try again.</p>}
      </div>
    </article>
  );
};

export default NovelDescription;
