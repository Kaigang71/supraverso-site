import { haversineMeters } from "./storage.js";

export function filterStopsWithinRadius(stops, center, radiusKm) {
  if (!center || !Number.isFinite(center.lat) || !Number.isFinite(center.lon)) {
    return [];
  }
  const maxMeters = Number(radiusKm) * 1000;
  return stops
    .map(s => ({
      stop: s,
      distKm: haversineMeters(center.lat, center.lon, s.lat, s.lon) / 1000
    }))
    .filter(x => Number.isFinite(x.distKm) && x.distKm <= maxMeters / 1000)
    .sort((a, b) => a.distKm - b.distKm)
    .map(x => ({ ...x.stop, _distFromOriginKm: Number(x.distKm.toFixed(2)) }));
}

export async function optimizeStops(stops, origin = null) {
  if (stops.length < 2) {
    return { stops, distKm: null, timeMin: null, geometry: null };
  }

  if (stops.length > 85) {
    const approx = nearestNeighbor(stops, origin);
    return {
      stops: approx,
      distKm: null,
      timeMin: null,
      geometry: approx.map(p => [p.lat, p.lon]),
      fallbackReason: "Muitos pontos nesta seleção; aplicada ordenação por proximidade."
    };
  }

  const pts = origin ? [{ ...origin, name: "Origem GPS", isOrigin: true }, ...stops] : [...stops];
  const coords = pts.map(p => `${p.lon},${p.lat}`).join(";");
  const response = await fetch(
    `https://router.project-osrm.org/trip/v1/driving/${coords}?source=first&roundtrip=false&destination=any&overview=full&geometries=geojson`
  );
  if (!response.ok) throw new Error("Serviço de rotas indisponível.");

  const data = await response.json();
  if (data.code !== "Ok" || !data.trips?.length) {
    throw new Error("Não foi possível calcular a rota viária.");
  }

  const ordered = [];
  data.waypoints.forEach((wp, i) => {
    ordered[wp.waypoint_index] = pts[i];
  });
  const orderedStops = ordered.filter(p => p && !p.isOrigin);

  return {
    stops: orderedStops,
    distKm: (data.trips[0].distance / 1000).toFixed(1),
    timeMin: Math.round(data.trips[0].duration / 60),
    geometry: data.trips[0].geometry.coordinates.map(([lon, lat]) => [lat, lon])
  };
}

export function nearestNeighbor(stops, origin = null) {
  if (stops.length <= 1) return [...stops];
  const remaining = [...stops];
  const out = [];
  let current = origin || remaining.shift();
  if (!origin) out.push(current);

  while (remaining.length) {
    let bestIdx = 0;
    let bestDist = Infinity;
    remaining.forEach((p, i) => {
      const d = haversineMeters(current.lat, current.lon, p.lat, p.lon);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    current = remaining.splice(bestIdx, 1)[0];
    out.push(current);
  }
  return out;
}
