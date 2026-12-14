// Interactive Leaflet map for the Contact page.
(function () {
  "use strict";

  var mapElement = document.getElementById("map");

  if (!mapElement) {
    return;
  }

  if (typeof L === "undefined") {
    mapElement.textContent = "The map could not load. Please use the address above.";
    return;
  }

  // Fictional house placed on the Port Washington, NY 11050 waterfront
  var houseLocation = [40.832283, -73.702683]; // latitude, longitude

  var map = L.map("map").setView(houseLocation, 15);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  L.marker(houseLocation, { title: "The Gatsby House Bed & Breakfast" })
    .addTo(map)
    .bindPopup("<strong>The Gatsby House Bed &amp; Breakfast</strong>")
    .openPopup();
})();
