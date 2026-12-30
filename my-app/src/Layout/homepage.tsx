import React, { useEffect, useState } from "react";
import api from "../api";
import Card from "../template/card";
import Slider from "../template/Slider";
import { getStoredAuth } from "../storage";
import { getGenres, unwrapList, unwrapListOrSingle } from "../utils";

interface Novel {
  novel_id?: string;
  novelId?: string;
  novel_name?: string;
  novelName?: string;
  novel_img_link?: string;
  novelImgLink?: string;
  imageLink?: string;
  intro: string;
  chapter?: number;
  action?: boolean;
  adventure?: boolean;
  isekai?: boolean;
  fantasy?: boolean;
  slice_of_life?: boolean;
  sliceOfLife?: boolean;
}

interface HistoryEntry {
  novelId: string;
  chapterNo?: number;
  chapter_no?: number;
}

const Homepage: React.FC = () => {
  const user_id = getStoredAuth()?.user_id;

  const [actionNovels, setActionNovels] = useState<Novel[]>([]);
  const [adventureNovels, setAdventureNovels] = useState<Novel[]>([]);
  const [sliceoflifeNovels, setSliceoflifeNovels] = useState<Novel[]>([]);
  const [isekaiNovels, setIsekaiNovels] = useState<Novel[]>([]);
  const [fantasyNovels, setFantasyNovels] = useState<Novel[]>([]);
  const [novelHistory, setNovelHistory] = useState<Novel[]>([]);
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyFailed, setHistoryFailed] = useState(false);

  useEffect(() => {
    let current = true;
    const shelves = [
      ["action", setActionNovels],
      ["slice_of_life", setSliceoflifeNovels],
      ["adventure", setAdventureNovels],
      ["isekai", setIsekaiNovels],
      ["fantasy", setFantasyNovels],
    ] as const;

    Promise.allSettled(shelves.map(async ([genre, setNovels]) => {
      const response = await api.get(`/api/novels/novel_${genre}`);
      if (current) setNovels(unwrapList(response));
    })).then(() => { if (current) setLoading(false); });

    api.get("/api/history/get_history")
      .then(async (response) => {
        const entries: HistoryEntry[] = unwrapList(response);
        const books = await Promise.all(entries.map(async (entry) => {
          const result = await api.get(`/api/novels/${entry.novelId}`);
          const novel = unwrapListOrSingle(result)[0];
          const chapter = Number(entry.chapterNo ?? entry.chapter_no);
          return novel && { ...novel, chapter: chapter > 0 ? chapter : undefined };
        }));
        if (current) setNovelHistory(books.filter(Boolean));
      })
      .catch(() => { if (current) setHistoryFailed(true); })
      .finally(() => { if (current) setHistoryLoading(false); });

    return () => { current = false; };
  }, [user_id]);

  const renderSection = (title: string, novels: Novel[]) => (
    <section className="shelf">
      <h2>{title}</h2>
      {!novels.length && (
        <p className="shelf-note">
          {loading ? "Loading novels…" : "No novels available in this genre right now."}
        </p>
      )}
      <div className="card__container">
        {novels.map((novel) => {
          const id = novel.novel_id || novel.novelId;
          return (
            <Card
              key={id}
              id={id!}
              image={(novel.imageLink || novel.novelImgLink || novel.novel_img_link)!}
              title={(novel.novel_name || novel.novelName)!}
              description={novel.intro}
              genres={getGenres(novel)}
            />
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="wrap home">
      <h1 className="visually-hidden">Discover novels on NovelNest</h1>
      <Slider />
      {novelHistory.length > 0 && (
        <section className="shelf history">
          <h2>Continue Reading</h2>
          <div className="history-list">
            {novelHistory.map((novel) => {
              const id = novel.novel_id || novel.novelId;
              return (
                <Card
                  key={id}
                  id={id!}
                  image={(novel.imageLink || novel.novelImgLink || novel.novel_img_link)!}
                  title={(novel.novel_name || novel.novelName)!}
                  description={novel.intro}
                  genres={getGenres(novel)}
                  chapter={novel.chapter}
                />
              );
            })}
          </div>
        </section>
      )}
      {renderSection("Action", actionNovels)}
      {renderSection("Slice of Life", sliceoflifeNovels)}
      {renderSection("Adventure", adventureNovels)}
      {renderSection("Isekai", isekaiNovels)}
      {renderSection("Fantasy", fantasyNovels)}

      {!historyLoading && !novelHistory.length && (
        <section className="shelf">
          <h2>Continue Reading</h2>
          <p className="shelf-note">{historyFailed
            ? "Couldn’t load your reading history. Refresh to try again."
            : "No books in your reading history yet! Explore novels and start reading to see them here."}</p>
        </section>
      )}
    </div>
  );
};

export default Homepage;
