import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import "./Dashboard.css";
import { useDashboard } from "../../context/DashboardContext";

const COLORS = [
  "#22c55e",
  "#3b82f6",
  "#a855f7",
  "#f97316",
  "#ef4444",
];

function Analytics() {
  const { analytics } = useDashboard();

  return (
    <section className="analytics-grid">

      <div className="chart-card">
        <h2>Waste Distribution</h2>

        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={analytics}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >
              {analytics.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h2>Waste Analytics</h2>

        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={analytics}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="value"
              fill="#22c55e"
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </section>
  );
}

export default Analytics;