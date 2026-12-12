const kaart = L.map("kaart").setView([51.3502718, 4.6390529], 9);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const eigenIcoon = L.icon({
  iconUrl: "images/logo-marker.svg",
  iconSize: [64, 64],
  iconAnchor: [32, 32],
  popupAnchor: [0, -32]
});

L.marker([51.3502718, 4.6390529], { icon: eigenIcoon

})
  .addTo(kaart)
  .bindPopup("Brecht centrum, België")
  .openPopup();
