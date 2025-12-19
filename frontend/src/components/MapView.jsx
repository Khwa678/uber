import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";

const driverIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/61/61231.png",
  iconSize: [32, 32],
});

export default function MapView({ pickup, drop, driverPos }) {
  const route =
    pickup && drop
      ? [
          [pickup.lat, pickup.lng],
          [drop.lat, drop.lng],
        ]
      : [];

  return (
    <MapContainer
      center={[28.6139, 77.2090]}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {pickup && <Marker position={[pickup.lat, pickup.lng]} />}
      {drop && <Marker position={[drop.lat, drop.lng]} />}

      {route.length > 0 && <Polyline positions={route} />}

      {driverPos && (
        <Marker position={[driverPos.lat, driverPos.lng]} icon={driverIcon} />
      )}
    </MapContainer>
  );
}
