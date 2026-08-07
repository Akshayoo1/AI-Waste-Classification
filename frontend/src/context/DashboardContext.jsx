import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({});
  const [analytics, setAnalytics] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const [historyRes, statsRes, analyticsRes] = await Promise.all([
        api.get("/history"),
        api.get("/stats"),
        api.get("/analytics"),
      ]);

      setHistory(historyRes.data);
      setStats(statsRes.data);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
  fetchDashboardData();
}, []);

  return (
    <DashboardContext.Provider
      value={{
  history,
  stats,
  analytics,
  prediction,
  setPrediction,
  loading,
  setLoading,
  fetchDashboardData,
}}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => useContext(DashboardContext);
