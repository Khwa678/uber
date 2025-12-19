export default function RideStatus({ status }) {
  if (!status) return null;
  return <p className="status">{status}</p>;
}
