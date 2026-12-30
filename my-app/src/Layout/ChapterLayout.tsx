import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";
import CptIntro from "../template/CptIntro";
import CptContent from "../template/CptContent";
import { getStoredAuth, clearStoredAuth } from "../storage";
import { unwrapListOrSingle } from "../utils";
import { create_read } from "../Generic_API/Create_Read_history";
import "../reader.css";

interface ChapterData {
  descript_id?: string;
  descriptId?: string;
  chapter_title?: string;
  chapterTitle?: string;
  novel_id?: string;
  novelId?: string;
  cpt_text?: string;
  cptText?: string;
  chapterText?: string;
  chapter_text?: string;
}

interface NovelData {
  novel_name?: string;
  novelName?: string;
}

interface ChapterStatus {
  chapter?: string;
  rank?: string;
}

const ChapterLayout: React.FC = () => {
  const { novel_id, cpt_no } = useParams<{ novel_id: string; cpt_no: string }>();
  const navigate = useNavigate();

  const [chapterdata, setChapterData] = useState<ChapterData[]>([]);
  const [noveldata, setNovelData] = useState<NovelData[]>([]);
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const [chapterStatus, setChapterStatus] = useState<ChapterStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const nxt_cpt_no = String(parseInt(cpt_no ?? "0") + 1);
  const prev_cpt_no = String(parseInt(cpt_no ?? "0") - 1);

  const statusString = chapterStatus?.rank ?? chapterStatus?.chapter;

  useEffect(() => {
    const parsedToken = getStoredAuth();
    if (!parsedToken?.access) { setIsUnauthorized(true); return; }

    let current = true;
    setLoading(true);
    setFailed(false);
    setChapterStatus(null);
    window.scrollTo(0, 0);
    create_read(novel_id!, parseInt(cpt_no!, 10));

    Promise.all([
      api.get(`/api/chapter/contents?novel_id=${novel_id}&cpt_no=${cpt_no}`),
      api.get(`/api/novels/${novel_id}`),
      api.get(`/api/update_novel/read_count_update?novel_id=${novel_id}`),
      api.get(`/api/chapter/chapter_rank?novel_id=${novel_id}&cpt_no=${cpt_no}`),
    ])
      .then(([chapterRes, novelRes, , statusRes]) => {
        if (!current) return;
        setChapterData(unwrapListOrSingle(chapterRes));
        setNovelData(unwrapListOrSingle(novelRes).filter(Boolean));
        setChapterStatus(unwrapListOrSingle(statusRes)[0] ?? null);
      })
      .catch((error) => {
        if (!current) return;
        setFailed(true);
        if (error.response?.status === 401) {
          clearStoredAuth();
          setIsUnauthorized(true);
        }
      })
      .finally(() => { if (current) setLoading(false); });
    return () => { current = false; };
  }, [novel_id, cpt_no]);

  if (isUnauthorized) {
    return <p className="wrap reader-message" role="alert">Your session has expired. Sign in again to read this chapter.</p>;
  }
  if (loading) {
    return (
      <div className="spinner-box" role="status">
        <span className="visually-hidden">Loading chapter…</span>
        <div className="circle-border"><div className="circle-core" /></div>
      </div>
    );
  }

  return (
    <div className="wrap reader-page">
      {failed || !chapterdata.length ? (
        <p role="alert">{failed ? "Couldn’t load this chapter. Try refreshing the page." : "This chapter is unavailable."}</p>
      ) : (
        <article id="chapter-article">
          {chapterdata.map((data) => {
            const descId = data.descript_id || data.descriptId;
            const title = data.chapter_title || data.chapterTitle;
            const nid = data.novel_id || data.novelId || novel_id;
            return (
              <CptIntro
                key={descId}
                chapter_title={title!}
                novel_id={nid!}
                novelName={noveldata[0]?.novel_name || noveldata[0]?.novelName}
              />
            );
          })}
          {chapterdata.map((data) => {
            const descId = data.descript_id || data.descriptId;
            const text = data.chapterText || data.chapter_text || data.cptText || data.cpt_text;
            return <CptContent key={descId} cpt_text={text!} />;
          })}
        </article>
      )}
      <nav className="reader-nav" aria-label="Chapters">
        {(statusString === "Middle" || statusString === "Last") && Number(cpt_no) > 1 && (
          <button type="button" onClick={() => navigate(`/novel/${novel_id}/chapter/${prev_cpt_no}`)} className="button secondary">Previous</button>
        )}
        <button type="button" onClick={() => navigate(`/novel/${novel_id}`)} className="reader-index">Back to chapters</button>
        {(statusString === "First" || statusString === "Middle") && (
          <button type="button" onClick={() => navigate(`/novel/${novel_id}/chapter/${nxt_cpt_no}`)} className="button reader-next">Next</button>
        )}
      </nav>
    </div>
  );
};

export default ChapterLayout;
