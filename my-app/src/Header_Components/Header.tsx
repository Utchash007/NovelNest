import React from "react";
import SearchBar from "./SearchBar";
import ProfileDropdown from "./ProfileDropdown";
import Navbar from "./Navbar";
import Brand from "../Brand";
import { Link } from "react-router-dom";

const Header: React.FC = () => (
  <header className="masthead">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <div className="wrap masthead-inner">
      <Link to="/" className="logo" aria-label="NovelNest home"><Brand /></Link>
      <Navbar />
      <SearchBar />
      <ProfileDropdown />
    </div>
  </header>
);

export default Header;
