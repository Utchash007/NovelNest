import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const goToSearch = () => {
    navigate(`/search/${searchQuery}`);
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
        placeholder="Search novels..."
      />
      <button type="submit" id="searchButton">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
