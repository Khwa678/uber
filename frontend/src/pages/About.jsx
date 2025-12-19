import Navbar from "../components/Navbar";
import "./Common.css";

export default function About() {
  return (
    <>
      <Navbar />

      <div className="page">
        <div className="center-card">
          <div className="page-title">About ZYRO</div>

          <p className="info-text">
            ZYRO is a modern ride-booking platform inspired by Uber.
            It allows users to book Bike and Car rides, calculate fares,
            view trip history, and manage profiles.
          </p>

          <p className="info-text" style={{ marginTop: "14px" }}>
            This project is built using React, JavaScript, and clean UI
            principles to demonstrate real-world product development.
          </p>
        </div>
      </div>
    </>
  );
}
