export default function RideForm({ pickup, setPickup, drop, setDrop }) {
  return (
    <>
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
    </>
  );
}
