import UploadImage from "../components/dashboard/UploadImage";
import StatisticsCard from "../components/dashboard/StatisticsCard";
import PredictionCard from "../components/dashboard/PredictionCard";
import Footer from "../components/dashboard/Footer";

function DashboardPage() {
  return (
    <>
      <section className="hero">
        <h1>♻️ AI Waste Classification Dashboard</h1>
        <p>
          Upload an image and let the YOLOv8 model classify waste in real time.
        </p>
      </section>

      <UploadImage />

      <StatisticsCard />

      <PredictionCard />

      <Footer />
    </>
  );
}

export default DashboardPage;