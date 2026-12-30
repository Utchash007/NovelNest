import React, { useEffect, useState } from "react";
import api from "../api";
import { unwrapList, unwrapListOrSingle } from "../utils";
import { useParams, useNavigate } from "react-router-dom";
import NovelDescription from "../template/NovelDescription";
import NovelCpt from "../template/NovelCpt";
import "../reader.css";

interface Chapter {
  descript_id?: string;
  descriptId?: string;
  cpt_no?: number;
  cptNo?: number;
  chapterNo?: number;
  chapter_no?: number;
  chapter_title?: string;
  chapterTitle?: string;
  novel_id?: string;
  novelId?: string;
}

interface Novel {
  novel_id?: string;
  novelId?: string;
  novel_name?: string;
  novelName?: string;
  novel_img_link?: string;
  novelImgLink?: string;
  imageLink?: string;
  intro: string;
  status: number;
  rating: number;
}

interface Author {
  author: string;
}

const Novelpage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [chapterdata, setChapterData] = useState<Chapter[]>([]);
  const [noveldata, setNovelData] = useState<Novel[]>([]);
  const [authorData, setAuthorData] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!id) return;
    let current = true;
    setLoading(true);
    setFailed(false);
    Promise.all([
      api.get(`/api/novel-info/chapters?novel_id=${id}`),
      api.get(`/api/novels/${id}`),
      api.get(`/api/authors/get_authors?novel_id=${id}`),
    ])
      .then(([chaptersRes, novelRes, authorsRes]) => {
        if (!current) return;
        const getCptNo = (c: Chapter) => c.chapterNo ?? c.chapter_no ?? c.cptNo ?? c.cpt_no ?? 0;
        const chaptersList = unwrapList(chaptersRes);
        setChapterData(
          chaptersList.toSorted((a: Chapter, b: Chapter) => getCptNo(a) - getCptNo(b))
        );
        setNovelData(unwrapListOrSingle(novelRes).filter(Boolean));
        setAuthorData(unwrapList(authorsRes));
      })
      .catch(() => { if (current) setFailed(true); })
      .finally(() => { if (current) setLoading(false); });
    return () => { current = false; };
  }, [id]);

  if (loading) {
    return (
      <div className="spinner-box" role="status">
        <span className="visually-hidden">Loading novel…</span>
        <div className="circle-border"><div className="circle-core" /></div>
      </div>
    );
  }

  return (
    <div className="wrap novel-page">
      <div className="novel-back">
        <button type="button" onClick={() => navigate("/")} className="button secondary">Back</button>
      </div>
      {failed || !noveldata.length ? (
        <p role="alert">{failed ? "Couldn’t load this novel. Try refreshing the page." : "This novel is unavailable."}</p>
      ) : noveldata.map((novel) => {
        const novelId = novel.novel_id || novel.novelId;
        return (
          <NovelDescription
            key={novelId}
            id={novelId}
            image={(novel.imageLink || novel.novelImgLink || novel.novel_img_link)!}
            title={(novel.novel_name || novel.novelName)!}
            description={novel.intro}
            status={novel.status}
            rating={novel.rating}
            author={authorData[0]?.author}
          />
        );
      })}

      {!failed && noveldata.length > 0 && <NovelCpt chapters={chapterdata} />}
    </div>
  );
};

export default Novelpage;
