var marker;

// Función SweetAlert
function mostrarAlerta(titulo, texto) {
  Swal.fire({
    title: titulo,
    text: texto,
    imageUrl: "transport.png",
    imageWidth: 80,
    imageHeight: 80,
    imageAlt: "Camión",
    confirmButtonText: "OK"
  });
}

// Evento del botón de búsqueda
document.getElementById("searchBtn").addEventListener("click", searchAddress);

async function searchAddress() {
  var query = document.getElementById("address").value;
  if (!query) return;

  // Bounding box aproximado de Santa Fe Capital
  var viewbox = "-60.767, -31.682, -60.663, -31.556"; // [lon_min, lat_min, lon_max, lat_max]

  // URL de Nominatim limitada al rectángulo
  var url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&viewbox=${viewbox}&bounded=1`;

  let response = await fetch(url);
  let data = await response.json();

  if (data.length > 0) {
    var lat = parseFloat(data[0].lat);
    var lon = parseFloat(data[0].lon);

    if (marker) map.removeLayer(marker);
    marker = L.marker([lat, lon]).addTo(map);
    map.setView([lat, lon], 16);

    var punto = turf.point([lon, lat]);
    var zonaEncontrada;

    zonasLayer.eachLayer(layer => {
      layer.eachLayer(f => {
        if (turf.booleanPointInPolygon(punto, f.feature)) zonaEncontrada = f.feature;
      });
    });

    if (zonaEncontrada) {
      marker.bindPopup(`Dirección: ${query}<br>Zona: ${zonaEncontrada.properties.nombre}`).openPopup();
      mostrarAlerta("Zona de reparto", "Chofer asignado: " + zonaEncontrada.properties.chofer);
    } else {
      marker.bindPopup(`Dirección: ${query}<br><b>Fuera de zonas</b>`).openPopup();
      mostrarAlerta("Fuera de zonas", "Esta dirección no pertenece a ninguna zona definida");
    }

  } else {
    mostrarAlerta("Error", "No se encontró la dirección");
  }
}
