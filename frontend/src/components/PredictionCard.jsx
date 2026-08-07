function PredictionCard({ history }) {
  if (history.length === 0) return null;

  return (
    <div className="history">
      <h2>📜 Prediction History</h2>

      <table>
        <thead>
          <tr>
            <th>File Name</th>
            <th>Prediction</th>
            <th>Confidence</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item, index) => (
            <tr key={index}>
              <td>{item.filename}</td>
              <td>{item.prediction}</td>
              <td>{item.confidence}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PredictionCard;