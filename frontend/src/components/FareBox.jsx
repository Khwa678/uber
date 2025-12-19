export default function FareBox({ fare }) {
  if (!fare) return null;

  return (
    <div className="fare-box">
      Distance: {fare.distance} km <br />
      Fare: ₹{fare.totalFare}
    </div>
  );
}
