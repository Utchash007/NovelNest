import React, { useEffect, useState } from "react";
import api from "../api";
import { useParams } from "react-router-dom";
import Catalog, { type CatalogState } from "../template/Catalog";
import { unwrapList } from "../utils";

const SearchResultLayout: React.FC = () => {
  const [searchNovels, setSearchNovels] = useState<CatalogState>("loading");
  const { searchQuery } = useParams<{ searchQuery: string }>();

  useEffect(() => {
    let current = true;
    setSearchNovels("loading");
    const url = searchQuery?.trim()
      ? `/api/novels/search?novel_name=${encodeURIComponent(searchQuery)}`
      : "/api/novels";

    api
      .get(url)
      .then((res) => {
        if (current) setSearchNovels(unwrapList(res));
      })
      .catch((error) => {
        // No matching titles is an expected 404 for the prefix search endpoint.
        if (current) setSearchNovels(error.response?.status === 404 ? [] : "error");
      });
    return () => { current = false; };
  }, [searchQuery]);

  return (
    <Catalog
      title="Search Results"
      query={searchQuery}
      results={searchNovels}
      emptyText="No titles matched. Try the first few letters of the novel’s title."
    />
  );
};

export default SearchResultLayout;
