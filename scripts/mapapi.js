// 1. Choose the location (30°03'02.4"N 83°54'20.0"W)
var lat = 30.050667;
var lon = -83.905556;

// 2. Create the map (15 is the starting zoom level)
var map = L.map('map').setView([lat, lon], 15);

// 3. Display the map using Esri street-map tiles
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri'
}).addTo(map);

// 4. Add a marker and a popup
L.marker([lat, lon]).addTo(map)
    .bindPopup('<b>The Gatsby House Bed &amp; Breakfast</b>');
