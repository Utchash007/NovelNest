import React, { useState, useEffect, useRef } from "react";
import Icon from "../Icon";
import { NavLink } from "react-router-dom";
import OvrLayForm from "../template/OvrLayForm";

const FOCUSABLE =
  'input:not([disabled]), select:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

const Navbar: React.FC = () => {
  const [activeLink, setActiveLink] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const handleClick = (cls: string) => {
    setActiveLink((prev) => (prev === cls ? "" : cls));
  };

  const isFilterOpen = activeLink === "advancedFilter";

  useEffect(() => {
    if (!isFilterOpen) return;
    document.body.classList.add("lock-scroll");
    return () => document.body.classList.remove("lock-scroll");
  }, [isFilterOpen]);

  // Move focus into the panel on open; return it to the trigger on close.
  useEffect(() => {
    if (isFilterOpen) {
      wasOpenRef.current = true;
      const first = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isFilterOpen]);

  // Escape closes; Tab is trapped inside the open panel.
  useEffect(() => {
    if (!isFilterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveLink("");
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isFilterOpen]);

  return (
    <div className="navigation">
      <nav className="navbar" aria-label="Primary">
        <ul>
          <li>
            <NavLink to="/novels">Novel List</NavLink>
          </li>
          <li>
            <NavLink to="/bookmarks">Bookmarks</NavLink>
          </li>
          <li>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => handleClick("advancedFilter")}
              className={isFilterOpen ? "active" : ""}
              aria-expanded={isFilterOpen}
              aria-controls="advanced-filter-panel"
              aria-haspopup="dialog"
            >
              <Icon name="filter" size={18} />Advanced Filter
            </button>
          </li>
        </ul>
      </nav>
      <div
        ref={panelRef}
        id="advanced-filter-panel"
        className={`overlay ${isFilterOpen ? "active" : ""}`}
        onClick={(event) => { if (event.target === event.currentTarget) setActiveLink(""); }}
        role="dialog"
        aria-modal="true"
        aria-label="Advanced filter"
        inert={!isFilterOpen}
        aria-hidden={!isFilterOpen}
      >
        <div className="filter-sheet">
          <div className="filter-heading">
            <h2>Advanced Filter</h2>
            <button type="button" className="round" aria-label="Close filter" onClick={() => setActiveLink("")}>
              <Icon name="close" />
            </button>
          </div>
          <OvrLayForm onClose={() => setActiveLink("")} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
