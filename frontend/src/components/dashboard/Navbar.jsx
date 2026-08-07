import "./Navbar.css";
import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-left">
        <h2>AI Waste Classification</h2>
        <p>YOLOv8 Detection Dashboard</p>
      </div>

      <div className="navbar-right">

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        <button className="icon-btn">
          <Bell size={20} />
        </button>

        <div className="profile">
          <UserCircle size={38} />
        </div>

      </div>

    </header>
  );
}

export default Navbar;