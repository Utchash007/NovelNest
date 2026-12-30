import React, { useEffect, useState } from "react";
import api from "../api";
import { useSearchParams } from "react-router-dom";
import Catalog, { type CatalogState } from "../template/Catalog";
import { unwrapList } from "../utils";

const genreLabels = {
  action: "Action",
  slice_of_life: "Slice of Life",
  adventure: "Adventure",
  isekai: "Isekai",
  fantasy: "Fantasy",
};

const AdvSearchResultLayout: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [advSearchResult, setAdvSearchResult] = useState<CatalogState>("loading");
  const search = searchParams.get("q") ?? "ALL";
  const genres = Object.entries(genreLabels)
    .filter(([key]) => ["1", "true"].includes(searchParams.get(key) ?? ""))
    .map(([, label]) => label);

  useEffect(() => {
    let current = true;
    setAdvSearchResult("loading");
    const params = new URLSearchParams();
    for (const key of Object.keys(genreLabels)) {
      // Explicit false excludes multi-genre novels. Unchecked genres are unrestricted.
      if (["1", "true"].includes(searchParams.get(key) ?? "")) params.set(key, "true");
    }
    if (search && search !== "ALL") params.set("novel_name", search);
    api
      .get(`/api/novels/advanced_search?${params}`)
      .then((res) => {
        if (current) setAdvSearchResult(unwrapList(res));
      })
      .catch((error) => {
        if (current) setAdvSearchResult(error.response?.status === 404 ? [] : "error");
      });
    return () => { current = false; };
  }, [searchParams, search]);

  return (
    <Catalog
      title="Advanced Search Results"
      query={search === "ALL" ? undefined : search}
      genres={genres}
      results={advSearchResult}
      emptyText="No novels matched. Try a shorter title or select fewer genres."
    />
  );
};

export default AdvSearchResultLayout;
