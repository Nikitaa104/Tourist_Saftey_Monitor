import React, { useState } from 'react';
import { postReport } from '../api';

export default function Report() {
  const [locationName, setLocationName] = useState('Taj Mahal');
  const [lat, setLat] = useState(27.1751);
  const [lng, setLng] = useState(78.0421);
  const [crowd, setCrowd] = useState(100);
  const [weather, setWeather] = useState('Sunny');
  const [crime, setCrime] = useState(2);
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      locationName,
      coords: { lat: parseFloat(lat), lng: parseFloat(lng) },
      crowd_density: parseInt(crowd, 10),
      weather_condition: weather,
      crime_rate: parseInt(crime, 10),
      source: 'user-web'
    };

    try {
      const resp = await postReport(payload);
      setMsg('Report submitted — risk: ' + resp.risk);
    } catch (e) {
      console.error(e);
      setMsg('Error submitting');
    }
  };

  return (
    <div>
      <h2>Report an Issue / Observation</h2>
      <form onSubmit={submit} style={{ maxWidth: 480 }}>
        <label>Location Name</label>
        <input value={locationName} onChange={(e) => setLocationName(e.target.value)} />

        <label>Latitude</label>
        <input value={lat} onChange={(e) => setLat(e.target.value)} />

        <label>Longitude</label>
        <input value={lng} onChange={(e) => setLng(e.target.value)} />

        <label>Crowd Density (people)</label>
        <input value={crowd} onChange={(e) => setCrowd(e.target.value)} />

        <label>Weather</label>
        <input value={weather} onChange={(e) => setWeather(e.target.value)} />

        <label>Crime Rate (1-10)</label>
        <input value={crime} onChange={(e) => setCrime(e.target.value)} />

        <button type="submit">Submit Report</button>
      </form>
      <div style={{ marginTop: 12 }}>{msg}</div>
    </div>
  );
}
