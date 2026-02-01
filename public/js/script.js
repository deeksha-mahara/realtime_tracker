const socket = io();
console.log('Client connected');

// Initialize map first
const map = L.map('map').setView([0, 0], 2);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);
console.log('Map initialized');

const markers = {};

// Handle location updates from other users
socket.on('receivelocation', (data) => {
  console.log('Received location:', data);
  const { id, latitude, longitude } = data;
  if (!id || latitude === undefined || longitude === undefined) {
    console.warn('Invalid location data:', data);
    return;
  }
  if (markers[id]) {
    markers[id].setLatLng([latitude, longitude]);
  } else {
    markers[id] = L.marker([latitude, longitude]).addTo(map);
  }
  map.setView([latitude, longitude], 13);
});

// Start geolocation tracking
if (navigator.geolocation) {
  console.log('Geolocation available, requesting position...');
  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      console.log('Current position:', latitude, longitude);
      socket.emit('sendlocation', { latitude, longitude });
    },
    (error) => {
      console.error('Geolocation error:', error.message);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    }
  );
} else {
  console.warn('Geolocation not supported in this browser');
}
