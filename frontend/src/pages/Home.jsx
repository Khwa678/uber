import { useState } from "react";
import MapView from "../components/MapView";
import Navbar from "../components/Navbar";
import RideSelector from "../components/RideSelector";
import RideForm from "../components/RideForm";
import FareBox from "../components/FareBox";
import RideStatus from "../components/RideStatus";
import { animateDriver } from "../components/DriverLogic";
export default function Home() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [status, setStatus] = useState("");

  const [pickupPoint, setPickupPoint] = useState(null);
  const [dropPoint, setDropPoint] = useState(null);
  const [driverPos, setDriverPos] = useState(null);

  const [distance, setDistance] = useState(0);
  const [fare, setFare] = useState(0);

  const requestRide = () => {
    if (!pickup || !drop) {
      setStatus("Please enter pickup and drop");
      return;
    }

    const start = { lat: 28.6139, lng: 77.2090 }; // Delhi
    const end = { lat: 28.5355, lng: 77.3910 };   // Noida

    setPickupPoint(start);
    setDropPoint(end);
    setDriverPos(start);

    // 📏 Distance calculation (approx)
    const distKm =
      Math.sqrt(
        Math.pow(start.lat - end.lat, 2) +
        Math.pow(start.lng - end.lng, 2)
      ) * 111;

    const baseFare = 50;
    const perKmRate = 12;
    const totalFare = Math.round(baseFare + distKm * perKmRate);

    setDistance(distKm.toFixed(2));
    setFare(totalFare);

    setStatus("Driver assigned 🚗 On the way");

    // 🚗 Animate driver
    let step = 0;
    const steps = 30;

    const interval = setInterval(() => {
      step++;

      const lat =
        start.lat + ((end.lat - start.lat) * step) / steps;
      const lng =
        start.lng + ((end.lng - start.lng) * step) / steps;

      setDriverPos({ lat, lng });

      if (step >= steps) {
        clearInterval(interval);
        setStatus("Driver arrived ✅");
      }
    }, 300);
  };

  return (
    <><Navbar /><div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
          {/* HEADER */}
          <div
              style={{
                  height: "64px",
                  background: "#000",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: "32px",
                  fontSize: "20px",
                  fontWeight: "700",
              }}
          >
              ZYRO
          </div>

          {/* MAP */}
          <div style={{ height: "55vh" }}>
              <MapView
                  pickup={pickupPoint}
                  drop={dropPoint}
                  driverPos={driverPos} />
          </div>

          {/* BOOKING CARD */}
          <div
              style={{
                  maxWidth: "420px",
                  margin: "-60px auto 0",
                  background: "#fff",
                  borderRadius: "24px 24px 0 0",
                  padding: "24px",
                  boxShadow: "0 -10px 30px rgba(0,0,0,0.15)",
              }}
          >
              <h2 style={{ fontSize: "20px", marginBottom: "16px" }}>
                  Where to?
              </h2>

              <input
                  placeholder="Pickup location"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  style={{
                      width: "100%",
                      padding: "12px",
                      marginBottom: "12px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                  }} />

              <input
                  placeholder="Drop location"
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  style={{
                      width: "100%",
                      padding: "12px",
                      marginBottom: "16px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                  }} />

              {/* 💰 FARE BOX */}
              {fare > 0 && (
                  <div
                      style={{
                          background: "#f1f1f1",
                          padding: "12px",
                          borderRadius: "8px",
                          marginBottom: "12px",
                          fontSize: "14px",
                      }}
                  >
                      <p>Distance: <b>{distance} km</b></p>
                      <p>Estimated Fare: <b>₹{fare}</b></p>
                  </div>
              )}

              <button
                  onClick={requestRide}
                  style={{
                      width: "100%",
                      padding: "14px",
                      background: "#000",
                      color: "#fff",
                      borderRadius: "8px",
                      border: "none",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: "pointer",
                  }}
              >
                  Request Ride
              </button>

              {status && (
                  <p
                      style={{
                          marginTop: "12px",
                          fontSize: "14px",
                          color: "#444",
                          textAlign: "center",
                      }}
                  >
                      {status}
                  </p>
              )}
          </div>
      </div></>
  );
}

