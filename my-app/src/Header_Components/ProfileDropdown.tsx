import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getStoredUsername } from "../storage";
import { useAuth } from "../AuthContext";

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

const ProfileDropdown: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const user_name = getStoredUsername();


  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleDropdown = () => setIsActive((prev) => !prev);
  const closeDropdown = () => setIsActive(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      closeDropdown();
      buttonRef.current?.focus();
    }
  };

  return (
    <div className="profile-dropdown" onKeyDown={handleKeyDown}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeDropdown(); }}>
      <button
        ref={buttonRef}
        type="button"
        className="profile-dropdown-btn"
        onClick={toggleDropdown}
        aria-expanded={isActive}
        aria-label={`Profile for ${user_name || "reader"}`}
        aria-haspopup="menu"
        aria-controls="profile-menu"
      >
        <span className="profile-img" aria-hidden="true">
          {user_name?.slice(0, 1).toUpperCase() || "N"}
        </span>
        <span>
          <span className="profile-name">{user_name}</span>
          <svg {...iconProps} aria-hidden="true" focusable="false" width={14} height={14}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <ul
        id="profile-menu"
        className={`profile-dropdown-list ${isActive ? "active" : ""}`}
        role="menu"
        aria-label="Profile"
        inert={!isActive}
      >
        <li className="profile-dropdown-list-item" role="none">
          <Link to="/profile/edit" role="menuitem" onClick={closeDropdown}>
            <span className="dropdown-icon" aria-hidden="true">
              <svg {...iconProps} aria-hidden="true" focusable="false">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>{" "}
            Edit Profile
          </Link>
        </li>
        <li className="profile-dropdown-list-item" role="none">
          <Link to="/bookmarks" role="menuitem" onClick={closeDropdown}>
            <span className="dropdown-icon" aria-hidden="true">
              <svg {...iconProps} aria-hidden="true" focusable="false">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </span>{" "}
            Bookmarks
          </Link>
        </li>
        <li className="profile-dropdown-list-item" role="none">
          <a
            href="#"
            role="menuitem"
            onClick={(e) => {
              e.preventDefault();
              closeDropdown();
              logout();
              navigate("/login");
            }}
          >
            <span className="dropdown-icon" aria-hidden="true">
              <svg {...iconProps} aria-hidden="true" focusable="false">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </span>{" "}
            Log out
          </a>
        </li>
      </ul>
    </div>
  );
};

export default ProfileDropdown;
