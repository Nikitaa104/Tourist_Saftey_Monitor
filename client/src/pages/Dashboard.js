import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { getAlerts } from '../api';

export default function Dashboard() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    load();
    const iv = setInterval(load, 5000);
    return () => clearInterval(iv);
  }, []);

  async function load() {
    try {
      const data = await getAlerts();
      setAlerts(data);
    } catch (e) {
      console.error(e);
    }
  }

  const center = [26.9124, 75.7873]; // Jaipur

  return (
    <div>
      <h2>Live Dashboard</h2>
      <MapContainer center={center} zoom={6} style={{ height: '70vh' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {alerts.map((a) => (
          <Marker key={a._id} position={[a.coords.lat, a.coords.lng]}>
            <Popup>
              <div>
                <strong>{a.locationName}</strong>
                <div>Risk: {a.risk}</div>
                <div>Source: {a.source}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
