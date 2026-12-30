import React from "react";
import { Link } from "react-router-dom";

interface Chapter {
  descript_id?: string;
  descriptId?: string;
  novel_id?: string;
  novelId?: string;
  cpt_no?: number;
  cptNo?: number;
  chapterNo?: number;
  chapter_no?: number;
  chapter_title?: string;
  chapterTitle?: string;
}

const NovelCpt: React.FC<{ chapters: Chapter[] }> = ({ chapters }) => {
  return (
    <section className="chapter-list" aria-labelledby="chapter-list-title">
      <h2 id="chapter-list-title">Chapters</h2>
      {chapters.length === 0 && <p>No chapters are available yet.</p>}
      <ul>
        {chapters.map((chapter) => {
          const descriptId = chapter.descriptId || chapter.descript_id;
          const novelId = chapter.novelId || chapter.novel_id;
          const cptNo = chapter.chapterNo ?? chapter.chapter_no ?? chapter.cptNo ?? chapter.cpt_no;
          const chapterTitle = chapter.chapterTitle || chapter.chapter_title;
          return (
            <li key={descriptId}>
              <Link to={`/novel/${novelId}/chapter/${cptNo}`}>
                <span className="chapter-number">Chapter {cptNo}<span className="visually-hidden">:</span></span>
                <span>{chapterTitle}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default NovelCpt;
