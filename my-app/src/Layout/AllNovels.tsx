import React, { useEffect, useState } from "react";
import api from "../api";
import Catalog, { type CatalogState } from "../template/Catalog";
import { unwrapList } from "../utils";

const AllNovels: React.FC = () => {
  const [allNovels, setAllNovels] = useState<CatalogState>("loading");

  useEffect(() => {
    api
      .get("/api/novels")
      .then((res) => setAllNovels(unwrapList(res)))
      .catch(() => setAllNovels("error"));
  }, []);

  return (
    <Catalog
      title="Novel List"
      results={allNovels}
      emptyText="The catalog is empty. Check back later for new novels."
    />
  );
};

export default AllNovels;
