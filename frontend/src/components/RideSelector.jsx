export default function RideSelector({ rideType, setRideType }) {
  return (
    <div className="ride-type">
      <button
        className={rideType === "bike" ? "active" : ""}
        onClick={() => setRideType("bike")}
      >
        🚲 Bike
      </button>

      <button
        className={rideType === "car" ? "active" : ""}
        onClick={() => setRideType("car")}
      >
        🚗 Car
      </button>
    </div>
  );
}
