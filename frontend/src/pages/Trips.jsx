import Navbar from "../components/Navbar";
import "./Common.css";

export default function Trips() {
  const trips = [
    { id: 1, from: "Delhi", to: "Noida", fare: 180 },
    { id: 2, from: "Noida", to: "Delhi", fare: 160 },
    { id: 3, from: "CP", to: "Gurgaon", fare: 240 },
  ];

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="center-card">
          <div className="page-title">Your Trips</div>

          {trips.map((trip) => (
            <div className="list-card" key={trip.id}>
              <strong>
                {trip.from} → {trip.to}
              </strong>
              <div>Fare: ₹{trip.fare}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
