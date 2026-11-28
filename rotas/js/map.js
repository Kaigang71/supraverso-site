let map, cluster, routeLine, pickHandler;

export function initMap() {
  if (!window.L) throw new Error("Biblioteca de mapa não carregada. Verifique a conexão.");
  map = L.map("routeMap").setView([-28.25, -48.85], 9);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);
  cluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: true,
    disableClusteringAtZoom: 14
  });
  map.addLayer(cluster);
  map.on("click", e => {
    if (pickHandler) {
      pickHandler(e.latlng);
      pickHandler = null;
    }
  });
  pickHandler = null;
  window.addEventListener("resize", () => setTimeout(() => map.invalidateSize(), 100));
  return map;
}

export function showStops(stops, geometry = null) {
  if (!map) return;
  cluster.clearLayers();
  if (routeLine) {
    map.removeLayer(routeLine);
    routeLine = null;
  }

  const bounds = [];
  stops.forEach((s, i) => {
    if (!Number.isFinite(+s.lat) || !Number.isFinite(+s.lon) || (!s.lat && !s.lon)) return;
    const marker = L.marker([s.lat, s.lon]);
    const cnpjLine = s.cnpj ? `<br><small>CNPJ: ${escapeHtml(s.cnpj)}</small>` : "";
    marker.bindPopup(
      `<strong>${i + 1}. ${escapeHtml(s.name)}</strong><br>${escapeHtml(s.address || s.city || "")}${cnpjLine}`
    );
    marker.addTo(cluster);
    bounds.push([s.lat, s.lon]);
  });

  if (geometry?.length > 1) {
    routeLine = L.polyline(geometry, { color: "#0ea5e9", weight: 4, opacity: 0.85 }).addTo(map);
  }

  if (bounds.length) {
    map.fitBounds(bounds, { padding: [32, 32], maxZoom: 15 });
  }
}

export function drawRoute(coords) {
  if (!map) return;
  if (routeLine) map.removeLayer(routeLine);
  if (coords?.length > 1) {
    routeLine = L.polyline(coords, { color: "#0ea5e9", weight: 4, opacity: 0.85 }).addTo(map);
  }
}

export function chooseOnMap(callback) {
  pickHandler = callback;
}

export function cancelMapPick() {
  pickHandler = null;
}

export function invalidateMap() {
  setTimeout(() => map?.invalidateSize(), 150);
}

function escapeHtml(v) {
  return String(v || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
