import {
  Search,
  Bell,
  UserRound
} from "lucide-react";
import { useState } from "react";
import "./Header.css";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMenu, setActiveMenu] = useState<"notifications" | "profile" | null>(null);

  const toggleMenu = (menu: "notifications" | "profile") => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <header className="header">
      <div className="header-welcome">
        <h2>Welcome Back Raj!</h2>
        <p>Here's what's happening today</p>
      </div>
      <div className="header-search">
        <Search />
        <input
          type="text"
          placeholder="Search what you want"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div className="header-profile">
        <button
          type="button"
          className="header-icon-btn"
          onClick={() => toggleMenu("notifications")}
          aria-label="Notifications"
        >
          <Bell />
        </button>
        <button
          type="button"
          className="header-icon-btn"
          onClick={() => toggleMenu("profile")}
          aria-label="Profile"
        >
          <UserRound />
        </button>

        {activeMenu === "notifications" && (
          <div className="header-dropdown">
            <p className="dropdown-title">Notifications</p>
            <p className="dropdown-item">No new notifications right now.</p>
          </div>
        )}

        {activeMenu === "profile" && (
          <div className="header-dropdown">
            <p className="dropdown-title">Raj</p>
            <p className="dropdown-item">Student Account</p>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
