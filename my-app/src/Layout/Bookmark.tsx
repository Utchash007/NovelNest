import React, { useEffect, useState } from "react";
import api from "../api";
import Catalog, { type CatalogState } from "../template/Catalog";
import { getStoredAuth } from "../storage";
import { unwrapList, unwrapListOrSingle } from "../utils";

interface BookmarkEntry {
  novelId: string;
}

const Bookmark: React.FC = () => {
  const user_id = getStoredAuth()?.user_id;
  const [bookmarkedNovels, setBookmarkedNovels] = useState<CatalogState>("loading");

  useEffect(() => {
    let current = true;
    setBookmarkedNovels("loading");
    api
      .get("/api/bookmarks/get")
      .then((res) => {
        const bookmarks: BookmarkEntry[] = unwrapList(res);
        return Promise.all(
          bookmarks.map((b) =>
            api.get(`/api/novels/${b.novelId}`).then((r) => unwrapListOrSingle(r)[0])
          )
        );
      })
      .then((novels) => {
        if (current) setBookmarkedNovels(novels.filter(Boolean));
      })
      .catch(() => {
        if (current) setBookmarkedNovels("error");
      });
    return () => { current = false; };
  }, [user_id]);

  return (
    <Catalog
      title="Bookmarks"
      results={bookmarkedNovels}
      emptyText="No bookmarks yet. Open a novel and choose Save to keep it here."
    />
  );
};

export default Bookmark;
