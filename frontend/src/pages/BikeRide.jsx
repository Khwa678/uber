import { useState } from "react";
import Navbar from "../components/Navbar";
import "./Bikeride.css";

export default function BikeRide() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [fare, setFare] = useState(null);
  const [status, setStatus] = useState("");

  const calculateFare = () => {
    if (!pickup || !drop) {
      alert("Enter pickup and drop");
      return;
    }

    const distance = Math.floor(Math.random() * 5) + 2; // demo km
    const totalFare = 20 + distance * 8;

    setFare({ distance, totalFare });
  };

  const confirmRide = () => {
    setStatus("Bike booked 🚲 Driver arriving soon");
  };

  return (
    <>
      <Navbar />

      <div className="ride-page">
        <div className="ride-card">
          <div className="ride-title">🚲 Bike Ride</div>
          <div className="ride-subtitle">
            Fast & affordable for short distances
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
            <button className="confirm-btn bike-btn" onClick={calculateFare}>
              Calculate Fare
            </button>
          ) : (
            <button className="confirm-btn bike-btn" onClick={confirmRide}>
              Confirm Bike Ride
            </button>
          )}

          {status && <div className="status-text">{status}</div>}
        </div>
      </div>
    </>
  );
}
