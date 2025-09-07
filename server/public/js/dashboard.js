
const socket = io(); // connect to server

socket.on('newAlert', alert => {
  console.log('New alert received:', alert);

  // Example: Add marker to map (Leaflet)
  if (window.map) {
    const marker = L.marker(alert.location.split(',')).addTo(window.map)
      .bindPopup(`<b>Alert:</b> ${alert.description}<br><small>${new Date(alert.createdAt).toLocaleString()}</small>`);
  }
});
