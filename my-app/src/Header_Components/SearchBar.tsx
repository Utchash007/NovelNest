import React, { useState } from "react";
import Icon from "../Icon";
import { useNavigate } from "react-router-dom";

const SearchBar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const goToSearch = () => {
    const query = searchQuery.trim();
    if (!query) return navigate("/novels");
    const encoded = encodeURIComponent(query);
    navigate(/^(advanced|\.{1,2})$/i.test(query) ? `/search/advanced?q=${encoded}` : `/search/${encoded}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToSearch();
    setSearchQuery("");
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <label className="visually-hidden" htmlFor="searchInput">
        Search novels
      </label>
      <input
        type="search"
        id="searchInput"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search"
      />
      <button type="submit" id="searchButton">
        <Icon name="search" /><span className="visually-hidden">Search</span>
      </button>
    </form>
  );
};

export default SearchBar;
