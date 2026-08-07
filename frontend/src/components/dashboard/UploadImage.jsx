import { useState } from "react";
import "./Dashboard.css";
import { UploadCloud, ImageIcon } from "lucide-react";
import api from "../../api/api";
import { useDashboard } from "../../context/DashboardContext";

function UploadImage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);

  const { fetchDashboardData } = useDashboard();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please choose an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await api.post("/predict", formData);

      setResult(response.data);

      // Refresh dashboard
      await fetchDashboardData();

      alert("Prediction completed successfully!");
    } catch (error) {
  console.error(error);

  if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data);

    alert(
      `Error ${error.response.status}: ${JSON.stringify(error.response.data)}`
    );
  } else {
    alert(error.message);
  }

    }
  };

  return (
    <section className="upload-section">
      <div className="upload-box">
        <UploadCloud size={60} />

        <h2>Upload Waste Image</h2>

        <p>Drag & Drop your image here or click below to browse.</p>

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />

        <button
          className="upload-btn"
          onClick={handleUpload}
        >
          Upload Image
        </button>
      </div>

      <div className="preview-grid">
        <div className="preview-card">
          <h3>Original Image</h3>

          {preview ? (
            <img
              src={preview}
              alt="Original"
              style={{ width: "100%" }}
            />
          ) : (
            <ImageIcon size={40} />
          )}
        </div>

        <div className="preview-card">
  <h3>Detected Image</h3>

  {result ? (
    <>
      <img
        src={result.image_url}
        alt="Detected"
        className="detected-image"
      />

      <h3 className="result-title">Detected Objects</h3>

      <table className="prediction-table">
        <thead>
          <tr>
            <th>Object</th>
            <th>Confidence</th>
          </tr>
        </thead>

        <tbody>
          {result.detections.map((item, index) => (
            <tr key={index}>
              <td>{item.class}</td>
              <td>{item.confidence}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  ) : (
    <ImageIcon size={60} />
  )}
</div>
      </div>
    </section>
  );
}

export default UploadImage;