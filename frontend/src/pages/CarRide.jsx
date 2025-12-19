import { useState } from "react";
import Navbar from "../components/Navbar";
import "./Bikeride.css";

export default function CarRide() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [fare, setFare] = useState(null);
  const [status, setStatus] = useState("");

  const calculateFare = () => {
    if (!pickup || !drop) {
      alert("Enter pickup and drop");
      return;
    }

    const distance = Math.floor(Math.random() * 8) + 3;
    const totalFare = 50 + distance * 12;

    setFare({ distance, totalFare });
  };

  const confirmRide = () => {
    setStatus("Car booked 🚗 Driver on the way");
  };

  return (
    <>
      <Navbar />

      <div className="ride-page">
        <div className="ride-card">
          <div className="ride-title">🚗 Car Ride</div>
          <div className="ride-subtitle">
            Comfortable rides with extra space
          </div>

          <input
            placeholder="Pickup location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
          />

          <input
            placeholder="Drop location"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
          />

          {fare && (
            <div className="fare-box">
              <p>Distance: <b>{fare.distance} km</b></p>
              <p>Fare: <b>₹{fare.totalFare}</b></p>
            </div>
          )}

          {!fare ? (
            <button className="confirm-btn car-btn" onClick={calculateFare}>
              Calculate Fare
            </button>
          ) : (
            <button className="confirm-btn car-btn" onClick={confirmRide}>
              Confirm Car Ride
            </button>
          )}

          {status && <div className="status-text">{status}</div>}
        </div>
      </div>
    </>
  );
}
