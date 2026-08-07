import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/dashboard/Sidebar";
import Navbar from "./components/dashboard/Navbar";

import DashboardPage from "./pages/DashboardPage";
import HistoryPage from "./pages/HistoryPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";

import "./components/dashboard/Dashboard.css";

function App() {
  return (
    <BrowserRouter>
      <div className="dashboard-layout">
        <Sidebar />

        <div className="main-content">
          <Navbar />

          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;