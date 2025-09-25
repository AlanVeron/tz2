// Inicializar mapa
var map = L.map("map").setView([-31.6333, -60.7], 13);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
}).addTo(map);

var zonasLayer = L.layerGroup().addTo(map);

// Función para colores por chofer
function getColor(chofer) {
  switch(chofer) {
    case "Vargas Jorge": return "red";
    case "Lopez Juan": return "green";
    default: return "blue";
  }
}

// Archivos geojson
var archivosZonas = ["zonas/zona1.geojson", "zonas/zona2.geojson"];

archivosZonas.forEach(url => {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      L.geoJSON(data, {
        style: f => ({
          color: getColor(f.properties.chofer), // borde
          weight: 3,
          fillColor: getColor(f.properties.chofer),
          fillOpacity: 0.4
        }),
        onEachFeature: (feature, layer) => {
          // Popup al hacer click
          layer.bindPopup(
            `<b>${feature.properties.nombre}</b><br>Chofer: ${feature.properties.chofer}`
          );
        }
      }).addTo(zonasLayer);

      map.fitBounds(zonasLayer.getBounds());
    });
});

