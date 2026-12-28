import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import OvrLayForm from "../template/OvrLayForm";

const Navbar: React.FC = () => {
  const [activeLink, setActiveLink] = useState("");

  const handleClick = (cls: string) => {
    setActiveLink((prev) => (prev === cls ? "" : cls));
  };

  const isFilterOpen = activeLink === "advancedFilter";

  useEffect(() => {
    if (isFilterOpen) {
      document.body.classList.add("lock-scroll");
    } else {
      document.body.classList.remove("lock-scroll");
    }
  }, [isFilterOpen]);

  useEffect(() => {
    if (!isFilterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLink("");
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isFilterOpen]);

  return (
    <div>
      <nav className="navbar" aria-label="Primary">
        <ul>
          <li>
            <Link to="/novels">Novel List</Link>
          </li>
          <li>
            <button
              type="button"
              onClick={() => handleClick("advancedFilter")}
              className={isFilterOpen ? "active" : ""}
              aria-expanded={isFilterOpen}
              aria-controls="advanced-filter-panel"
            >
              Advanced Filter
              <img
                className="dropdown"
                src="./Assets/arrow-drop-down-svgrepo-com.png"
                alt=""
                aria-hidden="true"
              />
            </button>
          </li>
        </ul>
      </nav>
      <div
        id="advanced-filter-panel"
        className={`overlay ${isFilterOpen ? "active" : ""}`}
        inert={!isFilterOpen}
        aria-hidden={!isFilterOpen}
      >
        <OvrLayForm />
      </div>
    </div>
  );
};

export default Navbar;
