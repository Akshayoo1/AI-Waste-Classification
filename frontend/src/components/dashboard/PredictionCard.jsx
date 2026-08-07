import "./Dashboard.css";
import { BadgeCheck, ScanSearch } from "lucide-react";

function PredictionCard() {
  return (
    <section className="prediction-card">

      <div className="prediction-header">
        <h2>
          <ScanSearch size={22} />
          Latest Prediction
        </h2>

        <span className="status">
          <BadgeCheck size={18} />
          Completed
        </span>
      </div>

      <div className="prediction-body">

        <div className="prediction-item">
          <span>Detected Waste</span>
          <strong>Plastic Bottle</strong>
        </div>

        <div className="prediction-item">
          <span>Confidence</span>
          <strong>98.6%</strong>
        </div>

        <div className="prediction-item">
          <span>Model</span>
          <strong>YOLOv8 Custom</strong>
        </div>

        <div className="prediction-item">
          <span>Processing Time</span>
          <strong>0.23 sec</strong>
        </div>

      </div>
    </section>
  );
}

export default PredictionCard;