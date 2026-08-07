import "./Dashboard.css";
import {
  Database,
  BrainCircuit,
  Target,
  Activity,
} from "lucide-react";

import { useDashboard } from "../../context/DashboardContext";

function StatisticsCard() {
  const { stats } = useDashboard();

  const cards = [
    {
      title: "Total Predictions",
      value: stats.total_predictions ?? 0,
      icon: <Database size={28} />,
      color: "#22c55e",
    },
    {
      title: "Model Accuracy",
      value: `${stats.average_confidence ?? 0}%`,
      icon: <Target size={28} />,
      color: "#3b82f6",
    },
    {
      title: "AI Model",
      value: stats.model ?? "YOLOv8",
      icon: <BrainCircuit size={28} />,
      color: "#a855f7",
    },
    {
      title: "Today's Scan",
      value: stats.today_predictions ?? 0,
      icon: <Activity size={28} />,
      color: "#f97316",
    },
  ];

  return (
    <section className="stats-grid">
      {cards.map((card, index) => (
        <div className="stat-card" key={index}>
          <div
            className="stat-icon"
            style={{ background: card.color }}
          >
            {card.icon}
          </div>

          <h3>{card.title}</h3>

          <h1>{card.value}</h1>
        </div>
      ))}
    </section>
  );
}

export default StatisticsCard;