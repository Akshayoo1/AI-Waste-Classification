function ProgressBar({ confidence }) {
  const getColor = () => {
    if (confidence >= 90) return "#2e7d32";
    if (confidence >= 60) return "#f9a825";
    return "#d32f2f";
  };

  return (
    <div className="progress-container">
      <div
        className="progress-bar"
        style={{
          width: `${confidence}%`,
          backgroundColor: getColor(),
        }}
      >
        {confidence}%
      </div>
    </div>
  );
}

export default ProgressBar;