import "./Dashboard.css";
import { useDashboard } from "../../context/DashboardContext";

function HistoryTable() {
  const { history } = useDashboard();

  return (
    <section className="history-card">
      <h2>Detection History</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>File</th>
            <th>Detected</th>
            <th>Confidence</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan="5">No predictions found.</td>
            </tr>
          ) : (
            history.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.filename}</td>
                <td>{item.detected_classes}</td>
                <td>{item.confidence}</td>
                <td>
                  {new Date(item.prediction_time).toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}

export default HistoryTable;