let map, cluster, routeLine, pickHandler;

export function initMap(onPick) {
  if (!window.L) throw new Error("Biblioteca de mapa não carregada. Verifique a conexão.");
  map = L.map("routeMap").setView([-27.5, -48.5], 8);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);
  cluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: true,
    disableClusteringAtZoom: 15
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

export function showStops(stops) {
  if (!map) return;
  cluster.clearLayers();
  const bounds = [];
  stops.forEach((s, i) => {
    const lat = Number(s.lat), lon = Number(s.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || (!lat && !lon)) return;
    const marker = L.marker([lat, lon]);
    const gmapsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(lat)},${encodeURIComponent(lon)}`;
    const popupHtml = `<div class="pin-popup"><strong>${escapeHtml(s.name)}</strong>${s.address || s.city ? `<div class="pin-popup-sub">${escapeHtml(s.address || s.city)}</div>` : ""}<a class="pin-popup-gmaps" href="${gmapsHref}" target="_blank" rel="noopener">Abrir no Google Maps</a></div>`;
    marker.bindPopup(popupHtml);
    marker.on("click", () => {
      marker.openPopup();
    });
    marker.addTo(cluster);
    bounds.push([lat, lon]);
  });
  if (routeLine) {
    map.removeLayer(routeLine);
    routeLine = null;
  }
  if (bounds.length) {
    map.fitBounds(bounds, { padding: [28, 28], maxZoom: 14 });
  }
}

export function drawRoute(coords) {
  if (routeLine) map.removeLayer(routeLine);
  if (coords?.length > 1) {
    routeLine = L.polyline(coords, { color: "#0ea5e9", weight: 4, opacity: 0.8 }).addTo(map);
  }
}

export function chooseOnMap(callback) {
  pickHandler = callback;
}

export function cancelMapPick() {
  pickHandler = null;
}

export function focusStop(stop) {
  if (!map || !stop) return;
  const lat = Number(stop.lat), lon = Number(stop.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || (!lat && !lon)) return;
  map.invalidateSize();
  const targetZoom = Math.max(map.getZoom() || 14, 16);
  const openPopup = () => {
    L.popup({ offset: [0, -18] })
      .setLatLng([lat, lon])
      .setContent(`<strong>${escapeHtml(stop.name)}</strong><br>${escapeHtml(stop.address || stop.city || "")}`)
      .openOn(map);
  };
  if (cluster && cluster.zoomToShowLayer) {
    let found = null;
    cluster.eachLayer(layer => {
      const ll = layer.getLatLng?.();
      if (ll && Math.abs(ll.lat - lat) < 1e-6 && Math.abs(ll.lng - lon) < 1e-6) found = layer;
    });
    if (found) {
      cluster.zoomToShowLayer(found, () => {
        map.setView([lat, lon], targetZoom);
        found.openPopup();
      });
      return;
    }
  }
  map.setView([lat, lon], targetZoom);
  openPopup();
}

export function invalidateMap() {
  setTimeout(() => map?.invalidateSize(), 150);
}

function escapeHtml(v) {
  return String(v || "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
}