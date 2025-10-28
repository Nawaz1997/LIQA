import React from "react";
import "./navbar.css";
import {
  FaTh,
  FaFacebookMessenger,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src="/assets/logo.png" alt="Liqa Logo" className="logo-icon" />
        <div className="logo">Liqa</div>
      </div>

      <div className="nav-center">
        <input type="text" placeholder="Search..." className="search-input" />
      </div>

      <div className="nav-right">
        <div className="nav-icon" data-tooltip-id="menu-tooltip">
          <FaTh />
          <Tooltip
            id="menu-tooltip"
            content="Menu"
            place="bottom"
            className="custom-tooltip"
          />
        </div>

        <div className="nav-icon" data-tooltip-id="messages-tooltip">
          <FaFacebookMessenger />
          <Tooltip
            id="messages-tooltip"
            content="Messages"
            place="bottom"
            className="custom-tooltip"
          />
        </div>

        <div className="nav-icon" data-tooltip-id="notifications-tooltip">
          <FaBell />
          <Tooltip
            id="notifications-tooltip"
            content="Notifications"
            place="bottom"
            className="custom-tooltip"
          />
        </div>

        <div className="nav-icon" data-tooltip-id="profile-tooltip">
          <FaUserCircle />
          <Tooltip
            id="profile-tooltip"
            content="Account"
            place="bottom"
            className="custom-tooltip"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;