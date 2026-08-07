import {
  LayoutDashboard,
  History,
  BarChart3,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import "./Dashboard.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        <img
          src="logo.png"
          alt="Logo"
          className="logo-image"
        />

        <div>
          <h2>EcoVision AI</h2>
          <p>YOLOv8 Dashboard</p>
        </div>
      </div>

      <nav>

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "menu active" : "menu"
          }
        >
          <LayoutDashboard size={22} />
          Dashboard
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            isActive ? "menu active" : "menu"
          }
        >
          <History size={22} />
          History
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            isActive ? "menu active" : "menu"
          }
        >
          <BarChart3 size={22} />
          Analytics
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "menu active" : "menu"
          }
        >
          <Settings size={22} />
          Settings
        </NavLink>

      </nav>

    </aside>
  );
}

export default Sidebar;